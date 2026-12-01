import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite is the tool that runs the dev server (`npm run dev`)
// and bundles the site for production (`npm run build`).
// After bundling, scripts/prerender.js writes one HTML file per page
// (with the page's content inside), sitemap.xml, robots.txt and llms.txt.
export default defineConfig({
  plugins: [react()],

  // Absolute paths, so assets resolve the same from any URL depth
  // (e.g. /work) now that the router uses real paths instead of '#'.
  base: '/',
});
