/* ═══════════════════════════════════════════════════════════════
   SwaraSadhana — App Router & Controller
   ═══════════════════════════════════════════════════════════════ */

(function() {
  'use strict';

  // ── Page Definitions ────────────────────────────────────────
  const PAGES = {
    login:         { file: 'pages/login.html',         auth: false,  nav: false },
    onboarding:    { file: 'pages/onboarding.html',    auth: false,  nav: false },
    dashboard:     { file: 'pages/dashboard.html',     auth: true,   nav: true  },
    modules:       { file: 'pages/modules.html',       auth: true,   nav: true  },
    lesson:        { file: 'pages/lesson.html',        auth: true,   nav: true  },
    practice:      { file: 'pages/practice.html',      auth: true,   nav: true  },
    'pitch-trainer': { file: 'pages/pitch-trainer.html', auth: true, nav: true  },
    'tala-trainer':  { file: 'pages/tala-trainer.html',  auth: true, nav: true  },
    achievements:  { file: 'pages/achievements.html',  auth: true,   nav: true  },
    profile:       { file: 'pages/profile.html',       auth: true,   nav: true  },
    theory:        { file: 'pages/theory.html',        auth: true,   nav: true  },
  };

  // ── State ───────────────────────────────────────────────────
  let currentPage = null;
  let pageCache = {};
  let pageParams = {};

  // ── Router ──────────────────────────────────────────────────
  async function navigate(pageName, params = {}) {
    const pageDef = PAGES[pageName];
    if (!pageDef) { console.warn('Unknown page:', pageName); return; }

    // Auth guard
    if (pageDef.auth && !SS.isLoggedIn()) {
      navigate('login');
      return;
    }

    // Stop any active audio when leaving pages
    if (currentPage === 'pitch-trainer') { try { AudioEngine.stopMic(); AudioEngine.stopDrone(); } catch{} }
    if (currentPage === 'tala-trainer')  { try { TalaEngine.stop(); } catch{} }

    currentPage = pageName;
    pageParams = params;

    // Load page HTML
    let html = pageCache[pageName];
    if (!html) {
      try {
        const res = await fetch(`${pageDef.file}?_t=${Date.now()}`);
        html = await res.text();
        pageCache[pageName] = html;
      } catch (e) {
        console.error('Failed to load page:', pageDef.file, e);
        return;
      }
    }

    // Inject into container
    const container = document.getElementById('page-container');
    container.innerHTML = html;

    // Find and execute script tags manually since innerHTML does not execute them
    const scripts = container.querySelectorAll('script');
    scripts.forEach(oldScript => {
      const newScript = document.createElement('script');
      Array.from(oldScript.attributes).forEach(attr => newScript.setAttribute(attr.name, attr.value));
      newScript.textContent = oldScript.textContent;
      document.body.appendChild(newScript);
      newScript.parentNode.removeChild(newScript);
    });

    // Show/hide nav and header
    const nav = document.getElementById('app-nav');
    const header = document.getElementById('app-header');
    nav.classList.toggle('hidden', !pageDef.nav);
    header.classList.toggle('hidden', !pageDef.nav);

    // Update nav active state
    if (pageDef.nav) {
      document.querySelectorAll('.nav-item').forEach(item => {
        const isActive = item.dataset.page === pageName ||
          (pageName === 'lesson' && item.dataset.page === 'modules') ||
          (pageName === 'pitch-trainer' && item.dataset.page === 'practice') ||
          (pageName === 'tala-trainer' && item.dataset.page === 'practice') ||
          (pageName === 'theory' && item.dataset.page === 'modules');
        item.classList.toggle('active', isActive);
        item.querySelector('.nav-indicator').style.display = isActive ? 'block' : 'none';
      });
      updateHeader();
    }

    // Initialize page
    UI.initRipples();
    const initFn = window[`init_${pageName.replace('-', '_')}`];
    if (typeof initFn === 'function') initFn(params);

    // Scroll to top
    window.scrollTo(0, 0);
  }

  // ── Header Update ─────────────────────────────────────────
  function updateHeader() {
    const user = SS.getUser();
    if (!user) return;

    const streakEl = document.getElementById('header-streak-count');
    if (streakEl) streakEl.textContent = user.streak || 0;

    UI.updateXPBar(user.xp || 0, user.appLevel || 1);
  }

  // ── Nav Listeners ─────────────────────────────────────────
  function initNav() {
    document.querySelectorAll('.nav-item[data-page]').forEach(item => {
      item.addEventListener('click', () => navigate(item.dataset.page));
    });
  }

  // ── Theme Toggle ─────────────────────────────────────────
  function initTheme() {
    const btn = document.getElementById('theme-toggle');
    const saved = localStorage.getItem('ss_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', saved);
    if (btn) {
      btn.textContent = saved === 'dark' ? '🌙' : '☀️';
      btn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('ss_theme', next);
        btn.textContent = next === 'dark' ? '🌙' : '☀️';
      });
    }
  }

  // ── Achievement Checker ───────────────────────────────────
  function checkAndShowAchievements() {
    const newOnes = SS.checkAchievements();
    if (newOnes.length > 0) {
      newOnes.forEach((ach, i) => {
        setTimeout(() => {
          UI.showAchievement(ach);
          const result = SS.addXP(ach.xp);
          if (result.levelUp) setTimeout(() => UI.showLevelUp(result.newLevel), 4500);
        }, i * 4800);
      });
    }
  }

  // ── Global Helpers (for pages) ────────────────────────────
  window.App = {
    navigate,
    updateHeader,
    checkAndShowAchievements,
    getParams: () => pageParams,
    getCurrentPage: () => currentPage,
  };

  // ── Boot ──────────────────────────────────────────────────
  function boot() {
    initNav();
    initTheme();

    // Decide first page
    if (SS.isLoggedIn()) {
      navigate('dashboard');
    } else {
      navigate('login');
    }
  }

  document.addEventListener('DOMContentLoaded', boot);
})();
