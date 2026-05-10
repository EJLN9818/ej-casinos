/* =========================================
   BRAND PACKAGE
   =========================================
*/

/* ---------- 1. Console Brand ---------- */
(function ejConsoleBrand() {
  'use strict';

  const C_GOLD = '#D4AF37';
  const C_PURPLE = '#7C3AED';
  const C_MUTED = '#9CA3AF';
  const C_RED = '#DC2626';

  const box = `color: ${C_GOLD}; font-family: monospace; line-height: 1.6; font-size: 12px;`;
  const title = `color: ${C_GOLD}; font-family: 'Cinzel', monospace; font-weight: bold; font-size: 13px; line-height: 1.6;`;
  const info = `color: ${C_MUTED}; font-family: monospace; font-size: 11px; line-height: 1.6;`;
  const link = `color: ${C_PURPLE}; font-family: monospace; font-weight: bold; font-size: 11px; line-height: 1.6;`;
  const warn = `color: ${C_RED}; font-family: monospace; font-weight: bold; font-size: 11px; line-height: 1.6;`;

  console.log('%c╔══════════════════════════════════════════════════════════════╗', box);
  console.log('%c║                                                              ║', box);
  console.log('%c        EJ  CASINOS  ·  Virtual Slot Machine Engine             ', title);
  console.log('%c║                                                              ║', box);
  console.log('%c╠══════════════════════════════════════════════════════════════╣', box);
  console.log('%c  © 2026 Academic Assessment · Built with Vanilla JS            ', info);
  console.log('%c  HTML5 · CSS3 · ES6+ · No frameworks · No build tools          ', info); console.log('%c  Author: Emmanuel J Lopez N.                                   ', info);
  console.log('%c╚══════════════════════════════════════════════════════════════╝', box);
  console.log('%c  Responsible Gaming: https://www.gamblinghelponline.org.au/    ', link);
  console.log('%c  This is a static academic demo. No real money involved.       ', warn);
})();
/* ---------- 2. DOM Dev Stamp ---------- */
(function ejDevStamp() {
  'use strict';
  if (!document.body) {
    window.addEventListener('DOMContentLoaded', ejDevStamp);
    return;
  }
  const stamp = document.createElement('pre');
  stamp.id = 'ej-dev-stamp';
  stamp.setAttribute('aria-hidden', 'true');
  stamp.style.display = 'none';
  stamp.textContent = `
╔════════════════════════════════════════════════════════════════╗
║  🎰  EJ  CASINOS  —  Virtual Slot Machine Engine  🎰          ║
╠════════════════════════════════════════════════════════════════╣
║  © 2026 Academic Assessment · Built with Vanilla JS            ║
║  HTML5 · CSS3 · ES6+ · No frameworks · No build tools          ║
╠════════════════════════════════════════════════════════════════╣
║  Author: Emmanuel J Lopez N.                                   ║
║  Repo:   github.com/ejln9818/ej-casinos                        ║
╚════════════════════════════════════════════════════════════════╝
🔒 Responsible Gaming: https://www.gamblinghelponline.org.au/ 
⚠️  This is a static academic demo. No real money involved.
  `;
  document.body.prepend(stamp);
})();