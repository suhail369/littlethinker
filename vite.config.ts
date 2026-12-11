import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { resolve } from 'node:path';

// Cross-origin isolation lets the Python runner pause for input() and stop runaway loops.
// The parent sign-in page (auth.html) is left out: Google's sign-in popup needs to talk back to it.
const isolationHeaders: Record<string, string> = {
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Embedder-Policy': 'require-corp',
};

function isolation(): Plugin {
  const middleware = (req: { url?: string }, res: { setHeader(k: string, v: string): void }, next: () => void) => {
    if (!req.url?.split('?')[0].endsWith('/auth.html')) {
      for (const [k, v] of Object.entries(isolationHeaders)) res.setHeader(k, v);
    }
    next();
  };
  return {
    name: 'cross-origin-isolation',
    configureServer: (server) => void server.middlewares.use(middleware),
    configurePreviewServer: (server) => void server.middlewares.use(middleware),
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), isolation()],
  base: './',
  server: { port: 5173 },
  preview: { port: 4173 },
  build: {
    chunkSizeWarningLimit: 2000,
    rollupOptions: { input: { main: resolve(__dirname, 'index.html'), auth: resolve(__dirname, 'auth.html') } },
  },
  worker: { format: 'es' },
});
