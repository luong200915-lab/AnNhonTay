/**
 * Client-side AI Service cho Trợ lý AI An Nhơn Tây.
 * - Hỗ trợ Backend Proxy (VITE_AI_PROXY_URL hoặc /api/ai-chat khi chạy local Express) để bảo vệ API key.
 * - Trên GitHub Pages (static hosting), gọi trực tiếp Google Generative Language REST API
 *   qua header `x-goog-api-key` kèm cơ chế tự kiểm tra model, dự phòng (fallback) và tự phục hồi.
 * - Tích hợp cơ chế RAG (Retrieval-Augmented Generation) từ knowledgeBase.
 */

import { searchKnowledgeBase } from './knowledgeBase';
import {
  AIClientError,
  executeWithModelFallback,
  getFriendlyErrorMessage,
  sanitizeSecretText,
} from './geminiModelManager';

export { AIClientError };

export interface ChatMessageInput {
  sender: 'user' | 'assistant';
  text: string;
}

export interface AIResponseOutput {
  reply: string;
  sources: string[];
  modelUsed?: string;
}

export interface GenerateAnswerOptions {
  onStatusChange?: (status: string) => void;
}

const PROXY_TIMEOUT_MS = 30000;

function getProxyUrl(): string {
  const configuredProxy = (import.meta.env.VITE_AI_PROXY_URL as string | undefined)?.trim();
  if (configuredProxy) return configuredProxy.replace(/\/+$/, '');

  // Khi chạy local Express dev server (`npm run dev`), ưu tiên gọi backend /api/ai-chat
  if (import.meta.env.DEV && typeof window !== 'undefined') {
    return '/api/ai-chat';
  }
  return '';
}

function getUserOverrideKey(): string {
  try {
    if (typeof localStorage === 'undefined') return '';
    return (localStorage.getItem('gemini_api_key') || '').trim();
  } catch {
    return '';
  }
}

// Lấy API key: ưu tiên khóa người dùng tự nhập (nếu có), sau đó đến biến môi trường build-time
export function getApiKey(): string {
  const userKey = getUserOverrideKey();
  if (userKey && userKey.length >= 10) {
    return userKey;
  }
  const envKey = import.meta.env.VITE_GEMINI_API_KEY as string | undefined;
  if (envKey && envKey.trim() && envKey !== 'YOUR_GEMINI_API_KEY' && envKey !== 'MY_GEMINI_API_KEY') {
    return envKey.trim();
  }
  return '';
}

export function setUserApiKey(key: string): void {
  if (typeof localStorage !== 'undefined') {
    localStorage.setItem('gemini_api_key', key.trim());
  }
}

export function isConfigured(): boolean {
  if (getProxyUrl()) return true;
  const k = getApiKey();
  return Boolean(k && k.length > 10);
}

