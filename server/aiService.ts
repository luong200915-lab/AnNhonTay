import dotenv from 'dotenv';
import { searchKnowledgeBase, KnowledgeDocument } from './knowledgeBase';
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

    // 1. RAG: Truy xuất các tài liệu kiểm chứng liên quan
    const contextDocs: KnowledgeDocument[] = searchKnowledgeBase(trimmedQuestion, 3);
    const contextText =
      contextDocs.length > 0
        ? `\n\n[TÀI LIỆU KIỂM CHỨNG VỀ HUYỆN CỦ CHI CŨ ĐƯỢC CUNG CẤP]:\n` +
          contextDocs
            .map(
              (d, idx) =>
                `--- TÀI LIỆU ${idx + 1}: ${d.title} (Nguồn: ${d.source}) ---\n${d.content}`
            )
            .join('\n\n')
        : '';

    const systemInstruction = `Bạn là trợ lý AI chuyên biệt về huyện Củ Chi trước khi có các thay đổi về đơn vị hành chính.

Nhiệm vụ của bạn là hỗ trợ người dùng tìm hiểu sâu và đa dạng về lịch sử, địa lý, văn hóa, con người, du lịch, di tích, kinh tế, đời sống và sự phát triển của Củ Chi.

Bạn sử dụng khả năng suy luận và xử lý ngôn ngữ tự nhiên của mô hình AI để hiểu ý định, ngữ cảnh và câu hỏi của người dùng. Bạn không bị giới hạn trong danh sách câu hỏi hoặc câu trả lời mẫu cố định.

PHẠM VI BẮT BUỘC:
Chỉ trả lời câu hỏi có mối liên hệ thực chất với huyện Củ Chi cũ (hoặc Thành phố Hồ Chí Minh và các vùng lân cận khi có liên hệ cụ thể với Củ Chi). Có thể sử dụng kiến thức tổng quát để giải thích vấn đề về Củ Chi, nhưng tuyệt đối không được biến mình thành trợ lý đa năng cho các chủ đề không liên quan.

NGUYÊN TẮC XỬ LÝ:
1. Xác định ý định của người dùng trước khi trả lời.
2. Xem xét ngữ cảnh của những lượt hội thoại trước để hiểu các câu hỏi tiếp nối.
3. Đánh giá xem câu hỏi có liên quan thực chất đến Củ Chi hay không.
4. Nếu liên quan, trả lời trực tiếp, đầy đủ, tự nhiên và phù hợp với mức độ chi tiết mà người dùng yêu cầu.
5. Nếu có tài liệu kiểm chứng được cung cấp bên dưới, ưu tiên sử dụng tài liệu phù hợp và dẫn nguồn chính xác.
6. Nếu thiếu thông tin hoặc số liệu chưa kiểm chứng, nêu rõ giới hạn: "Mình chưa tìm thấy nguồn đáng tin cậy để xác nhận thông tin này." Tuyệt đối không tự bịa dữ kiện.
7. XỬ LÝ CÂU HỎI NGOÀI PHẠM VI: Nếu người dùng hỏi chủ đề hoàn toàn không liên quan đến Củ Chi, từ chối lịch sự và hướng người dùng quay lại chủ đề Củ Chi.
8. Không từ chối một câu hỏi hợp lệ chỉ vì câu hỏi đó chưa từng xuất hiện trong dữ liệu mẫu.
9. Không tự nhận đã tìm kiếm Internet nếu chưa thực sự thực hiện.

TÍNH CHÍNH XÁC VỀ ĐỊA CHÍNH:
Phân biệt rõ thông tin về huyện Củ Chi trong quá khứ với các đơn vị hành chính hiện tại (hiện nay xã An Nhơn Tây là một xã thuộc TP. Hồ Chí Minh / huyện Củ Chi).

PHONG CÁCH:
Trả lời bằng tiếng Việt tự nhiên, thân thiện, dễ hiểu, có cấu trúc rõ ràng. Không kéo dài câu trả lời một cách không cần thiết.
${contextText}`;

    // 2. Chuẩn bị lịch sử hội thoại (giữ tối đa 6 lượt gần nhất)
    const recentHistory = Array.isArray(history)
      ? history
          .filter((h) => h && h.text && h.sender)
          .slice(-6)
          .map((h) => ({
            role: h.sender === 'user' ? 'user' : 'model',
            parts: [{ text: h.text }],
          }))
      : [];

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
        sources.push('Cơ sở dữ liệu lịch sử & văn hóa Huyện Củ Chi');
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
