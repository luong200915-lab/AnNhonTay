/**
 * Client-side AI Service cho GitHub Pages (static hosting).
 * Gọi trực tiếp Google Generative Language REST API từ trình duyệt.
 * Tích hợp cơ chế RAG (Retrieval-Augmented Generation) từ knowledgeBase.
 */

import { searchKnowledgeBase } from './knowledgeBase';

export interface ChatMessageInput {
  sender: 'user' | 'assistant';
  text: string;
}

export interface AIResponseOutput {
  reply: string;
  sources: string[];
}

// Lấy API key: ưu tiên biến môi trường build-time (Vite), fallback localStorage
export function getApiKey(): string {
  const envKey = import.meta.env.VITE_GEMINI_API_KEY as string | undefined;
  if (envKey && envKey.trim() && envKey !== 'YOUR_GEMINI_API_KEY') {
    return envKey.trim();
  }
  // Fallback: người dùng tự nhập trong session (lưu tạm localStorage)
  return localStorage.getItem('gemini_api_key') || '';
}

export function setUserApiKey(key: string): void {
  localStorage.setItem('gemini_api_key', key.trim());
}

export function isConfigured(): boolean {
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
Phân biệt rõ thông tin về huyện Củ Chi trong quá khứ với các đơn vị hành chính hiện tại.

PHONG CÁCH:
Trả lời bằng tiếng Việt tự nhiên, thân thiện, dễ hiểu, có cấu trúc rõ ràng (dùng gạch đầu dòng, danh sách khi cần). Không kéo dài câu trả lời một cách không cần thiết.`;

// Danh sách model ưu tiên sử dụng (tự động chuyển sang model tiếp theo khi gặp lỗi/404/timeout)
const MODEL_CANDIDATES = [
  'gemini-3.5-flash',
  'gemini-3.5-flash-lite',
  'gemini-flash-latest',
  'gemini-flash-lite-latest',
];

async function callGeminiREST(
  model: string,
  systemPrompt: string,
  contents: { role: string; parts: { text: string }[] }[],
  apiKey: string
): Promise<string> {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 45000);

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemPrompt }] },
        contents,
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 2048,
        }
      })
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      const errBody = await response.text();
      if (response.status === 429) throw new Error('RATE_LIMIT: Quá giới hạn tần suất gọi API (429). Vui lòng thử lại sau ít giây.');
      if (response.status === 400) throw new Error(`INVALID_REQUEST (400): ${errBody.slice(0, 200)}`);
      if (response.status === 403) throw new Error('INVALID_API_KEY: Khóa API không có quyền truy cập hoặc bị từ chối (403).');
      if (response.status === 404) throw new Error(`MODEL_NOT_FOUND: Mô hình "${model}" không tồn tại hoặc không khả dụng (404).`);
      throw new Error(`API_ERROR (${response.status}): ${errBody.slice(0, 200)}`);
    }

    const data = await response.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) throw new Error('Mô hình không trả về nội dung hợp lệ.');
    return text;
  } catch (err: any) {
    clearTimeout(timeoutId);
    if (err.name === 'AbortError') {
      throw new Error('TIMEOUT: Quá thời gian chờ phản hồi từ AI (45 giây). Vui lòng thử lại.');
    }
    throw err;
  }
}

export async function generateAnswer(
  question: string,
  history: ChatMessageInput[] = []
): Promise<AIResponseOutput> {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error('CONFIG_REQUIRED: Chưa cấu hình Gemini API Key. Vui lòng nhấn biểu tượng 🔑 để nhập API Key.');
  }

  const trimmedQuestion = question.trim();
  if (!trimmedQuestion) throw new Error('Câu hỏi trống không hợp lệ.');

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

  // Chuẩn bị lịch sử hội thoại (tối đa 6 lượt gần nhất)
  const recentHistory = Array.isArray(history)
    ? history
        .filter((h) => h && h.text && h.sender)
        .slice(-6)
        .map((h) => ({
          role: h.sender === 'user' ? 'user' : 'model',
          parts: [{ text: h.text }]
        }))
    : [];

  const contents = [
    ...recentHistory,
    { role: 'user', parts: [{ text: trimmedQuestion }] }
  ];

  let replyText = '';
  let lastError: any = null;
  for (const model of MODEL_CANDIDATES) {
    try {
      replyText = await callGeminiREST(model, fullSystemPrompt, contents, apiKey);
      if (replyText) break;
    } catch (err: any) {
      lastError = err;
      if (err?.message?.includes('INVALID_API_KEY')) {
        throw err;
      }
      console.warn(`${model} thất bại (${err?.message}), thử model tiếp theo...`);
    }
  }
  if (!replyText) {
    throw lastError || new Error('Không thể kết nối đến mô hình AI. Vui lòng thử lại.');
  }

  const sources = contextDocs.map((d) => d.source);
  if (sources.length === 0) sources.push('Cơ sở dữ liệu lịch sử & văn hóa Huyện Củ Chi');

  return {
    reply: replyText,
    sources: Array.from(new Set(sources))
  };
}
