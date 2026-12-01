/**
 * entry-server.jsx — renders a page to plain HTML at build time.
 *
 * scripts/prerender.js calls render('/work') and so on, and puts the result
 * inside <div id="root"> of that page's HTML file. Search engines and AI
 * crawlers then read the page's text without having to run JavaScript.
 * In the browser, src/main.jsx takes over that HTML ("hydrates" it).
 */
import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';

import App from './App.jsx';

export function render(url) {
  return renderToString(
    <React.StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </React.StrictMode>
  );
}
