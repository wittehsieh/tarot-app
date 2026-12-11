import {
  handleTarotConsult,
  handleTarotRead,
  handleTarotFollowUp
} from '../../server/tarotGeminiCore.js';

const RWS_KNOWLEDGE_CDN_URL = 'https://wittehsieh.github.io/tarot-app/rwsKnowledgeCompact.json';
let cachedRwsKnowledge = null;

/**
 * 固定落點於美西 (wnam) 的無狀態中繼 Durable Object：
 * 當台灣部分行動電信（如遠傳 IPv6）被 Cloudflare Anycast 路由至香港節點 (HKG)，
 * 且冷啟動尚未套用 Targeted Placement 時，Google Gemini API 會因香港出口 IP 回傳
 * `400 User location is not supported for the API use`。
 * 此時立即透過固定於美西 (wnam) 的 Durable Object 發出請求，100% 避開地區封鎖。
 */
export class GeminiUsRelay {
  constructor(ctx, env) {
    this.ctx = ctx;
    this.env = env;
  }

  async fetch(request) {
    const targetUrl = request.headers.get('x-relay-target');
    const apiKey = request.headers.get('x-goog-api-key') || this.env.GEMINI_API_KEY || '';
    if (!targetUrl) {
      return new Response(JSON.stringify({ error: 'Missing x-relay-target' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const bodyText = await request.text();
    const upstreamRes = await fetch(targetUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey
      },
      body: bodyText
    });

    const resText = await upstreamRes.text();
    return new Response(resText, {
      status: upstreamRes.status,
      headers: {
        'Content-Type': upstreamRes.headers.get('Content-Type') || 'application/json; charset=utf-8'
      }
    });
  }
}

function createRegionalSafeGeminiFetch(env) {
  return async function regionalSafeFetch(url, init = {}) {
    const res = await fetch(url, init);
    if (res.status !== 400 || !env?.GEMINI_RELAY) {
      return res;
    }

    const errText = await res.text().catch(() => '');
    if (!/User location is not supported|FAILED_PRECONDITION/i.test(errText)) {
      return new Response(errText, {
        status: res.status,
        statusText: res.statusText,
        headers: res.headers
      });
    }

    // 偵測到出口節點位於不支援地區（如 HKG），自動切換至美西 (wnam) Durable Object 重新發送
    const id = env.GEMINI_RELAY.idFromName('wnam-us-west-relay-v1');
    const stub = env.GEMINI_RELAY.get(id, { locationHint: 'wnam' });
    const rawHeaders = init.headers || {};
    const apiKey =
      (typeof rawHeaders.get === 'function'
        ? rawHeaders.get('x-goog-api-key')
        : rawHeaders['x-goog-api-key']) ||
      env.GEMINI_API_KEY ||
      '';

    return stub.fetch('https://gemini-us-relay.internal/proxy', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-relay-target': String(url),
        'x-goog-api-key': apiKey
      },
      body: init.body
    });
  };
}

function withSafeGeminiEnv(env) {
  return Object.assign(Object.create(env), {
    __geminiFetch: createRegionalSafeGeminiFetch(env)
  });
}

async function getWorkerRwsKnowledge(env) {
  if (cachedRwsKnowledge) return cachedRwsKnowledge;
  const targetUrl = env?.RWS_KNOWLEDGE_URL || RWS_KNOWLEDGE_CDN_URL;
  try {
    const res = await fetch(targetUrl, {
      cf: { cacheTtl: 86400, cacheEverything: true }
    });
    if (res.ok) {
      cachedRwsKnowledge = await res.json();
      return cachedRwsKnowledge;
    }
  } catch {
    // 若靜態知識庫暫時無法連線，仍可依牌名進行白話解牌，不阻斷主流程
  }
  return null;
}

const DEFAULT_ALLOWED_ORIGINS = ['https://wittehsieh.github.io'];

// 單一邊緣節點輕量防刷頻保護（每 IP 每 10 分鐘最多 30 次 AI 請求，正常占卜綽綽有餘，阻擋腳本惡意盜刷額度）
const IP_RATE_WINDOW_MS = 10 * 60 * 1000;
const IP_RATE_MAX_REQUESTS = 30;
const ipRateBuckets = new Map();

function checkIpRateLimit(request) {
  const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
  const now = Date.now();
  if (ipRateBuckets.size > 500) {
    for (const [k, v] of ipRateBuckets) {
      if (now - v.start > IP_RATE_WINDOW_MS) ipRateBuckets.delete(k);
    }
  }
  const rec = ipRateBuckets.get(ip);
  if (!rec || now - rec.start > IP_RATE_WINDOW_MS) {
    ipRateBuckets.set(ip, { start: now, count: 1 });
    return true;
  }
  rec.count += 1;
  return rec.count <= IP_RATE_MAX_REQUESTS;
}

