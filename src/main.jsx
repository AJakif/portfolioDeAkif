/**
 * main.jsx — the entry point. This is the first file that runs.
 *
 * It does three things:
 *   1. Loads the global styles (design tokens first, then base styles).
 *   2. Wraps the app in a router so we can have several pages.
 *   3. Renders <App /> into the #root div from index.html.
 */
import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

import './styles/tokens.css'; // colors, fonts, spacing (must come first)
import './styles/global.css'; // base styles shared by every page
import './styles/glitch.css'; // shared text animation for the name and lettering

import App from './App.jsx';

const app = (
  <React.StrictMode>
    {/*
      BrowserRouter gives clean URLs (mysite.com/work) instead of a "#".
      GitHub Pages has no server-side rewrites, so a direct visit to
      /work would 404 without help — public/404.html redirects it back
      to index.html, and the script below restores the real path.
    */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

const container = document.getElementById('root');

// In the built site, each page's HTML already holds that page, rendered at
// build time (scripts/prerender.js), and data-path says which page it is.
// If it matches the URL, React takes over that HTML instead of redrawing it.
// Otherwise (the dev server, or an unknown URL sent here by 404.html),
// React draws the page from scratch.
if (container.dataset.path === window.location.pathname.replace(/(.)\/+$/, '$1')) {
  hydrateRoot(container, app);
} else {
  container.textContent = '';
  createRoot(container).render(app);
}
