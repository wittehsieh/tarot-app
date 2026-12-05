import { defineConfig } from 'vite';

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

export default defineConfig({
  base: './',
  plugins: [autoCacheBustPlugin()],
  server: {
    host: true,
    port: 5173,
    allowedHosts: true
  }
});
