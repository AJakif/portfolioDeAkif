import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

import seoPlugin from './scripts/seo-plugin.js';

// Vite is the tool that runs the dev server (`npm run dev`)
// and bundles the site for production (`npm run build`).
export default defineConfig({
  // seoPlugin writes one HTML file per page, sitemap.xml, robots.txt
  // and llms.txt after each build (see scripts/seo-plugin.js).
  plugins: [react(), seoPlugin()],

  // Absolute paths, so assets resolve the same from any URL depth
  // (e.g. /work) now that the router uses real paths instead of '#'.
  base: '/',
});