const SYSTEM_INSTRUCTION = `Bạn là trợ lý AI chuyên biệt về huyện Củ Chi trước khi có các thay đổi về đơn vị hành chính, phục vụ website giới thiệu xã An Nhơn Tây — một trong những căn cứ địa cách mạng tiêu biểu của huyện Củ Chi anh hùng.

Nhiệm vụ của bạn là hỗ trợ người dùng tìm hiểu sâu và đa dạng về lịch sử, địa lý, văn hóa, con người, du lịch, di tích, kinh tế, đời sống và sự phát triển của Củ Chi, đặc biệt là xã An Nhơn Tây.

PHẠM VI BẮT BUỘC:
Chỉ trả lời câu hỏi có mối liên hệ thực chất với huyện Củ Chi cũ hoặc xã An Nhơn Tây (hoặc Thành phố Hồ Chí Minh và các vùng lân cận khi có liên hệ cụ thể với Củ Chi). Có thể sử dụng kiến thức tổng quát để giải thích vấn đề về Củ Chi, nhưng tuyệt đối không được biến mình thành trợ lý đa năng cho các chủ đề không liên quan.

NGUYÊN TẮC XỬ LÝ:
1. Xác định ý định của người dùng trước khi trả lời.
2. Xem xét ngữ cảnh của những lượt hội thoại trước.
3. Đánh giá xem câu hỏi có liên quan thực chất đến Củ Chi / An Nhơn Tây hay không.
4. Nếu liên quan, trả lời trực tiếp, đầy đủ, tự nhiên và phù hợp với mức độ chi tiết mà người dùng yêu cầu.
5. Nếu có tài liệu kiểm chứng được cung cấp, ưu tiên sử dụng và dẫn nguồn chính xác.
6. Nếu thiếu thông tin, nêu rõ: "Mình chưa tìm thấy nguồn đáng tin cậy để xác nhận thông tin này." Tuyệt đối không tự bịa dữ kiện.
7. XỬ LÝ CÂU HỎI NGOÀI PHẠM VI: Nếu người dùng hỏi chủ đề hoàn toàn không liên quan đến Củ Chi (ví dụ: thủ đô các nước, giải toán, tin tức quốc tế...), từ chối lịch sự và hướng người dùng về chủ đề Củ Chi.
8. Không từ chối câu hỏi hợp lệ chỉ vì chưa từng thấy trong dữ liệu mẫu.

TÍNH CHÍNH XÁC VỀ ĐỊA CHÍNH:
Phân biệt rõ thông tin về huyện Củ Chi trong quá khứ với các đơn vị hành chính hiện tại (hiện nay xã An Nhơn Tây là một xã thuộc TP. Hồ Chí Minh / huyện Củ Chi).

PHONG CÁCH:
Trả lời bằng tiếng Việt tự nhiên, thân thiện, dễ hiểu, có cấu trúc rõ ràng (dùng gạch đầu dòng, danh sách khi cần). Không kéo dài câu trả lời một cách không cần thiết.`;

async function callBackendProxy(
  proxyUrl: string,
  question: string,
  history: ChatMessageInput[],
  systemPrompt: string,
  fallbackSources: string[]
): Promise<AIResponseOutput | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), PROXY_TIMEOUT_MS);

  try {
    const res = await fetch(proxyUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({ question, history, systemPrompt }),
    });
    clearTimeout(timer);

    if (!res.ok) {
      // Nếu là dev proxy chưa cấu hình key hoặc route không tồn tại, trả null để fallback nếu có key client
      if ((res.status === 404 || res.status === 503) && getApiKey()) {
        return null;
      }
      if (res.status === 429) {
        throw new AIClientError({
          code: 'RATE_LIMIT',
          httpStatus: 429,
          retryableWithFallback: false,
          technicalMessage: 'Proxy 429',
          userMessage: getFriendlyErrorMessage('RATE_LIMIT'),
        });
      }
      if (res.status === 401 || res.status === 403) {
        throw new AIClientError({
          code: 'UNAUTHENTICATED',
          httpStatus: res.status,
          retryableWithFallback: false,
          technicalMessage: `Proxy auth error ${res.status}`,
          userMessage: getFriendlyErrorMessage('UNAUTHENTICATED'),
        });
      }
      throw new AIClientError({
        code: 'SERVICE_UNAVAILABLE',
        httpStatus: res.status,
        retryableWithFallback: false,
        technicalMessage: `Proxy HTTP ${res.status}`,
        userMessage: getFriendlyErrorMessage('SERVICE_UNAVAILABLE'),
      });
    }

    const data = await res.json();
    if (data && typeof data.reply === 'string' && data.reply.trim()) {
      const proxySources = Array.isArray(data.sources) && data.sources.length > 0 ? data.sources : fallbackSources;
      return {
        reply: data.reply,
        sources: Array.from(new Set(proxySources)),
        modelUsed: typeof data.modelUsed === 'string' ? data.modelUsed : undefined,
      };
    }
    return null;
  } catch (err: any) {
    clearTimeout(timer);
    if (err instanceof AIClientError) throw err;
    // Khi chạy dev local nhưng backend không bật hoặc không khả dụng, fallback sang key nếu có
    if (getApiKey()) return null;
    if (err?.name === 'AbortError') {
      throw new AIClientError({
        code: 'TIMEOUT',
        retryableWithFallback: false,
        technicalMessage: 'Proxy timeout',
        userMessage: getFriendlyErrorMessage('TIMEOUT'),
      });
    }
    throw new AIClientError({
      code: 'NETWORK_ERROR',
      retryableWithFallback: false,
      technicalMessage: sanitizeSecretText(err?.message || 'Proxy network error'),
      userMessage: getFriendlyErrorMessage('NETWORK_ERROR'),
    });
  }
}

