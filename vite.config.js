import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { pages } from './src/constants/seo.js';

// Makes "npm run preview" answer like a real host: each address gets its own HTML file from the build, and an address
// without a page gets 404.html. Vite alone would answer all of them with the home page.
const previewLikeHost = {
  name: 'preview-like-host',
  configurePreviewServer({ middlewares }) {
    middlewares.use((request, response, next) => {
      const { pathname } = new URL(request.url, 'http://localhost');
      const path = pathname.replace(/(.)\/$/, '$1');
      if (path in pages) request.url = path === '/' ? '/' : `${path}/`;
      else if (!path.includes('.')) request.url = '/404.html';
      next();
    });
  },
};

export default defineConfig({
  plugins: [react(), tailwindcss(), previewLikeHost],
});
