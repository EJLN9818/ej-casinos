/* =========================================
   CORE MODULE (Shared)
   =========================================
   Loaded by every page.
   Responsibilities:
   - HTML fragment injection
   - Navigation & hamburger menu
   - localStorage wrappers
   - Auth state & credits system
   - Page router
*/

/* =========================================
   1. HTML FRAGMENTS
   ========================================= */
const Fragments = {
  header: `
    <header class="site-header">
      <div class="container nav-bar">
        <a href="index.html" class="logo-link" aria-label="EJ Casinos Home">
          <img src="assets/logo.png" alt="EJ Casinos Logo" class="site-logo" onerror="this.style.display='none'">
          <span>EJ Casinos</span>
        </a>
        <button class="menu-toggle" id="menu-toggle" aria-label="Toggle navigation menu" aria-expanded="false" aria-controls="main-nav">
          <span></span><span></span><span></span>
        </button>
        <nav id="main-nav" aria-label="Main navigation">
          <a href="index.html" data-nav>Home</a>
          <a href="slot.html" data-nav>Play Slots</a>
          <a href="profile.html" data-nav>Profile</a>
        </nav>
      </div>
    </header>`,

  credits: `
    <div class="credits-bar" role="status" aria-live="polite">
      <span>Credits: <strong id="display-credits">0</strong></span>
      <a href="profile.html" class="btn-small">Add More</a>
    </div>`,

  contact: `
    <section class="contact-section" aria-labelledby="contact-heading">
      <h3 id="contact-heading">Need Help?</h3>
      <p>Email: support@ejcasinos.com | Live Chat: 24/7</p>
      <p>Responsible gaming: <a href="https://www.gamblinghelponline.org.au/" target="_blank" rel="noopener noreferrer" style="color:var(--accent);">Gambling Help Online (Australia)</a></p>
    </section>`,

  footer: `
    <footer class="site-footer">
      <p>&copy; 2026 EJ Casinos. Play responsibly. Static demo for academic assessment.</p>
    </footer>`
};

/* =========================================
   2. FRAGMENT INJECTOR
   ========================================= */
function loadFragment(id, fragmentKey) {
  const el = document.getElementById(id);
  if (!el || !Fragments[fragmentKey]) return;
  el.innerHTML = Fragments[fragmentKey];

  if (fragmentKey === 'header') {
    activateNavLink();
    initHamburgerMenu();
  }
  if (fragmentKey === 'credits') updateCreditsUI();
}

function activateNavLink() {
  const current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav a[data-nav]').forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === current);
  });
}

function initHamburgerMenu() {
  const toggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('main-nav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', isOpen.toString());
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

/* =========================================
   3. LOCALSTORAGE STATE
   ========================================= */
const LS_KEYS = {
  CREDITS: 'ej_casino_credits',
  SESSION: 'ej_casino_session',
  USERS: 'ej_casino_users'
};

const DEFAULT_CREDITS = 50;

function safeGet(key, fallback = null) {
  try { const raw = localStorage.getItem(key); return raw !== null ? raw : fallback; } catch { return fallback; }
}

function safeSet(key, value) {
  try { localStorage.setItem(key, value); return true; } catch { return false; }
}

function safeParse(key, fallback = null) {
  try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; } catch { return fallback; }
}

function safeStringify(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; }
}

/* Credits */
function getCredits() {
  const val = parseInt(safeGet(LS_KEYS.CREDITS), 10);
  return Number.isFinite(val) && val >= 0 ? val : DEFAULT_CREDITS;
}

function setCredits(val) {
  safeSet(LS_KEYS.CREDITS, Math.max(0, Math.floor(val)).toString());
  updateCreditsUI();
}

function updateCreditsUI() {
  const el = document.getElementById('display-credits');
  if (el) el.textContent = getCredits().toLocaleString();
}

/* Auth */
function getSession() { return safeParse(LS_KEYS.SESSION, null); }
function setSession(obj) { safeStringify(LS_KEYS.SESSION, obj); }

function clearSession() {
  try { localStorage.removeItem(LS_KEYS.CREDITS); } catch { }
  try { localStorage.removeItem(LS_KEYS.SESSION); } catch { }
}

function isLoggedIn() {
  const s = getSession();
  return !!(s && s.email && s.username);
}

function getUserByEmail(email) {
  const users = safeParse(LS_KEYS.USERS, {});
  return users[email] || null;
}

function saveUser(user) {
  const users = safeParse(LS_KEYS.USERS, {});
  users[user.email] = user;
  safeStringify(LS_KEYS.USERS, users);
}

/* =========================================
   4. PAGE ROUTER
   =========================================
*/
document.addEventListener('DOMContentLoaded', () => {
  loadFragment('header-placeholder', 'header');
  loadFragment('credits-placeholder', 'credits');
  loadFragment('contact-placeholder', 'contact');
  loadFragment('footer-placeholder', 'footer');

  const page = window.location.pathname.split('/').pop();

  if ((page === 'index.html' || page === '' || page === 'index') && typeof initHome === 'function') {
    initHome();
  } else if ((page === 'profile.html' || page === 'profile') && typeof initProfile === 'function') {
    initProfile();
  } else if ((page === 'slot.html' || page === 'slot') && typeof initSlotMachine === 'function') {
    initSlotMachine();
  }
});