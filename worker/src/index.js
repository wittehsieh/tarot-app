import { handleTarotConsult, handleTarotRead } from '../../server/tarotGeminiCore.js';

function buildCorsHeaders(request, env) {
  const origin = request.headers.get('Origin') || '*';
  const allowed = env.ALLOWED_ORIGIN || '*';
  return {
    'Access-Control-Allow-Origin': allowed === '*' ? origin : allowed,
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

    if (request.method === 'GET' && pathname === '/api/health') {
      return jsonResponse(
        {
          ok: true,
          hasGeminiKey: Boolean(env.GEMINI_API_KEY),
          consultModel: env.GEMINI_CONSULT_MODEL || 'gemini-3.5-flash-lite',
          readModel: env.GEMINI_READ_MODEL || 'gemini-4-neon'
        },
        200,
        corsHeaders
      );
    }

    if (request.method === 'POST' && pathname === '/api/consult') {
      try {
        const body = await request.json();
        const result = await handleTarotConsult({
          messages: body.messages || [],
          env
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
        const result = await handleTarotRead({
          payload: body,
          env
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

    return jsonResponse({ error: 'Not Found' }, 404, corsHeaders);
  }
};
