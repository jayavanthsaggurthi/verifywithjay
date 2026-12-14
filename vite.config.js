import { defineConfig } from 'vite';
import { resolve } from 'path';
import { copyFileSync, cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'fs';

function vwjCopyRuntimeAssets() {
  let outDir = 'dist';
  return {
    name: 'vwj-copy-runtime-assets',
    configResolved(config) {
      outDir = config.build.outDir || 'dist';
    },
    closeBundle() {
      const targetOut = resolve(__dirname, outDir);

      // Strip crossorigin from local stylesheet links so file:// previews don't trigger CORS blocks
      const builtHtmlPath = resolve(targetOut, 'index.html');
      if (existsSync(builtHtmlPath)) {
        const html = readFileSync(builtHtmlPath, 'utf-8');
        const fixedHtml = html.replace(
          /<link\s+rel="stylesheet"\s+crossorigin\s+href="(\.\/assets\/[^"]+)">/g,
          '<link rel="stylesheet" href="$1">'
        );
        if (fixedHtml !== html) {
          writeFileSync(builtHtmlPath, fixedHtml, 'utf-8');
        }
      }

      // Copy classic runtime JS scripts loaded via <script src="js/...">
      const runtimeScripts = [
        'config.js',
        'sanitize.js',
        'canvas-bg.js',
        'audio.js',
        'routes.js',
        'simulators.js',
        'circuit-simulators.js',
        'curriculum-data.js',
        'interview-prep.js',
        'quiz-bank.js',
        'dashboard.js',
      ];
      const targetJsDir = resolve(targetOut, 'js');
      mkdirSync(targetJsDir, { recursive: true });
      for (const file of runtimeScripts) {
        const src = resolve(__dirname, 'js', file);
        if (existsSync(src)) {
          copyFileSync(src, resolve(targetJsDir, file));
        }
      }

      // Copy runtime directories directly from project root (no duplicate public/ mirror needed)
      for (const dir of ['assets', 'css', 'data', 'digital', 'verilog', 'systemverilog', 'uvm']) {
        const srcDir = resolve(__dirname, dir);
        if (existsSync(srcDir)) {
          cpSync(srcDir, resolve(targetOut, dir), { recursive: true, force: true });
        }
      }

      // Copy root metadata & standalone static HTML reference/legal pages
      const staticHtmlPages = [
        'CNAME',
        'robots.txt',
        'sitemap.xml',
        'gvim-commands.html',
        'linux-commands.html',
        'git-commands.html',
        'privacy-policy.html',
        'terms-and-conditions.html',
      ];
      for (const page of staticHtmlPages) {
        const src = resolve(__dirname, page);
        if (existsSync(src)) {
          copyFileSync(src, resolve(targetOut, page));
        }
      }
    },
  };
}

export default defineConfig({
  root: '.',
  publicDir: false,
  base: './', // Relative base so the site works both on a domain and when opening dist/index.html locally
  plugins: [vwjCopyRuntimeAssets()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    emptyOutDir: false, // Avoid OneDrive permission issues
    minify: 'esbuild',
    esbuildOptions: {
      drop: ['console', 'debugger'],
    },
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
      },
      output: {
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: (assetInfo) => {
          const info = assetInfo.name.split('.');
          const ext = info[info.length - 1];
          if (/\.(css)$/.test(assetInfo.name)) {
            return `assets/css/[name]-[hash].${ext}`;
          }
          if (/\.(png|jpe?g|gif|svg|webp|ico)$/.test(assetInfo.name)) {
            return `assets/images/[name]-[hash].${ext}`;
          }
          if (/\.(woff2?|ttf|eot)$/.test(assetInfo.name)) {
            return `assets/fonts/[name]-[hash].${ext}`;
          }
          return `assets/[name]-[hash].${ext}`;
        },
      },
    },
  },
  server: {
    port: 3000,
    open: true,
    cors: {
      origin: ['http://localhost:3000', 'http://127.0.0.1:3000', 'http://localhost:4173', 'http://127.0.0.1:4173'],
    },
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, 'js'),
      '@assets': resolve(__dirname, 'assets'),
      '@css': resolve(__dirname, 'css'),
      '@data': resolve(__dirname, 'data'),
    },
  },
  css: {
    postcss: {},
  },
  define: {
    __VWJ_VERSION__: JSON.stringify(process.env.npm_package_version),
    __VWJ_BUILD_TIME__: JSON.stringify(new Date().toISOString()),
  },
  optimizeDeps: {
    include: ['@supabase/supabase-js'],
  },
});