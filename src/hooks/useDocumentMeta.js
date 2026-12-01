import { useEffect } from 'react';

import { pageMeta } from '../data/seo.js';

/** Set the content of a <meta> or the href of a <link> in <head>, if present. */
function setHead(selector, attribute, value) {
  const element = document.head.querySelector(selector);
  if (element) element.setAttribute(attribute, value);
}

/**
 * useDocumentMeta — keeps the tab title, description and canonical URL
 * in step with the page being shown. The values come from src/data/seo.js.
 *
 * Each page also gets its own HTML file at build time (scripts/seo-plugin.js),
 * so this only matters as the visitor moves around inside the app.
 */
export default function useDocumentMeta(pathname) {
  useEffect(() => {
    const meta = pageMeta(pathname);
    document.title = meta.title;
    setHead('meta[name="description"]', 'content', meta.description);
    setHead('link[rel="canonical"]', 'href', meta.url);
    setHead('meta[property="og:url"]', 'content', meta.url);
    setHead('meta[property="og:title"]', 'content', meta.title);
    setHead('meta[property="og:description"]', 'content', meta.description);
    setHead('meta[name="twitter:title"]', 'content', meta.title);
    setHead('meta[name="twitter:description"]', 'content', meta.description);
  }, [pathname]);
}
