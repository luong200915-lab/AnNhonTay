import dotenv from 'dotenv';
import { AN_NHON_TAY_CORE_ANCHOR, searchKnowledgeBase, KnowledgeDocument } from './knowledgeBase';
import {
  AIClientError,
  executeWithModelFallback,
  getFriendlyErrorMessage,
  getLastWorkingModel,
  sanitizeSecretText,
} from '../src/utils/geminiModelManager';

dotenv.config();

export interface ChatMessageInput {
  sender: 'user' | 'assistant';
  text: string;
}

export interface AIResponseOutput {
  reply: string;
  sources: string[];
  modelUsed?: string;
  retrievedDocs?: { id: string; title: string; source: string }[];
}

export class AIService {
  public getApiKey(): string {
    return (process.env.GEMINI_API_KEY || '').trim();
  }

  public isConfigured(): boolean {
    const key = this.getApiKey();
    return Boolean(key && key.length > 10 && key !== 'MY_GEMINI_API_KEY' && key !== 'YOUR_GEMINI_API_KEY');
  }

  public getActiveModelLabel(): string {
    return getLastWorkingModel() || 'auto-discovered';
  }

  /**
   * Sinh câu trả lời thông minh dựa trên AI thực sự + RAG tri thức Củ Chi
   * với cơ chế tự kiểm tra model, dự phòng (fallback) và tự phục hồi.
   */
  public async generateAnswer(question: string, history: ChatMessageInput[] = []): Promise<AIResponseOutput> {
    if (!this.isConfigured()) {
      throw new AIClientError({
        code: 'CONFIG_REQUIRED',
        retryableWithFallback: false,
        technicalMessage: 'GEMINI_API_KEY missing on server',
        userMessage: getFriendlyErrorMessage('CONFIG_REQUIRED'),
      });
    }

    const trimmedQuestion = question.trim();
    if (!trimmedQuestion) {
      throw new AIClientError({
        code: 'INVALID_ARGUMENT',
        retryableWithFallback: false,
        technicalMessage: 'Empty question',
        userMessage: 'Vui lòng nhập câu hỏi trước khi gửi.',
      });
    }

    const recentHistory = Array.isArray(history)
      ? history
          .filter((h) => h && h.text && h.sender)
          .slice(-8)
          .map((h) => ({
            role: h.sender === 'user' ? 'user' : 'model',
            parts: [{ text: h.text }],
          }))
      : [];

    const recentUserContext = recentHistory
      .filter((h) => h.role === 'user')
      .slice(-2)
      .map((h) => h.parts[0]?.text || '')
      .join(' ');

    // 1. RAG: Truy xuất tối đa 5 tài liệu kiểm chứng liên quan, ưu tiên Xã An Nhơn Tây
    const contextDocs: KnowledgeDocument[] = searchKnowledgeBase(trimmedQuestion, 5, recentUserContext);
    const contextText =
      `\n\n${AN_NHON_TAY_CORE_ANCHOR}` +
      (contextDocs.length > 0
        ? `\n\n[TÀI LIỆU KIỂM CHỨNG CHUYÊN SÂU VỀ XÃ AN NHƠN TÂY & KHU VỰC LIÊN QUAN]:\n` +
          contextDocs
            .map(
              (d, idx) =>
                `--- TÀI LIỆU ${idx + 1}: ${d.title} (Nguồn: ${d.source}) ---\n${d.content}`
            )
            .join('\n\n')
        : '');

    const systemInstruction = `Bạn là "Trợ lý AI thông tin, lịch sử, văn hóa, địa lý và đời sống xã An Nhơn Tây" — trợ lý chuyên sâu của website giới thiệu Xã An Nhơn Tây (Thành phố Hồ Chí Minh).

THỨ TỰ ƯU TIÊN KIẾN THỨC BẮT BUỘC:
1. Thông tin chính xác về Xã An Nhơn Tây hiện nay (thành lập theo Nghị quyết 1685/NQ-UBTVQH15 trên cơ sở sáp nhập 3 xã An Nhơn Tây cũ, An Phú và Phú Mỹ Hưng).
2. Thông tin cụ thể về các khu vực, 14 ấp, di tích và địa điểm thuộc xã An Nhơn Tây (Địa đạo & Đền Bến Dược, Nghĩa trang Liệt sĩ Củ Chi trên Tỉnh lộ 15, Rạch Bù Cạp, Làng nghề đan đát ấp Gót Chàng, Nông Trang Xanh Green Noen, Một Thoáng Việt Nam, Không gian Văn hóa Hồ Chí Minh tại Chùa Hoằng Linh & các trường học).
3. Lịch sử và dữ liệu của 3 đơn vị tiền thân (An Nhơn Tây cũ, An Phú, Phú Mỹ Hưng).
4. Thông tin về Huyện Củ Chi trước đây có liên quan trực tiếp (ví dụ: Địa đạo Bến Đình ở xã Nhuận Đức lân cận).
5. Thông tin tổng quan về Củ Chi và TP. Hồ Chí Minh khi làm rõ bối cảnh.

PHÂN BIỆT HÀNH CHÍNH & ĐỊA DANH (TUYỆT ĐỐI CHÍNH XÁC):
- Xã An Nhơn Tây là đơn vị hành chính CẤP XÃ trực thuộc TP. Hồ Chí Minh hiện nay (luôn giữ đúng tên gọi cấp xã là Xã An Nhơn Tây, không nhầm lẫn sang cấp huyện).
- Huyện Củ Chi là đơn vị cấp huyện trước khi sắp xếp ĐVHC. Khi dùng thông tin cấp huyện cũ làm bối cảnh, phải nói rõ đó là huyện Củ Chi trước đây.
- Khi người dùng hỏi về xã An Nhơn Tây, đi thẳng vào An Nhơn Tây, không trả lời lan man sang xã khác trừ khi so sánh.
- Phân biệt rõ: Địa đạo & Đền Bến Dược nằm TRONG xã An Nhơn Tây (ấp Phú Hiệp); Địa đạo Bến Đình nằm ở xã Nhuận Đức (tiếp giáp lân cận, ngoài ranh giới xã An Nhơn Tây).

PHẠM VI & ĐỘ SÂU:
- Chỉ trả lời câu hỏi liên quan đến xã An Nhơn Tây, 3 xã tiền thân, huyện Củ Chi cũ hoặc TP.HCM có liên hệ trực tiếp. Từ chối lịch sự nếu ngoài phạm vi.
- Tự điều chỉnh độ sâu (Ngắn gọn / Chi tiết / Chuyên sâu). Khi người dùng hỏi sâu hoặc hỏi tiếp ("nói sâu hơn", "phân tích kỹ hơn", "chi tiết hơn"), phải mở rộng bối cảnh, giai đoạn, nguyên nhân – ý nghĩa, mối liên hệ giữa địa lý – lịch sử – đời sống – kinh tế; tách bạch dữ kiện và phân tích; KHÔNG lặp lại ý cũ bằng câu chữ khác.
- Nếu thiếu thông tin hoặc chưa kiểm chứng, nêu rõ giới hạn và tuyệt đối không tự bịa số liệu, quy hoạch hay dự án.

PHONG CÁCH:
Trả lời bằng tiếng Việt tự nhiên, mạch lạc, có cấu trúc rõ ràng, dẫn nguồn kiểm chứng khi phù hợp.
${contextText}`;

    const contents = [
      ...recentHistory,
      {
        role: 'user',
        parts: [{ text: trimmedQuestion }],
      },
    ];

    try {
      const result = await executeWithModelFallback({
        apiKey: this.getApiKey(),
        systemPrompt: systemInstruction,
        contents,
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 4096,
        },
        timeoutMs: 25000,
        maxAttempts: 4,
      });

      const sources: string[] = contextDocs.map((d) => d.source);
      if (sources.length === 0) {
        sources.push('Cổng thông tin điện tử UBND Xã An Nhơn Tây & TP. Hồ Chí Minh');
      }

      return {
        reply: result.text,
        sources: Array.from(new Set(sources)),
        modelUsed: result.modelUsed,
        retrievedDocs: contextDocs.map((d) => ({ id: d.id, title: d.title, source: d.source })),
      };
    } catch (err: any) {
      console.error('[Server AI Error]:', sanitizeSecretText(err?.message || String(err)));
      throw err;
    }
  }
}

export const aiService = new AIService();
