import React, { useState, useRef, useEffect } from 'react';
import {
  Send,
  Sparkles,
  MapPin,
  RefreshCw,
  X,
  RotateCcw,
  Copy,
  Check,
  AlertCircle,
  Key,
  HelpCircle,
} from 'lucide-react';
import { AIChatMessage, LocationPoint } from '../types';
import {
  generateAnswer,
  isConfigured,
  setUserApiKey,
  AIClientError,
} from '../utils/aiClient';
import { sanitizeSecretText } from '../utils/geminiModelManager';

interface AIAssistantProps {
  locations: LocationPoint[];
  onOpenLocationOnMap?: (locationId: string) => void;
  isOpen: boolean;
  onToggleOpen: () => void;
}

const INITIAL_GREETING: AIChatMessage = {
  id: 'welcome',
  sender: 'assistant',
  text: 'Xin chào! Mình là Trợ lý AI thông tin, lịch sử, văn hóa, địa lý và đời sống xã An Nhơn Tây (TP. Hồ Chí Minh). Bạn có thể hỏi mình từ tổng quan đến chuyên sâu về quá trình hình thành xã, 14 ấp, di tích Bến Dược, Không gian Văn hóa Hồ Chí Minh, địa lý – thiên nhiên, làng nghề, đời sống và định hướng phát triển địa phương.',
  timestamp: 'Vừa xong',
  sources: ['Cổng thông tin UBND Xã An Nhơn Tây', 'UBND Thành phố Hồ Chí Minh', 'Ban Quản lý Di tích Địa đạo Củ Chi']
};

const SUGGESTED_QUESTIONS = [
  'Xã An Nhơn Tây hiện nay được hình thành như thế nào?',
  'Những địa danh lịch sử nào gắn với xã An Nhơn Tây?',
  'Không gian văn hóa Hồ Chí Minh tại xã An Nhơn Tây có ý nghĩa gì?',
  'An Nhơn Tây có những đặc điểm địa lý và thiên nhiên nào?',
  'Đời sống, làng nghề và văn hóa người dân An Nhơn Tây có gì đặc trưng?',
  'Phân tích tiềm năng du lịch và phát triển của xã An Nhơn Tây.'
];

