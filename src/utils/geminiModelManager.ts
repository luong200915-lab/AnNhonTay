/**
 * Gemini Model Manager: Tự kiểm tra model khả dụng, xếp hạng ưu tiên,
 * tự chuyển model dự phòng (fallback), ghi nhận model lỗi (cooldown) và tự phục hồi.
 * Hoạt động tương thích trên cả Trình duyệt (GitHub Pages) và Node.js (Express backend).
 */

export type AIErrorCode =
  | 'CONFIG_REQUIRED'
  | 'MODEL_NOT_FOUND'
  | 'INVALID_ARGUMENT'
  | 'UNAUTHENTICATED'
  | 'PERMISSION_DENIED'
  | 'RATE_LIMIT'
  | 'SERVER_ERROR'
  | 'SERVICE_UNAVAILABLE'
  | 'TIMEOUT'
  | 'NETWORK_ERROR'
  | 'EMPTY_RESPONSE'
  | 'UNKNOWN';

export interface ModelHealthRecord {
  status: 'healthy' | 'cooldown';
  failCount: number;
  lastErrorCode?: AIErrorCode;
  cooldownUntil: number;
  lastSuccessAt?: number;
  lastCheckedAt: number;
}

export interface DiscoveredModel {
  id: string;
  displayName?: string;
  supportedGenerationMethods: string[];
}

export interface ExecuteModelOptions {
  apiKey: string;
  systemPrompt: string;
  contents: { role: string; parts: { text: string }[] }[];
  generationConfig?: {
    temperature?: number;
    maxOutputTokens?: number;
  };
  timeoutMs?: number;
  maxAttempts?: number;
  onStatusChange?: (status: string) => void;
  fetchImpl?: typeof fetch;
}

export interface ExecuteModelResult {
  text: string;
  modelUsed: string;
  attempts: number;
  fallbackUsed: boolean;
}

const GEMINI_API_BASE = 'https://generativelanguage.googleapis.com/v1beta';
const HEALTH_STORAGE_KEY = 'ant_ai_model_health_v1';
const DISCOVERY_STORAGE_KEY = 'ant_ai_model_discovery_v1';
const LAST_WORKING_STORAGE_KEY = 'ant_ai_last_working_model_v1';

const DISCOVERY_TTL_MS = 15 * 60 * 1000; // 15 phút
const COOLDOWN_NOT_FOUND_MS = 30 * 60 * 1000; // 30 phút cho 404 / ngừng hỗ trợ
const COOLDOWN_RATE_LIMIT_MS = 90 * 1000; // 90 giây cho 429
const COOLDOWN_TRANSIENT_MS = 60 * 1000; // 60 giây cho 500/503/timeout

// Danh sách tối thiểu các model hiện hành chỉ dùng làm phương án cuối nếu /models tạm mất mạng
const SEED_TEXT_MODELS = [
  'gemini-3.5-flash-lite',
  'gemini-flash-lite-latest',
  'gemini-3.1-flash-lite',
  'gemini-3.5-flash',
  'gemini-flash-latest',
  'gemini-3-flash-preview',
];

const EXCLUDED_MODEL_PATTERNS = [
  /embed/i,
  /aqa/i,
  /imagen/i,
  /veo/i,
  /lyria/i,
  /tts/i,
  /image/i,
  /nano-banana/i,
  /transcribe/i,
  /robotics/i,
  /computer-use/i,
  /deep-research/i,
  /antigravity/i,
  /customtools/i,
  /omni/i,
  /vision/i,
];

// In-memory state (hoạt động ngay cả khi không có localStorage ở Node.js)
const memoryHealthMap = new Map<string, ModelHealthRecord>();
let memoryDiscoveryCache: { keyFingerprint: string; fetchedAt: number; models: string[] } | null = null;
let memoryLastWorkingModel: string | null = null;

/**
 * Loại bỏ mọi chuỗi có thể là API key hoặc token trước khi ghi log hoặc báo lỗi.
 */
