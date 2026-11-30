/**
 * Cloudflare Worker Proxy bảo vệ GEMINI_API_KEY cho website tĩnh GitHub Pages.
 * Cách triển khai miễn phí:
 * 1. Tạo Cloudflare Worker, dán mã này vào.
 * 2. Vào Settings → Variables and Secrets → thêm Secret tên `GEMINI_API_KEY`.
 * 3. Lấy URL Worker (vd: https://annhontay-ai.username.workers.dev)
 *    thêm vào GitHub Repo Secrets tên `VITE_AI_PROXY_URL` và xóa `VITE_GEMINI_API_KEY`.
 */

const ALLOWED_ORIGIN = 'https://luong200915-lab.github.io';
const GEMINI_BASE = 'https://generativelanguage.googleapis.com/v1beta';
const SEED_MODELS = [
  'gemini-3.5-flash-lite',
  'gemini-flash-lite-latest',
  'gemini-3.1-flash-lite',
  'gemini-3.5-flash',
];

function corsHeaders(origin) {
  const allow = origin === ALLOWED_ORIGIN || (origin && origin.startsWith('http://localhost:'))
    ? origin
    : ALLOWED_ORIGIN;
  return {
    'Access-Control-Allow-Origin': allow,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const headers = corsHeaders(origin);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers });
    }
    if (request.method !== 'POST') {
      return new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405, headers });
    }
    if (!env.GEMINI_API_KEY) {
      return new Response(JSON.stringify({ error: 'CONFIG_REQUIRED' }), { status: 503, headers });
    }

    try {
      const { question, history = [], systemPrompt } = await request.json();
      if (!question || typeof question !== 'string') {
        return new Response(JSON.stringify({ error: 'INVALID_ARGUMENT' }), { status: 400, headers });
      }

      // Quét danh sách model khả dụng thực tế
      let candidates = [...SEED_MODELS];
      try {
        const listRes = await fetch(`${GEMINI_BASE}/models?pageSize=100`, {
          headers: { 'x-goog-api-key': env.GEMINI_API_KEY },
        });
        if (listRes.ok) {
          const listData = await listRes.json();
          const discovered = (listData.models || [])
            .filter((m) => Array.isArray(m.supportedGenerationMethods) && m.supportedGenerationMethods.includes('generateContent'))
            .map((m) => (m.name || '').replace(/^models\//, ''))
            .filter((id) => id.startsWith('gemini-') && !/tts|image|nano-banana|lyria|transcribe|robotics|omni|embed/i.test(id));
          if (discovered.length > 0) {
            candidates = Array.from(new Set([...SEED_MODELS.filter((s) => discovered.includes(s)), ...discovered])).slice(0, 5);
          }
        }
      } catch {
        // Dùng SEED_MODELS
      }

      const contents = [
        ...(Array.isArray(history) ? history.slice(-6).map((h) => ({
          role: h.sender === 'user' ? 'user' : 'model',
          parts: [{ text: String(h.text || '') }],
        })) : []),
        { role: 'user', parts: [{ text: question.trim() }] },
      ];

      let lastStatus = 503;
      for (const model of candidates) {
        const bodyPayload = {
          contents,
          generationConfig: { temperature: 0.7, maxOutputTokens: 4096 },
        };
        if (typeof systemPrompt === 'string' && systemPrompt.trim()) {
          bodyPayload.system_instruction = { parts: [{ text: systemPrompt }] };
        }
        const res = await fetch(`${GEMINI_BASE}/models/${encodeURIComponent(model)}:generateContent`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY },
          body: JSON.stringify(bodyPayload),
        });

        if (res.ok) {
          const data = await res.json();
          const reply = (data?.candidates?.[0]?.content?.parts || []).map((p) => p?.text || '').join('').trim();
          if (reply) {
            return new Response(JSON.stringify({ reply, modelUsed: model, sources: [] }), {
              status: 200,
              headers: { ...headers, 'Content-Type': 'application/json' },
            });
          }
        } else {
          lastStatus = res.status;
          if (res.status === 401 || res.status === 403 || res.status === 400) break;
        }
      }

      return new Response(JSON.stringify({ error: 'SERVICE_UNAVAILABLE' }), { status: lastStatus, headers });
    } catch {
      return new Response(JSON.stringify({ error: 'INTERNAL_ERROR' }), { status: 500, headers });
    }
  },
};
