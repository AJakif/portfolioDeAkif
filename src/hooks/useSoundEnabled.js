import { useSyncExternalStore } from 'react';

/*
 * Whether the page-change sound is on. The visitor's choice is saved in
 * the browser (localStorage), so it is remembered on their next visit.
 *
 * On for first-time visitors; they can turn it off with the speaker
 * button in the bottom-right corner. Set this to false to keep the site
 * silent until a visitor turns sound on.
 */
const SOUND_ON_BY_DEFAULT = true;
const STORAGE_KEY = 'akif-portfolio:sound';

function readSaved() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === null ? SOUND_ON_BY_DEFAULT : saved === 'on';
  } catch {
    return SOUND_ON_BY_DEFAULT; // storage blocked (e.g. some private windows)
  }
}

let enabled = readSaved();
const listeners = new Set();

/** For code outside React components, e.g. usePageWipe's effect. */
export function isSoundEnabled() {
  return enabled;
}

export function setSoundEnabled(on) {
  enabled = on;
  try {
    localStorage.setItem(STORAGE_KEY, on ? 'on' : 'off');
  } catch {
    // Not saved; it still works until the page is closed.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/**
 * useSoundEnabled — read and change the sound setting from a component.
 *
 * Usage:
 *   const [soundOn, setSoundOn] = useSoundEnabled();
 */
export default function useSoundEnabled() {
  // The third argument is the value used while pages are prerendered at
  // build time, where there is no saved choice yet.
  const on = useSyncExternalStore(subscribe, isSoundEnabled, () => SOUND_ON_BY_DEFAULT);
  return [on, setSoundEnabled];
}