export function sanitizeSecretText(text: string): string {
  if (!text) return '';
  return text
    .replace(/([?&]key=)[^&\s"']+/gi, '$1[REDACTED]')
    .replace(/\bAIza[0-9A-Za-z_-]{20,}/g, '[REDACTED_KEY]')
    .replace(/\bAQ\.[0-9A-Za-z_.-]{20,}/g, '[REDACTED_KEY]')
    .replace(/(Bearer\s+)[0-9A-Za-z_.-]{16,}/gi, '$1[REDACTED]');
}

/**
 * Tạo dấu vân tay một chiều ngắn (không thể khôi phục key gốc) để gắn cache discovery theo API key.
 */
function fingerprintKey(apiKey: string): string {
  let hash = 2166136261;
  for (let i = 0; i < apiKey.length; i++) {
    hash ^= apiKey.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(36);
}

function safeReadStorage<T>(key: string): T | null {
  try {
    if (typeof window === 'undefined' || typeof localStorage === 'undefined') return null;
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

function safeWriteStorage(key: string, value: unknown): void {
  try {
    if (typeof window === 'undefined' || typeof localStorage === 'undefined') return;
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Bỏ qua lỗi quota localStorage
  }
}

export class AIClientError extends Error {
  public readonly code: AIErrorCode;
  public readonly httpStatus?: number;
  public readonly retryableWithFallback: boolean;
  public readonly userMessage: string;

  constructor(params: {
    code: AIErrorCode;
    technicalMessage: string;
    userMessage: string;
    retryableWithFallback: boolean;
    httpStatus?: number;
  }) {
    super(sanitizeSecretText(params.technicalMessage));
    this.name = 'AIClientError';
    this.code = params.code;
    this.httpStatus = params.httpStatus;
    this.retryableWithFallback = params.retryableWithFallback;
    this.userMessage = params.userMessage;
  }
}

export function getFriendlyErrorMessage(code: AIErrorCode): string {
  switch (code) {
    case 'CONFIG_REQUIRED':
    case 'UNAUTHENTICATED':
    case 'PERMISSION_DENIED':
      return 'Trợ lý AI chưa có khóa truy cập hợp lệ hoặc khóa hiện tại không có quyền sử dụng. Vui lòng nhấn biểu tượng 🔑 ở góc trên để kiểm tra và cập nhật API Key.';
    case 'RATE_LIMIT':
      return 'Trợ lý AI đang tiếp nhận nhiều yêu cầu cùng lúc nên tạm quá tải. Bạn vui lòng đợi vài giây rồi nhấn "Thử lại câu hỏi vừa rồi" nhé.';
    case 'NETWORK_ERROR':
      return 'Không thể kết nối mạng tới hệ thống AI. Vui lòng kiểm tra kết nối Internet của bạn rồi thử lại.';
    case 'INVALID_ARGUMENT':
      return 'Nội dung câu hỏi hoặc ngữ cảnh hội thoại chưa phù hợp để xử lý. Bạn hãy thử diễn đạt lại ngắn gọn hơn hoặc nhấn làm mới cuộc trò chuyện.';
    case 'TIMEOUT':
    case 'MODEL_NOT_FOUND':
    case 'SERVER_ERROR':
    case 'SERVICE_UNAVAILABLE':
    case 'EMPTY_RESPONSE':
    default:
      return 'Hệ thống Trợ lý AI đang tạm thời gián đoạn phản hồi. Câu hỏi và lịch sử trò chuyện của bạn vẫn được giữ nguyên — bạn có thể nhấn "Thử lại câu hỏi vừa rồi" sau ít giây.';
  }
}

export function classifyHttpError(status: number, rawBody: string): AIClientError {
  const safeBody = sanitizeSecretText(rawBody).slice(0, 220);
  const lower = safeBody.toLowerCase();

  if (status === 404) {
    return new AIClientError({
      code: 'MODEL_NOT_FOUND',
      httpStatus: 404,
      retryableWithFallback: true,
      technicalMessage: `HTTP 404 Model unavailable: ${safeBody}`,
      userMessage: getFriendlyErrorMessage('MODEL_NOT_FOUND'),
    });
  }

  if (status === 400) {
    const isModelUnsupported =
      (lower.includes('model') &&
        (lower.includes('not found') ||
          lower.includes('not supported') ||
          lower.includes('not enabled') ||
          lower.includes('deprecated'))) ||
      lower.includes('developer instruction');
    if (isModelUnsupported) {
      return new AIClientError({
        code: 'MODEL_NOT_FOUND',
        httpStatus: 400,
        retryableWithFallback: true,
        technicalMessage: `HTTP 400 Model unsupported: ${safeBody}`,
        userMessage: getFriendlyErrorMessage('MODEL_NOT_FOUND'),
      });
    }
    return new AIClientError({
      code: 'INVALID_ARGUMENT',
      httpStatus: 400,
      retryableWithFallback: false,
      technicalMessage: `HTTP 400 Invalid request: ${safeBody}`,
      userMessage: getFriendlyErrorMessage('INVALID_ARGUMENT'),
    });
  }

  if (status === 401) {
    return new AIClientError({
      code: 'UNAUTHENTICATED',
      httpStatus: 401,
      retryableWithFallback: false,
      technicalMessage: `HTTP 401 Unauthenticated`,
      userMessage: getFriendlyErrorMessage('UNAUTHENTICATED'),
    });
  }

  if (status === 403) {
    return new AIClientError({
      code: 'PERMISSION_DENIED',
      httpStatus: 403,
      retryableWithFallback: false,
      technicalMessage: `HTTP 403 Permission denied`,
      userMessage: getFriendlyErrorMessage('PERMISSION_DENIED'),
    });
  }

  if (status === 429) {
    return new AIClientError({
      code: 'RATE_LIMIT',
      httpStatus: 429,
      retryableWithFallback: true,
      technicalMessage: `HTTP 429 Resource exhausted`,
      userMessage: getFriendlyErrorMessage('RATE_LIMIT'),
    });
  }

  if (status === 500) {
    return new AIClientError({
      code: 'SERVER_ERROR',
      httpStatus: 500,
      retryableWithFallback: true,
      technicalMessage: `HTTP 500 Internal server error`,
      userMessage: getFriendlyErrorMessage('SERVER_ERROR'),
    });
  }

  if (status === 502 || status === 503 || status === 504) {
    return new AIClientError({
      code: 'SERVICE_UNAVAILABLE',
      httpStatus: status,
      retryableWithFallback: true,
      technicalMessage: `HTTP ${status} Service unavailable`,
      userMessage: getFriendlyErrorMessage('SERVICE_UNAVAILABLE'),
    });
  }

  return new AIClientError({
    code: 'UNKNOWN',
    httpStatus: status,
    retryableWithFallback: status >= 500,
    technicalMessage: `HTTP ${status}: ${safeBody}`,
    userMessage: getFriendlyErrorMessage('UNKNOWN'),
  });
}

function loadHealthMap(): Map<string, ModelHealthRecord> {
  if (memoryHealthMap.size === 0) {
    const stored = safeReadStorage<Record<string, ModelHealthRecord>>(HEALTH_STORAGE_KEY);
    if (stored && typeof stored === 'object') {
      for (const [k, v] of Object.entries(stored)) {
        if (v && typeof v.cooldownUntil === 'number') {
          memoryHealthMap.set(k, v);
        }
      }
    }
  }
  return memoryHealthMap;
}

function persistHealthMap(): void {
  const obj: Record<string, ModelHealthRecord> = {};
  for (const [k, v] of memoryHealthMap.entries()) {
    obj[k] = v;
  }
  safeWriteStorage(HEALTH_STORAGE_KEY, obj);
}

export function getModelHealthSnapshot(): Record<string, ModelHealthRecord> {
  const map = loadHealthMap();
  const out: Record<string, ModelHealthRecord> = {};
  for (const [k, v] of map.entries()) out[k] = { ...v };
  return out;
}

export function resetModelManagerStateForTest(): void {
  memoryHealthMap.clear();
  memoryDiscoveryCache = null;
  memoryLastWorkingModel = null;
  if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
    try {
      localStorage.removeItem(HEALTH_STORAGE_KEY);
      localStorage.removeItem(DISCOVERY_STORAGE_KEY);
      localStorage.removeItem(LAST_WORKING_STORAGE_KEY);
    } catch {
      // ignore
    }
  }
}

export function getLastWorkingModel(): string | null {
  if (memoryLastWorkingModel) return memoryLastWorkingModel;
  const stored = safeReadStorage<string>(LAST_WORKING_STORAGE_KEY);
  if (stored && typeof stored === 'string') {
    memoryLastWorkingModel = stored;
  }
  return memoryLastWorkingModel;
}

export function markModelSuccess(modelId: string, now = Date.now()): void {
  const map = loadHealthMap();
  map.set(modelId, {
    status: 'healthy',
    failCount: 0,
    cooldownUntil: 0,
    lastSuccessAt: now,
    lastCheckedAt: now,
  });
  memoryLastWorkingModel = modelId;
  persistHealthMap();
  safeWriteStorage(LAST_WORKING_STORAGE_KEY, modelId);
}

export function markModelFailure(modelId: string, code: AIErrorCode, now = Date.now()): void {
  const map = loadHealthMap();
  const prev = map.get(modelId);
  const failCount = (prev?.failCount || 0) + 1;

  let cooldownMs = COOLDOWN_TRANSIENT_MS;
  if (code === 'MODEL_NOT_FOUND') {
    cooldownMs = COOLDOWN_NOT_FOUND_MS;
    invalidateDiscoveryCache();
  } else if (code === 'RATE_LIMIT') {
    cooldownMs = COOLDOWN_RATE_LIMIT_MS;
  }

  map.set(modelId, {
    status: 'cooldown',
    failCount,
    lastErrorCode: code,
    cooldownUntil: now + cooldownMs,
    lastSuccessAt: prev?.lastSuccessAt,
    lastCheckedAt: now,
  });

  if (memoryLastWorkingModel === modelId && code === 'MODEL_NOT_FOUND') {
    memoryLastWorkingModel = null;
  }

  persistHealthMap();
}

export function invalidateDiscoveryCache(): void {
  memoryDiscoveryCache = null;
  try {
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      localStorage.removeItem(DISCOVERY_STORAGE_KEY);
    }
  } catch {
    // ignore
  }
}

export function isEligibleChatModel(model: DiscoveredModel): boolean {
  const rawId = (model.id || '').replace(/^models\//, '').trim();
  if (!rawId) return false;
  if (!rawId.startsWith('gemini-')) return false;
  if (!Array.isArray(model.supportedGenerationMethods) || !model.supportedGenerationMethods.includes('generateContent')) {
    return false;
  }
  return !EXCLUDED_MODEL_PATTERNS.some((pattern) => pattern.test(rawId));
}

function scoreModelPriority(modelId: string, lastWorking: string | null): number {
  let score = 0;

  if (lastWorking && modelId === lastWorking) {
    score += 500;
  }

  // Ưu tiên các dòng Flash / Flash-Lite nhanh, ổn định và hạn mức cao cho hỏi đáp
  if (modelId === 'gemini-3.5-flash-lite') score += 280;
  else if (modelId === 'gemini-flash-lite-latest') score += 270;
  else if (modelId === 'gemini-3.1-flash-lite') score += 240;
  else if (modelId === 'gemini-3.5-flash') score += 230;
  else if (modelId === 'gemini-flash-latest') score += 220;
  else if (modelId === 'gemini-3-flash-preview') score += 200;

  if (modelId.includes('flash-lite')) score += 60;
  else if (modelId.includes('flash')) score += 45;
  else if (modelId.includes('pro')) score += 10;

  // Các thế hệ mới hơn ưu tiên cao hơn; dòng 2.5 hạ thấp do thực tế có thể trả 404 trên v1beta generateContent
  if (/^gemini-3\.[5-9]/.test(modelId)) score += 40;
  else if (/^gemini-3/.test(modelId)) score += 25;
  else if (/^gemini-4/.test(modelId)) score += 30;
  else if (/^gemini-2\.5/.test(modelId)) score -= 80;

  if (modelId.includes('latest')) score += 25;
  if (modelId.includes('preview')) score -= 10;
  if (modelId.includes('exp')) score -= 25;

  return score;
}

export function rankCandidateModels(
  discoveredIds: string[],
  now = Date.now()
): { healthy: string[]; recovering: string[] } {
  const healthMap = loadHealthMap();
  const lastWorking = getLastWorkingModel();
  const uniqueIds = Array.from(new Set(discoveredIds));

  const healthy: string[] = [];
  const recovering: { id: string; cooldownUntil: number }[] = [];

  for (const id of uniqueIds) {
    const health = healthMap.get(id);
    if (!health || health.cooldownUntil <= now) {
      healthy.push(id);
    } else {
      recovering.push({ id, cooldownUntil: health.cooldownUntil });
    }
  }

  healthy.sort((a, b) => scoreModelPriority(b, lastWorking) - scoreModelPriority(a, lastWorking));
  recovering.sort((a, b) => a.cooldownUntil - b.cooldownUntil);

  return {
    healthy,
    recovering: recovering.map((r) => r.id),
  };
}

/**
 * Truy vấn API để xác định danh sách model thực tế khả dụng với API key hiện tại.
 */
export async function discoverModels(
  apiKey: string,
  options?: { forceRefresh?: boolean; fetchImpl?: typeof fetch }
): Promise<string[]> {
  const fp = fingerprintKey(apiKey);
  const now = Date.now();
  const fetchFn = options?.fetchImpl || fetch;

  if (!options?.forceRefresh) {
    if (
      memoryDiscoveryCache &&
      memoryDiscoveryCache.keyFingerprint === fp &&
      now - memoryDiscoveryCache.fetchedAt < DISCOVERY_TTL_MS &&
      memoryDiscoveryCache.models.length > 0
    ) {
      return memoryDiscoveryCache.models;
    }

    const stored = safeReadStorage<{ keyFingerprint: string; fetchedAt: number; models: string[] }>(
      DISCOVERY_STORAGE_KEY
    );
    if (
      stored &&
      stored.keyFingerprint === fp &&
      now - stored.fetchedAt < DISCOVERY_TTL_MS &&
      Array.isArray(stored.models) &&
      stored.models.length > 0
    ) {
      memoryDiscoveryCache = stored;
      return stored.models;
    }
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);

  try {
    const response = await fetchFn(`${GEMINI_API_BASE}/models?pageSize=100`, {
      method: 'GET',
      headers: {
        'x-goog-api-key': apiKey,
      },
      signal: controller.signal,
    });

    clearTimeout(timer);

    if (!response.ok) {
      const body = await response.text();
      const classified = classifyHttpError(response.status, body);
      // Lỗi key/quyền phải dừng ngay, không dùng danh sách seed giả định
      if (classified.code === 'UNAUTHENTICATED' || classified.code === 'PERMISSION_DENIED') {
        throw classified;
      }
      console.warn('[AI Model Discovery] Không thể tải danh sách model, dùng danh sách hạt giống:', classified.message);
      return SEED_TEXT_MODELS;
    }

    const payload = await response.json();
    const rawModels = Array.isArray(payload?.models) ? payload.models : [];
    const eligibleIds: string[] = rawModels
      .map((m: any) => ({
        id: typeof m?.name === 'string' ? m.name.replace(/^models\//, '') : '',
        displayName: m?.displayName,
        supportedGenerationMethods: Array.isArray(m?.supportedGenerationMethods)
          ? m.supportedGenerationMethods
          : [],
      }))
      .filter(isEligibleChatModel)
      .map((m: DiscoveredModel) => m.id);

    const finalModels = eligibleIds.length > 0 ? eligibleIds : SEED_TEXT_MODELS;

    memoryDiscoveryCache = {
      keyFingerprint: fp,
      fetchedAt: now,
      models: finalModels,
    };
    safeWriteStorage(DISCOVERY_STORAGE_KEY, memoryDiscoveryCache);

    return finalModels;
  } catch (err: any) {
    clearTimeout(timer);
    if (err instanceof AIClientError) throw err;

    // Lỗi mạng thực sự
    if (err?.name !== 'AbortError' && typeof navigator !== 'undefined' && navigator.onLine === false) {
      throw new AIClientError({
        code: 'NETWORK_ERROR',
        retryableWithFallback: false,
        technicalMessage: 'Offline during model discovery',
        userMessage: getFriendlyErrorMessage('NETWORK_ERROR'),
      });
    }

    console.warn('[AI Model Discovery] Lỗi kết nối khi quét model, dùng danh sách hạt giống.');
    return SEED_TEXT_MODELS;
  }
}

async function callSingleGeminiModel(params: {
  modelId: string;
  apiKey: string;
  systemPrompt: string;
  contents: { role: string; parts: { text: string }[] }[];
  generationConfig: { temperature: number; maxOutputTokens: number };
  timeoutMs: number;
  fetchImpl: typeof fetch;
}): Promise<string> {
  const { modelId, apiKey, systemPrompt, contents, generationConfig, timeoutMs, fetchImpl } = params;
  const endpoint = `${GEMINI_API_BASE}/models/${encodeURIComponent(modelId)}:generateContent`;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetchImpl(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      signal: controller.signal,
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemPrompt }] },
        contents,
        generationConfig,
      }),
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      const errBody = await response.text();
      throw classifyHttpError(response.status, errBody);
    }

    const data = await response.json();
    const parts = data?.candidates?.[0]?.content?.parts;
    const text = Array.isArray(parts)
      ? parts
          .map((p: any) => (typeof p?.text === 'string' ? p.text : ''))
          .join('')
          .trim()
      : '';

    if (!text) {
      throw new AIClientError({
        code: 'EMPTY_RESPONSE',
        retryableWithFallback: true,
        technicalMessage: `Model ${modelId} returned empty candidate text`,
        userMessage: getFriendlyErrorMessage('EMPTY_RESPONSE'),
      });
    }

    return text;
  } catch (err: any) {
    clearTimeout(timeoutId);
    if (err instanceof AIClientError) throw err;

    if (err?.name === 'AbortError') {
      throw new AIClientError({
        code: 'TIMEOUT',
        retryableWithFallback: true,
        technicalMessage: `Timeout after ${timeoutMs}ms on ${modelId}`,
        userMessage: getFriendlyErrorMessage('TIMEOUT'),
      });
    }

    throw new AIClientError({
      code: 'NETWORK_ERROR',
      retryableWithFallback: false,
      technicalMessage: `Network error: ${sanitizeSecretText(err?.message || String(err))}`,
      userMessage: getFriendlyErrorMessage('NETWORK_ERROR'),
    });
  }
}