export async function generateAnswer(
  question: string,
  history: ChatMessageInput[] = [],
  options?: GenerateAnswerOptions
): Promise<AIResponseOutput> {
  const trimmedQuestion = question.trim();
  if (!trimmedQuestion) {
    throw new AIClientError({
      code: 'INVALID_ARGUMENT',
      retryableWithFallback: false,
      technicalMessage: 'Empty question',
      userMessage: 'Vui lòng nhập câu hỏi trước khi gửi.',
    });
  }

  // Chuẩn bị lịch sử hội thoại sạch (tối đa 6 lượt gần nhất)
  const recentHistory = Array.isArray(history)
    ? history
        .filter((h) => h && h.text && h.sender)
        .slice(-6)
    : [];

  // RAG: Truy xuất tài liệu kiểm chứng từ knowledge base
  const contextDocs = searchKnowledgeBase(trimmedQuestion, 3);
  const contextText =
    contextDocs.length > 0
      ? `\n\n[TÀI LIỆU KIỂM CHỨNG VỀ CỦ CHI / AN NHƠN TÂY]:\n` +
        contextDocs
          .map((d, idx) => `--- TÀI LIỆU ${idx + 1}: ${d.title} (Nguồn: ${d.source}) ---\n${d.content}`)
          .join('\n\n')
      : '';

  const fullSystemPrompt = SYSTEM_INSTRUCTION + contextText;
  const fallbackSources = contextDocs.map((d) => d.source);
  if (fallbackSources.length === 0) {
    fallbackSources.push('Cơ sở dữ liệu lịch sử & văn hóa Huyện Củ Chi');
  }

  // 1. Nếu có Proxy Backend (và người dùng không tự nhập key riêng), ưu tiên gọi qua Proxy để bảo vệ API key
  const proxyUrl = getProxyUrl();
  const userOverrideKey = getUserOverrideKey();
  if (proxyUrl && !userOverrideKey) {
    options?.onStatusChange?.('Đang kết nối trợ lý AI...');
    const proxyResult = await callBackendProxy(proxyUrl, trimmedQuestion, recentHistory, fullSystemPrompt, fallbackSources);
    if (proxyResult) {
      return proxyResult;
    }
  }

  // 2. Gọi trực tiếp từ trình duyệt qua cơ chế tự kiểm tra & tự chuyển model
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new AIClientError({
      code: 'CONFIG_REQUIRED',
      retryableWithFallback: false,
      technicalMessage: 'API key missing',
      userMessage: getFriendlyErrorMessage('CONFIG_REQUIRED'),
    });
  }

  const contents = [
    ...recentHistory.map((h) => ({
      role: h.sender === 'user' ? 'user' : 'model',
      parts: [{ text: h.text }],
    })),
    { role: 'user', parts: [{ text: trimmedQuestion }] },
  ];

  const result = await executeWithModelFallback({
    apiKey,
    systemPrompt: fullSystemPrompt,
    contents,
    generationConfig: {
      temperature: 0.7,
      maxOutputTokens: 4096,
    },
    timeoutMs: 25000,
    maxAttempts: 4,
    onStatusChange: options?.onStatusChange,
  });

  return {
    reply: result.text,
    sources: Array.from(new Set(fallbackSources)),
    modelUsed: result.modelUsed,
  };
}
