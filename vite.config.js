import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, loadEnv } from 'vite';
import {
  handleTarotConsult,
  handleTarotRead,
  handleTarotFollowUp
} from './server/tarotGeminiCore.js';

let cachedRwsKnowledge = null;
function getLocalRwsKnowledge() {
  if (!cachedRwsKnowledge) {
    const jsonPath = path.resolve(process.cwd(), 'server/rwsKnowledgeCompact.json');
    cachedRwsKnowledge = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  }
  return cachedRwsKnowledge;
}

function readLiveServerEnv(mode) {
  const baseEnv = loadEnv(mode, process.cwd(), '');
  // 每次請求即時讀取 .env.local，貼上 GEMINI_API_KEY 後免重啟 npm run dev 即可立即生效
  const localEnvPath = path.resolve(process.cwd(), '.env.local');
  if (fs.existsSync(localEnvPath)) {
    const raw = fs.readFileSync(localEnvPath, 'utf8');
    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eqIdx = trimmed.indexOf('=');
      if (eqIdx > 0) {
        const key = trimmed.slice(0, eqIdx).trim();
        const val = trimmed.slice(eqIdx + 1).trim().replace(/^['"]|['"]$/g, '');
        baseEnv[key] = val;
      }
    }
  }
  return { ...process.env, ...baseEnv };
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', (chunk) => {
      data += chunk;
      if (data.length > 512 * 1024) {
        reject(new Error('Payload too large'));
      }
    });
    req.on('end', () => {
      try {
        resolve(data ? JSON.parse(data) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, statusCode, payload) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

function createTarotApiMiddleware(mode) {
  return async (req, res, next) => {
    const rawUrl = req.url ? req.url.split('?')[0] : '';
    const url = rawUrl.replace(/^\/tarot-app(?=\/api\/)/, '');
    if (!url.startsWith('/api/')) {
      return next();
    }

    const env = readLiveServerEnv(mode);

    if (req.method === 'GET' && url === '/api/health') {
      const hasKey = Boolean(
        env.GEMINI_API_KEY && !env.GEMINI_API_KEY.includes('在此貼上')
      );
      return sendJson(res, 200, {
        ok: true,
        hasGeminiKey: hasKey,
        consultModel: env.GEMINI_CONSULT_MODEL || 'gemini-3.5-flash-lite',
        readModel: env.GEMINI_READ_MODEL || 'gemini-4-neon',
        strictNeonOnly: true
      });
    }

    if (req.method === 'POST' && url === '/api/consult') {
      try {
        const body = await readJsonBody(req);
        const result = await handleTarotConsult({
          messages: body.messages || [],
          forceReady: Boolean(body.forceReady),
          isRevising: Boolean(body.isRevising),
          env
        });
        return sendJson(res, 200, result);
      } catch (err) {
        return sendJson(res, err.statusCode || 500, {
          error: err.message || 'Consult API failed'
        });
      }
    }

    if (req.method === 'POST' && url === '/api/read') {
      try {
        const body = await readJsonBody(req);
        const result = await handleTarotRead({
          payload: body,
          env,
          rwsKnowledge: getLocalRwsKnowledge()
        });
        return sendJson(res, 200, result);
      } catch (err) {
        return sendJson(res, err.statusCode || 500, {
          error: err.message || 'Read API failed'
        });
      }
    }

    if (req.method === 'POST' && url === '/api/followup') {
      try {
        const body = await readJsonBody(req);
        const result = await handleTarotFollowUp({
          payload: body,
          env,
          rwsKnowledge: getLocalRwsKnowledge()
        });
        return sendJson(res, 200, result);
      } catch (err) {
        return sendJson(res, err.statusCode || 500, {
          error: err.message || 'Follow-up API failed'
        });
      }
    }

    return sendJson(res, 404, { error: 'Not Found' });
  };
}

function tarotLocalApiPlugin(mode) {
  return {
    name: 'tarot-gemini-local-api',
    configureServer(server) {
      server.middlewares.use(createTarotApiMiddleware(mode));
    },
    configurePreviewServer(server) {
      server.middlewares.use(createTarotApiMiddleware(mode));
    }
  };
}

function autoCacheBustPlugin() {
  const buildId = String(Date.now());
  return {
    name: 'auto-cache-bust-version',
    apply: 'build',
    transformIndexHtml(html) {
      const snippet = `<script>(function(){var cur="${buildId}";fetch("./version.json?_="+Date.now(),{cache:"no-store"}).then(function(r){return r.ok?r.json():null;}).then(function(d){if(d&&d.v&&d.v!==cur){var u=new URL(location.href);if(u.searchParams.get("v")!==d.v){u.searchParams.set("v",d.v);location.replace(u.toString());}}}).catch(function(){});})();</script>`;
      return html.replace('</head>', `  ${snippet}\n  </head>`);
    },
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'version.json',
        source: JSON.stringify({ v: buildId })
      });
    }
  };
}

export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [tarotLocalApiPlugin(mode), autoCacheBustPlugin()],
  server: {
    host: true,
    port: 5173,
    allowedHosts: true
  }
}));
