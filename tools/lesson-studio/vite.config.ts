import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

const studioRoot = path.resolve(import.meta.dirname);

export default defineConfig(() => {
  return {
    root: path.join(studioRoot, 'src'),
    publicDir: path.join(studioRoot, 'public'),
    base: './',
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'studio-single-dir',
        buildStart() {
          const assetsDir = path.join(studioRoot, 'assets');
          if (fs.existsSync(assetsDir)) {
            fs.rmSync(assetsDir, { recursive: true, force: true });
          }
        },
        transformIndexHtml(html, ctx) {
          if (ctx.server) {
            return html.replace(/<script>\s*try\s*\{[\s\S]*?portfolio-unlocked[\s\S]*?<\/script>/, '');
          }
          return html;
        },
      },
    ],
    build: {
      outDir: studioRoot,
      emptyOutDir: false,
    },
    resolve: {
      alias: {
        '@': studioRoot,
      },
    },
    server: {
      host: '0.0.0.0',
      port: 5173,
      allowedHosts: true as const,
      fs: {
        allow: [studioRoot],
      },
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify - file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
