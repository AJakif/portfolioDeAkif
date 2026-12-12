/**
 * navigation.js — the menu entries.
 *
 * To add a menu item, add an object here AND a matching <Route> in src/App.jsx.
 *   label : text shown in the menu
 *   to    : the URL path it opens
 *   end   : true = only highlight on an exact match (needed for "/")
 *   section : (optional) highlight on every page under this path instead of `to`
 */

/** Main menu (the floating pill at the top, or bottom on phones). */
export const mainNav = [
  { label: 'Home', to: '/', end: true },
  { label: 'Work', to: '/work' },
  // Links straight to a real page (not the /background redirect), but stays
  // highlighted on all three Background tabs.
  { label: 'Experience', to: '/background/experience', section: '/background' },
  { label: 'Blog', to: '/blog' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

/** The three tabs inside the Background page. */
export const backgroundNav = [
  { label: 'Work history', to: '/background/experience' },
  { label: 'Skills', to: '/background/skills' },
  { label: 'Education', to: '/background/education' },
];
