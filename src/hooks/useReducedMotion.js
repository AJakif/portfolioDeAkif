import { useSyncExternalStore } from 'react';

const QUERY = '(prefers-reduced-motion: reduce)';

function subscribe(onChange) {
  // Update live if the visitor changes the setting while the site is open.
  const media = window.matchMedia(QUERY);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
}

const getSnapshot = () => window.matchMedia(QUERY).matches;

// While the pages are prerendered at build time there is no visitor yet,
// so assume full motion. The browser corrects it right after loading.
const getServerSnapshot = () => false;

/**
 * useReducedMotion — tells you if the visitor asked their device to
 * reduce animations (an accessibility setting).
 *
 * Returns true when animations should be turned off.
 * Every animated component in this project checks this hook.
 *
 * Usage:
 *   const reducedMotion = useReducedMotion();
 *   if (reducedMotion) { ...show a still version... }
 */
export default function useReducedMotion() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
