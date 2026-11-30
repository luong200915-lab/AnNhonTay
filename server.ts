import express from 'express';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';
import { aiService } from './server/aiService';
import { syncDataToSource } from './server/syncDataService';
import { AIClientError, sanitizeSecretText } from './src/utils/geminiModelManager';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '50mb' }));

// Health check & status endpoint for AI
app.get('/api/ai-status', (_req, res) => {
  res.json({
    configured: aiService.isConfigured(),
    provider: 'Google Gemini AI (Auto-Discovery & Fallback)',
    model: aiService.getActiveModelLabel()
  });
});

// Sync Admin CMS / LocalStorage data directly into source code (src/data/cuchiData.ts)
// writeToSourceCode=true: also rewrites cuchiData.ts (only on explicit Admin CMS button press)
// writeToSourceCode=false (default): only snapshots to admin_exported_data.json (safe, no HMR reload)
app.post('/api/sync-data-to-source', (req, res) => {
  try {
    const { articles, locations, media, writeToSourceCode } = req.body;
    if (!articles && !locations && !media) {
      return res.status(400).json({
        error: 'INVALID_PAYLOAD',
        message: 'Khong co du lieu bai viet, dia diem hoac media de dong bo.'
      });
    }

    const result = syncDataToSource({ articles, locations, media, writeToSourceCode: !!writeToSourceCode });
    if (writeToSourceCode) {
      console.log(
        `[Sync] Da ghi vao source code luc ${result.syncedAt}: ${result.articlesCount} bai viet, ${result.locationsCount} dia diem, ${result.mediaCount} media.`
      );
    } else {
      console.log(`[Sync] Da luu snapshot JSON luc ${result.syncedAt}: ${result.articlesCount} bai viet.`);
    }
    return res.json(result);
  } catch (err: any) {
    console.error('Loi khi dong bo du lieu vao source code:', err?.message || err);
    return res.status(500).json({
      error: 'SYNC_ERROR',
      message: err?.message || 'Da xay ra loi khi ghi du lieu vao file source code.'
    });
  }
});

// AI Assistant endpoint
app.post('/api/ai-chat', async (req, res) => {
  try {
    const { question, history } = req.body;

    if (!question || typeof question !== 'string') {
      return res.status(400).json({
        error: 'INVALID_INPUT',
        message: 'Câu hỏi không hợp lệ hoặc bị trống.'
      });
    }

    if (!aiService.isConfigured()) {
      return res.status(503).json({
        error: 'CONFIG_REQUIRED',
        message:
          'Hệ thống chưa được cấu hình GEMINI_API_KEY. Vui lòng tạo file .env tại thư mục gốc của dự án và khai báo khóa API của bạn (ví dụ: GEMINI_API_KEY=AIzaSy...) để kích hoạt Trợ lý AI thực sự.'
      });
    }

    const result = await aiService.generateAnswer(question, history);
    return res.json(result);
  } catch (err: any) {
    console.error('Lỗi khi xử lý yêu cầu AI:', sanitizeSecretText(err?.message || String(err)));

    if (err instanceof AIClientError) {
      const statusMap: Record<string, number> = {
        CONFIG_REQUIRED: 503,
        UNAUTHENTICATED: 401,
        PERMISSION_DENIED: 403,
        INVALID_ARGUMENT: 400,
        RATE_LIMIT: 429,
        TIMEOUT: 504,
      };
      return res.status(statusMap[err.code] || 503).json({
        error: err.code,
        message: err.userMessage,
      });
    }

    return res.status(503).json({
      error: 'SERVICE_UNAVAILABLE',
      message: 'Hệ thống Trợ lý AI đang tạm thời gián đoạn phản hồi. Vui lòng thử lại sau ít giây.',
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV === 'production') {
    app.use(express.static('dist'));
    app.get('*', (_req, res) => {
      res.sendFile('dist/index.html', { root: '.' });
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

startServer();