function parseAllowedOrigins(env) {
  const raw = String(env?.ALLOWED_ORIGIN || '').trim();
  if (!raw) return DEFAULT_ALLOWED_ORIGINS;
  if (raw === '*') return ['*'];
  return raw
    .split(',')
    .map((s) => s.trim().replace(/\/+$/, ''))
    .filter(Boolean);
}

function isRequestOriginAllowed(request, env) {
  const allowedList = parseAllowedOrigins(env);
  if (allowedList.includes('*')) return { ok: true, matchedOrigin: request.headers.get('Origin') || '*' };

  const origin = (request.headers.get('Origin') || '').trim().replace(/\/+$/, '');
  if (origin && allowedList.includes(origin)) {
    return { ok: true, matchedOrigin: origin };
  }

  // 若無 Origin 標頭則檢查 Referer 是否來自允許的正式網域
  const referer = (request.headers.get('Referer') || '').trim();
  if (!origin && referer) {
    try {
      const refOrigin = new URL(referer).origin.replace(/\/+$/, '');
      if (allowedList.includes(refOrigin)) {
        return { ok: true, matchedOrigin: refOrigin };
      }
    } catch {
      // invalid referer
    }
  }

  return { ok: false, matchedOrigin: allowedList[0] || 'https://wittehsieh.github.io' };
}

function buildCorsHeaders(request, env) {
  const check = isRequestOriginAllowed(request, env);
  return {
    'Access-Control-Allow-Origin': check.matchedOrigin,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin'
  };
}

function jsonResponse(data, status, corsHeaders) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Access-Control-Allow-Origin': corsHeaders['Access-Control-Allow-Origin'],
      'Content-Type': 'application/json; charset=utf-8',
      ...corsHeaders
    }
  });
}

export default {
  async fetch(request, env) {
    const corsHeaders = buildCorsHeaders(request, env);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    const url = new URL(request.url);
    const pathname = url.pathname;
    const runtimeEnv = withSafeGeminiEnv(env);

    if (request.method === 'GET' && pathname === '/api/health') {
      return jsonResponse(
        {
          ok: true,
          hasGeminiKey: Boolean(env.GEMINI_API_KEY),
          consultModel: env.GEMINI_CONSULT_MODEL || 'gemini-3.5-flash-lite',
          fastReadModel: env.GEMINI_FAST_READ_MODEL || 'gemini-4-hydrogen',
          readModel: env.GEMINI_READ_MODEL || 'gemini-4-neon',
          smartModelRouting: true,
          ingressColo: request.cf?.colo || null,
          placementRegion: 'gcp:us-west1',
          hasUsRelayFallback: Boolean(env.GEMINI_RELAY)
        },
        200,
        corsHeaders
      );
    }

    if (request.method === 'POST' && pathname.startsWith('/api/')) {
      const originCheck = isRequestOriginAllowed(request, env);
      if (!originCheck.ok) {
        return jsonResponse(
          { error: 'Forbidden: Unauthorized origin' },
          403,
          corsHeaders
        );
      }
      if (!checkIpRateLimit(request)) {
        return jsonResponse(
          { error: '請求過於頻繁，請稍候幾分鐘再試。' },
          429,
          corsHeaders
        );
      }
    }

    if (request.method === 'POST' && pathname === '/api/consult') {
      try {
        const body = await request.json();
        const result = await handleTarotConsult({
          messages: body.messages || [],
          forceReady: Boolean(body.forceReady),
          isRevising: Boolean(body.isRevising),
          env: runtimeEnv
        });
        return jsonResponse(result, 200, corsHeaders);
      } catch (err) {
        return jsonResponse(
          { error: err.message || 'Consult API failed' },
          err.statusCode || 500,
          corsHeaders
        );
      }
    }

    if (request.method === 'POST' && pathname === '/api/read') {
      try {
        const body = await request.json();
        const rwsKnowledge = await getWorkerRwsKnowledge(env);
        const result = await handleTarotRead({
          payload: body,
          env: runtimeEnv,
          rwsKnowledge
        });
        return jsonResponse(result, 200, corsHeaders);
      } catch (err) {
        return jsonResponse(
          { error: err.message || 'Read API failed' },
          err.statusCode || 500,
          corsHeaders
        );
      }
    }

    if (request.method === 'POST' && pathname === '/api/followup') {
      try {
        const body = await request.json();
        const rwsKnowledge = await getWorkerRwsKnowledge(env);
        const result = await handleTarotFollowUp({
          payload: body,
          env: runtimeEnv,
          rwsKnowledge
        });
        return jsonResponse(result, 200, corsHeaders);
      } catch (err) {
        return jsonResponse(
          { error: err.message || 'Follow-up API failed' },
          err.statusCode || 500,
          corsHeaders
        );
      }
    }

    return jsonResponse({ error: 'Not Found' }, 404, corsHeaders);
  }
};
