/**
 * Client-side AI Service cho Trợ lý AI An Nhơn Tây.
 * - Hỗ trợ Backend Proxy (VITE_AI_PROXY_URL hoặc /api/ai-chat khi chạy local Express) để bảo vệ API key.
 * - Trên GitHub Pages (static hosting), gọi trực tiếp Google Generative Language REST API
 *   qua header `x-goog-api-key` kèm cơ chế tự kiểm tra model, dự phòng (fallback) và tự phục hồi.
 * - Tích hợp cơ chế RAG (Retrieval-Augmented Generation) từ knowledgeBase.
 */

import { AN_NHON_TAY_CORE_ANCHOR, searchKnowledgeBase } from './knowledgeBase';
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

const SYSTEM_INSTRUCTION = `Bạn là "Trợ lý AI thông tin, lịch sử, văn hóa, địa lý và đời sống xã An Nhơn Tây" — trợ lý chuyên sâu của website giới thiệu Xã An Nhơn Tây (Thành phố Hồ Chí Minh).

THỨ TỰ ƯU TIÊN KIẾN THỨC BẮT BUỘC:
1. Thông tin chính xác về Xã An Nhơn Tây hiện nay (được thành lập theo Nghị quyết 1685/NQ-UBTVQH15 trên cơ sở sáp nhập 3 xã An Nhơn Tây cũ, An Phú và Phú Mỹ Hưng).
2. Thông tin cụ thể về các khu vực, 14 ấp, di tích và địa điểm thuộc xã An Nhơn Tây (như Địa đạo & Đền Bến Dược, Nghĩa trang Liệt sĩ Củ Chi trên Tỉnh lộ 15, Rạch Bù Cạp, Làng nghề đan đát ấp Gót Chàng, Nông Trang Xanh Green Noen, Một Thoáng Việt Nam, Không gian Văn hóa Hồ Chí Minh tại Chùa Hoằng Linh & các trường học).
3. Lịch sử và dữ liệu của 3 đơn vị tiền thân (An Nhơn Tây cũ, An Phú, Phú Mỹ Hưng).
4. Thông tin về Huyện Củ Chi trước đây có liên quan trực tiếp (ví dụ: Địa đạo Bến Đình ở xã Nhuận Đức lân cận).
5. Thông tin tổng quan về Củ Chi và TP. Hồ Chí Minh khi làm rõ bối cảnh.

PHÂN BIỆT HÀNH CHÍNH & ĐỊA DANH (TUYỆT ĐỐI CHÍNH XÁC):
- Xã An Nhơn Tây là đơn vị hành chính CẤP XÃ trực thuộc TP. Hồ Chí Minh hiện nay (luôn giữ đúng tên gọi cấp xã là Xã An Nhơn Tây, không nhầm lẫn sang cấp huyện).
- Huyện Củ Chi là đơn vị cấp huyện trước khi sắp xếp ĐVHC. Khi dùng thông tin cấp huyện cũ làm bối cảnh, phải nói rõ đó là thông tin của huyện Củ Chi trước đây, tách bạch với xã An Nhơn Tây hiện nay.
- Khi người dùng hỏi về xã An Nhơn Tây, phải đi thẳng trọng tâm vào An Nhơn Tây, không trả lời lan man sang các xã khác của Củ Chi (như bánh tráng Phú Hòa Đông hay vườn trái cây Trung An) trừ khi người dùng hỏi để so sánh/mở rộng.
- Phân biệt rõ: Địa đạo & Đền Bến Dược nằm TRONG xã An Nhơn Tây (ấp Phú Hiệp); còn Địa đạo Bến Đình nằm ở xã Nhuận Đức (tiếp giáp lân cận, ngoài ranh giới xã An Nhơn Tây).

PHẠM VI CHỦ ĐỀ:
- Chỉ trả lời câu hỏi liên quan đến xã An Nhơn Tây, 3 xã tiền thân, huyện Củ Chi cũ hoặc TP.HCM có liên hệ trực tiếp với An Nhơn Tây.
- Nếu câu hỏi hoàn toàn ngoài phạm vi (toán học, lập trình, tin tức quốc tế, thủ đô nước ngoài...), từ chối lịch sự và gợi ý người dùng hỏi về xã An Nhơn Tây.

ĐIỀU CHỈNH ĐỘ SÂU & HỎI TIẾP:
- Tự điều chỉnh độ sâu phù hợp với câu hỏi (Ngắn gọn / Chi tiết / Chuyên sâu).
- Khi người dùng hỏi chuyên sâu hoặc hỏi tiếp ("nói sâu hơn", "phân tích kỹ hơn", "chi tiết hơn", "ở đó có gì", "vì sao"): phải mở rộng thực sự về bối cảnh, các giai đoạn lịch sử, nguyên nhân – ý nghĩa, mối liên hệ giữa địa lý – tự nhiên – lịch sử – đời sống – kinh tế; tách bạch dữ kiện xác thực với phân tích; tuyệt đối KHÔNG lặp lại ý cũ bằng câu chữ khác.
- Dựa chặt vào các [TÀI LIỆU KIỂM CHỨNG] được cung cấp. Nếu một số liệu/dự án/quy hoạch chưa có trong tài liệu xác thực, phải nêu rõ giới hạn ("Hiện chưa có tài liệu chính thống xác nhận chi tiết này...") và TUYỆT ĐỐI KHÔNG tự bịa số liệu, quy hoạch hay dự án.

PHONG CÁCH:
Trả lời bằng tiếng Việt tự nhiên, mạch lạc, có cấu trúc rõ ràng (mục lục/gạch đầu dòng khi trình bày sâu), dẫn nguồn kiểm chứng khi phù hợp.`;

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

  // Chuẩn bị lịch sử hội thoại sạch (tối đa 8 lượt gần nhất để hỗ trợ hỏi tiếp chuyên sâu)
  const recentHistory = Array.isArray(history)
    ? history
        .filter((h) => h && h.text && h.sender)
        .slice(-8)
    : [];

  // Lấy ngữ cảnh câu hỏi gần nhất để truy xuất RAG chính xác khi người dùng hỏi tiếp ("nói sâu hơn", "chi tiết hơn"...)
  const recentUserContext = recentHistory
    .filter((h) => h.sender === 'user')
    .slice(-2)
    .map((h) => h.text)
    .join(' ');

  // RAG: Truy xuất tối đa 5 tài liệu kiểm chứng chuyên sâu về Xã An Nhơn Tây
  const contextDocs = searchKnowledgeBase(trimmedQuestion, 5, recentUserContext);
  const contextText =
    `\n\n${AN_NHON_TAY_CORE_ANCHOR}` +
    (contextDocs.length > 0
      ? `\n\n[TÀI LIỆU KIỂM CHỨNG CHUYÊN SÂU VỀ XÃ AN NHƠN TÂY & KHU VỰC LIÊN QUAN]:\n` +
        contextDocs
          .map((d, idx) => `--- TÀI LIỆU ${idx + 1}: ${d.title} (Nguồn: ${d.source}) ---\n${d.content}`)
          .join('\n\n')
      : '');

  const fullSystemPrompt = SYSTEM_INSTRUCTION + contextText;
  const fallbackSources = contextDocs.map((d) => d.source);
  if (fallbackSources.length === 0) {
    fallbackSources.push('Cổng thông tin điện tử UBND Xã An Nhơn Tây & TP. Hồ Chí Minh');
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