/**
 * Gọi Gemini với cơ chế tự động kiểm tra model, fallback không lặp vô hạn và tự phục hồi.
 */
export async function executeWithModelFallback(options: ExecuteModelOptions): Promise<ExecuteModelResult> {
  const {
    apiKey,
    systemPrompt,
    contents,
    generationConfig = { temperature: 0.7, maxOutputTokens: 4096 },
    timeoutMs = 25000,
    maxAttempts = 4,
    onStatusChange,
    fetchImpl = fetch,
  } = options;

  if (!apiKey || apiKey.trim().length < 10) {
    throw new AIClientError({
      code: 'CONFIG_REQUIRED',
      retryableWithFallback: false,
      technicalMessage: 'Missing API key',
      userMessage: getFriendlyErrorMessage('CONFIG_REQUIRED'),
    });
  }

  onStatusChange?.('Đang kết nối trợ lý AI...');

  let discovered = await discoverModels(apiKey, { fetchImpl });
  let { healthy, recovering } = rankCandidateModels(discovered);

  // Nếu mọi model đều đang cooldown (vd: sự cố tạm thời trước đó), làm mới danh sách một lần
  if (healthy.length === 0) {
    discovered = await discoverModels(apiKey, { forceRefresh: true, fetchImpl });
    const reRanked = rankCandidateModels(discovered);
    healthy = reRanked.healthy;
    recovering = reRanked.recovering;
  }

  // Không lặp vô hạn: chỉ thử tối đa maxAttempts model khác nhau; nếu hết healthy mới thử tối đa 2 model sắp hết cooldown
  const candidates =
    healthy.length > 0
      ? healthy.slice(0, maxAttempts)
      : recovering.slice(0, Math.min(2, maxAttempts));

  if (candidates.length === 0) {
    throw new AIClientError({
      code: 'MODEL_NOT_FOUND',
      retryableWithFallback: false,
      technicalMessage: 'No eligible Gemini text models available',
      userMessage: getFriendlyErrorMessage('MODEL_NOT_FOUND'),
    });
  }

  let lastError: AIClientError | null = null;
  let attempts = 0;

  for (const modelId of candidates) {
    if (attempts > 0) {
      onStatusChange?.('Đang thử phương án trả lời khác...');
    }
    attempts++;

    try {
      const text = await callSingleGeminiModel({
        modelId,
        apiKey,
        systemPrompt,
        contents,
        generationConfig: {
          temperature: generationConfig.temperature ?? 0.7,
          maxOutputTokens: generationConfig.maxOutputTokens ?? 4096,
        },
        timeoutMs,
        fetchImpl,
      });

      markModelSuccess(modelId);
      return {
        text,
        modelUsed: modelId,
        attempts,
        fallbackUsed: attempts > 1,
      };
    } catch (err: any) {
      const classified =
        err instanceof AIClientError
          ? err
          : new AIClientError({
              code: 'UNKNOWN',
              retryableWithFallback: false,
              technicalMessage: sanitizeSecretText(err?.message || String(err)),
              userMessage: getFriendlyErrorMessage('UNKNOWN'),
            });

      lastError = classified;

      // Dừng ngay đối với lỗi xác thực, quyền, đầu vào hoặc mất mạng
      if (!classified.retryableWithFallback) {
        throw classified;
      }

      markModelFailure(modelId, classified.code);
      console.warn(`[AI Fallback] Model ${modelId} tạm lỗi (${classified.code}), chuyển phương án tiếp theo.`);
    }
  }

  throw (
    lastError ||
    new AIClientError({
      code: 'SERVICE_UNAVAILABLE',
      retryableWithFallback: false,
      technicalMessage: 'All candidate models failed',
      userMessage: getFriendlyErrorMessage('SERVICE_UNAVAILABLE'),
    })
  );
}