export const AIAssistant: React.FC<AIAssistantProps> = ({
  locations,
  onOpenLocationOnMap,
  onToggleOpen,
  isOpen
}) => {
  const [messages, setMessages] = useState<AIChatMessage[]>([INITIAL_GREETING]);
  const [inputQuestion, setInputQuestion] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStatus, setLoadingStatus] = useState('Trợ lý AI đang xử lý...');
  const [lastFailedQuestion, setLastFailedQuestion] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copiedMessageId, setCopiedMessageId] = useState<string | null>(null);
  const [showConfigGuide, setShowConfigGuide] = useState(false);
  const [userApiKey, setUserApiKeyState] = useState('');
  const [apiKeyInput, setApiKeyInput] = useState('');
  const [apiKeySaved, setApiKeySaved] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isLoading, isOpen]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
    }
  }, [inputQuestion]);

  // Kiểm tra key đã có khi mở
  useEffect(() => {
    if (isOpen && !isConfigured()) {
      setShowConfigGuide(true);
    }
  }, [isOpen]);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedMessageId(id);
      setTimeout(() => setCopiedMessageId(null), 2000);
    });
  };

  const handleResetChat = () => {
    setMessages([INITIAL_GREETING]);
    setErrorMessage(null);
    setLastFailedQuestion(null);
    setInputQuestion('');
  };

  const handleSaveApiKey = () => {
    const k = apiKeyInput.trim();
    if (!k || k.length < 10) return;
    setUserApiKey(k);
    setUserApiKeyState(k);
    setApiKeySaved(true);
    setShowConfigGuide(false);
    setTimeout(() => setApiKeySaved(false), 3000);
  };

  const handleSend = async (questionText?: string) => {
    const q = (questionText || inputQuestion).trim();
    if (!q || isLoading) return;

    // Nếu chưa có key thì hiện panel nhập key
    if (!isConfigured()) {
      setShowConfigGuide(true);
      return;
    }

    setInputQuestion('');
    setErrorMessage(null);
    setLastFailedQuestion(null);

    const userMsg: AIChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: q,
      timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
    };

    const newHistory = [...messages, userMsg];
    setMessages(newHistory);
    setLoadingStatus('Đang kết nối trợ lý AI...');
    setIsLoading(true);

    try {
      const cleanHistory = messages
        .filter((m) => !m.isDeclined && !m.id.startsWith('error-'))
        .map((m) => ({ sender: m.sender, text: m.text }));

      const result = await generateAnswer(q, cleanHistory, {
        onStatusChange: (status) => setLoadingStatus(status),
      });

      let relatedLoc: { name: string; id: string } | undefined;
      const answerText = result.reply || '';

      if (locations && locations.length > 0) {
        const matchedLoc = locations.find((l) =>
          answerText.toLowerCase().includes(l.name.toLowerCase())
        );
        if (matchedLoc) {
          relatedLoc = { name: matchedLoc.name, id: matchedLoc.id };
        }
      }

      const botMsg: AIChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'assistant',
        text: answerText,
        timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
        sources: Array.isArray(result.sources) && result.sources.length > 0
          ? result.sources
          : ['Cơ sở dữ liệu Huyện Củ Chi'],
        relatedLocation: relatedLoc
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err: any) {
      console.error('Lỗi khi gọi AI:', sanitizeSecretText(err?.message || 'Unknown error'));
      const isAuthOrConfigErr =
        err instanceof AIClientError &&
        (err.code === 'CONFIG_REQUIRED' || err.code === 'UNAUTHENTICATED' || err.code === 'PERMISSION_DENIED');
      if (isAuthOrConfigErr) setShowConfigGuide(true);

      const errText =
        err instanceof AIClientError
          ? err.userMessage
          : 'Hệ thống Trợ lý AI đang tạm thời gián đoạn kết nối. Câu hỏi của bạn vẫn được giữ nguyên, vui lòng thử lại sau ít giây.';
      setErrorMessage(errText);
      setLastFailedQuestion(q);

      const errorMsg: AIChatMessage = {
        id: `error-${Date.now()}`,
        sender: 'assistant',
        text: `⚠️ **Thông báo từ Trợ lý AI:**\n\n${errText}`,
        timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
        isDeclined: true
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!isOpen) {
    return (
      <div className="fixed bottom-20 right-4 sm:bottom-6 sm:right-6 z-40">
        <button
          onClick={onToggleOpen}
          className="group relative flex items-center gap-2.5 px-4 py-3 bg-[#243D2B] hover:bg-[#617A50] text-[#FAF6ED] rounded-full shadow-2xl border-2 border-[#FAF6ED]/30 hover:border-[#C76B45] transition-all duration-300 hover:scale-105 cursor-pointer"
          aria-label="Mở Trợ lý AI"
        >
          <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C76B45] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-[#C76B45]"></span>
          </span>

          <img
            src="/AnNhonTay/assets/aistudio/logo.png"
            alt="Logo Lớp 12A5"
            className="h-7 w-auto object-contain group-hover:scale-105 transition-transform shrink-0"
          />

          <div className="text-left font-mono pr-1">
            <div className="text-xs font-bold leading-tight flex items-center gap-1.5">
              <span>Trợ lý AI</span>
            </div>
            <div className="text-[10px] text-[#FAF6ED]/70 leading-none">Mô hình AI Đất Thép</div>
          </div>
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-3 right-3 sm:bottom-5 sm:right-5 z-50 w-[calc(100vw-1.5rem)] sm:w-[460px] md:w-[500px] h-[620px] max-h-[90vh] bg-[#FAF6ED] border-2 border-[#243D2B] rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-200">
      {/* Header */}
      <div className="bg-[#243D2B] text-[#FAF6ED] p-3 px-4 flex items-center justify-between border-b border-[#243D2B] select-none shrink-0">
        <div className="flex items-center gap-2.5">
          <img
            src="/AnNhonTay/assets/aistudio/logo.png"
            alt="Logo Lớp 12A5"
            className="h-8 w-auto object-contain shrink-0"
          />
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-heading text-lg md:text-xl tracking-wider uppercase leading-none">
                Trợ Lý AI
              </h3>
              {isConfigured() && (
                <span className="inline-flex items-center gap-1 text-[10px] font-mono bg-green-700/40 text-green-300 px-1.5 py-0.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block"></span>
                  Online
                </span>
              )}
            </div>
            <span className="text-[10px] font-mono text-[#FAF6ED]/75">
              Chuyên sâu Xã An Nhơn Tây • Lịch sử, Văn hóa & Đời sống
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={handleResetChat}
            className="p-1.5 text-[#FAF6ED]/80 hover:text-[#FAF6ED] hover:bg-[#FAF6ED]/10 rounded transition-colors cursor-pointer"
            title="Bắt đầu cuộc trò chuyện mới"
            aria-label="Cuộc trò chuyện mới"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            onClick={() => setShowConfigGuide(!showConfigGuide)}
            className="p-1.5 text-[#FAF6ED]/80 hover:text-[#FAF6ED] hover:bg-[#FAF6ED]/10 rounded transition-colors cursor-pointer"
            title="Cấu hình API Key"
            aria-label="Cấu hình API Key"
          >
            <Key className="w-4 h-4" />
          </button>

          <button
            onClick={onToggleOpen}
            className="p-1.5 text-[#FAF6ED]/80 hover:text-[#FAF6ED] hover:bg-[#FAF6ED]/10 rounded transition-colors cursor-pointer"
            title="Đóng cửa sổ"
            aria-label="Đóng cửa sổ"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Panel nhập API Key */}
      {showConfigGuide && (
        <div className="bg-[#243D2B]/95 text-[#FAF6ED] p-4 text-xs font-mono border-b border-[#FAF6ED]/20 space-y-3 animate-in fade-in duration-200">
          <div className="flex items-center justify-between font-bold text-[#C76B45]">
            <span className="flex items-center gap-1.5">
              <Key className="w-3.5 h-3.5" />
              CẤU HÌNH GEMINI API KEY
            </span>
            {isConfigured() && (
              <button onClick={() => setShowConfigGuide(false)} className="text-[#FAF6ED]/60 hover:text-[#FAF6ED] text-base">
                ×
              </button>
            )}
          </div>

          {isConfigured() ? (
            <p className="text-green-400 font-body flex items-center gap-1.5">
              ✅ API Key đã được cấu hình. Trợ lý AI sẵn sàng hoạt động.
            </p>
          ) : (
            <p className="text-[#FAF6ED]/85 leading-relaxed font-body">
              Trợ lý AI sử dụng Google Gemini. Vui lòng nhập API Key miễn phí từ{' '}
              <a
                href="https://aistudio.google.com/app/apikey"
                target="_blank"
                rel="noreferrer"
                className="text-[#C76B45] underline font-bold"
              >
                Google AI Studio
              </a>{' '}
              để kích hoạt.
            </p>
          )}

          <div className="flex gap-2">
            <input
              type="password"
              value={apiKeyInput}
              onChange={(e) => setApiKeyInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') handleSaveApiKey(); }}
              placeholder="AIzaSy..."
              className="flex-1 bg-black/40 border border-[#FAF6ED]/30 rounded px-2 py-1.5 text-[#FAF6ED] placeholder-[#FAF6ED]/40 focus:outline-none focus:border-[#C76B45] text-xs"
            />
            <button
              onClick={handleSaveApiKey}
              disabled={!apiKeyInput.trim() || apiKeyInput.trim().length < 10}
              className="bg-[#C76B45] hover:bg-[#b05834] disabled:opacity-40 text-[#FAF6ED] px-3 py-1.5 rounded font-bold transition-colors text-xs"
            >
              {apiKeySaved ? '✓ Đã lưu' : 'Lưu'}
            </button>
          </div>
          <p className="text-[#FAF6ED]/50 text-[10px] leading-relaxed">
            Key được lưu trong trình duyệt (localStorage), không gửi về server nào khác ngoài Google AI.
          </p>
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#FAF6ED]">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div
              className={`group relative max-w-[90%] sm:max-w-[85%] rounded-2xl p-3.5 text-sm leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-[#243D2B] text-[#FAF6ED] rounded-tr-none shadow-md'
                  : msg.isDeclined
                  ? 'bg-[#FAF6ED] border-2 border-[#C76B45] text-[#352C24] rounded-tl-none shadow-sm'
                  : 'bg-[#F2E8D5] border border-[#352C24]/15 text-[#352C24] rounded-tl-none shadow-sm'
              }`}
            >
              <div className="whitespace-pre-wrap font-body">
                {msg.text.split('\n').map((line, idx) => {
                  if (line.startsWith('### ')) {
                    return (
                      <h4 key={idx} className="font-bold text-base text-[#243D2B] mt-2 mb-1">
                        {line.replace('### ', '')}
                      </h4>
                    );
                  }
                  if (line.startsWith('## ')) {
                    return (
                      <h3 key={idx} className="font-bold text-lg text-[#243D2B] mt-2 mb-1">
                        {line.replace('## ', '')}
                      </h3>
                    );
                  }
                  if (line.startsWith('**') && line.endsWith('**')) {
                    return (
                      <p key={idx} className="font-bold mt-1.5">
                        {line.replace(/\*\*/g, '')}
                      </p>
                    );
                  }
                  if (line.startsWith('• ') || line.startsWith('- ') || line.startsWith('* ')) {
                    return (
                      <div key={idx} className="my-1 pl-2 font-medium flex items-start gap-1.5">
                        <span className="text-[#C76B45] font-bold shrink-0">•</span>
                        <span>{line.replace(/^[•\-\*]\s*/, '')}</span>
                      </div>
                    );
                  }
                  if (/^\d+\.\s/.test(line)) {
                    return (
                      <div key={idx} className="my-1 pl-2 font-medium">
                        {line}
                      </div>
                    );
                  }
                  return (
                    <p key={idx} className={idx > 0 && line.trim() === '' ? 'h-2' : idx > 0 ? 'mt-1.5' : ''}>
                      {line}
                    </p>
                  );
                })}
              </div>

              {msg.relatedLocation && onOpenLocationOnMap && (
                <div className="mt-3 pt-2 border-t border-[#352C24]/15 flex items-center justify-between">
                  <span className="text-xs text-[#243D2B] font-semibold flex items-center gap-1 truncate">
                    <MapPin className="w-3.5 h-3.5 text-[#C76B45] shrink-0" />
                    <span className="truncate">{msg.relatedLocation.name}</span>
                  </span>
                  <button
                    onClick={() => onOpenLocationOnMap(msg.relatedLocation!.id)}
                    className="text-xs text-[#FAF6ED] bg-[#243D2B] hover:bg-[#617A50] px-2.5 py-1 rounded transition-colors font-mono shrink-0 ml-2 shadow-sm"
                  >
                    Xem vị trí ➔
                  </button>
                </div>
              )}

              {msg.sources && msg.sources.length > 0 && (
                <div className="mt-3 pt-2 border-t border-[#352C24]/10 text-[11px] text-[#352C24]/75 font-mono">
                  <div className="font-bold text-[#617A50] mb-0.5 flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-[#C76B45]" />
                    <span>Nguồn dữ liệu kiểm chứng:</span>
                  </div>
                  <ul className="list-disc list-inside space-y-0.5">
                    {msg.sources.map((s, idx) => (
                      <li key={idx} className="truncate">{s}</li>
                    ))}
                  </ul>
                </div>
              )}

              {msg.sender === 'assistant' && (
                <div className="mt-2 pt-1 flex justify-end">
                  <button
                    onClick={() => handleCopy(msg.id, msg.text)}
                    className="flex items-center gap-1 text-[11px] font-mono text-[#352C24]/60 hover:text-[#243D2B] transition-colors p-1 rounded hover:bg-black/5"
                    title="Sao chép câu trả lời"
                  >
                    {copiedMessageId === msg.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-green-700" />
                        <span className="text-green-700 font-bold">Đã sao chép</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Sao chép</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>

            <span className="text-[10px] text-[#352C24]/50 mt-1 px-1 font-mono">
              {msg.timestamp}
            </span>
          </div>
        ))}

        {isLoading && (
          <div className="flex items-center gap-2.5 text-xs text-[#243D2B] font-mono bg-[#F2E8D5] p-3.5 rounded-2xl max-w-xs border border-[#243D2B]/10 shadow-sm animate-pulse">
            <RefreshCw className="w-4 h-4 animate-spin text-[#C76B45]" />
            <div className="flex flex-col">
              <span className="font-bold">{loadingStatus}</span>
              <span className="text-[10px] text-[#352C24]/70">Tra cứu tri thức Xã An Nhơn Tây & tổng hợp ngôn ngữ</span>
            </div>
          </div>
        )}

        {errorMessage && lastFailedQuestion && !isLoading && (
          <div className="flex justify-center">
            <button
              onClick={() => handleSend(lastFailedQuestion)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#C76B45] text-[#FAF6ED] text-xs font-mono font-bold hover:bg-[#b05834] transition-colors shadow-md"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Thử lại câu hỏi vừa rồi</span>
            </button>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Questions */}
      <div className="bg-[#F2E8D5] px-3 py-2 border-t border-[#352C24]/10 overflow-x-auto flex gap-2 shrink-0 no-scrollbar">
        <span className="text-xs font-mono font-bold text-[#352C24] self-center shrink-0 flex items-center gap-1">
          <HelpCircle className="w-3 h-3 text-[#C76B45]" />
          <span>Gợi ý:</span>
        </span>
        {SUGGESTED_QUESTIONS.map((q, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(q)}
            disabled={isLoading}
            className="text-xs bg-[#FAF6ED] hover:bg-[#243D2B] hover:text-[#FAF6ED] text-[#352C24] border border-[#352C24]/20 px-2.5 py-1 rounded-full whitespace-nowrap transition-colors disabled:opacity-50"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="p-3 bg-[#FAF6ED] border-t border-[#243D2B]/20 flex items-end gap-2 shrink-0"
      >
        <textarea
          ref={textareaRef}
          rows={1}
          value={inputQuestion}
          onChange={(e) => setInputQuestion(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={
            isConfigured()
              ? 'Hỏi về lịch sử, địa lý, di tích, văn hóa, đời sống Xã An Nhơn Tây... (Enter để gửi)'
              : 'Nhập API Key (nhấn 🔑) rồi đặt câu hỏi...'
          }
          disabled={isLoading}
          className="flex-1 bg-[#F2E8D5] border border-[#352C24]/20 rounded-xl px-3 py-2 text-sm text-[#352C24] focus:outline-none focus:border-[#243D2B] resize-none max-h-28 font-body disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={isLoading || !inputQuestion.trim()}
          className="bg-[#243D2B] hover:bg-[#617A50] disabled:opacity-40 text-[#FAF6ED] p-2.5 rounded-xl transition-all font-heading text-lg tracking-wider flex items-center justify-center shrink-0 shadow-sm cursor-pointer"
          title="Gửi câu hỏi (Enter)"
          aria-label="Gửi câu hỏi"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
