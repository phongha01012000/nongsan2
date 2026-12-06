// =============================================================================
// NÔNG SẢN TÚ ĐỨC — CENTRAL APP STATE, I18N ENGINE & LIFECYCLE
// =============================================================================

window.NSTD = window.NSTD || {};

(function (NSTD) {
  const CONSTANTS = {
    FREE_SHIP_THRESHOLD: 500000,
    STANDARD_SHIP_FEE: 30000
  };

  const state = {
    lang: NSTD.storage.loadLang(),
    cart: NSTD.storage.loadCart(),
    users: NSTD.storage.loadUsers(),
    currentUser: NSTD.storage.loadSession(),
    activePage: 'home',   // 'home' | 'product' | 'contact'
    activeNav: 'catalog', // 'catalog' | 'story' | 'dich-vu' | 'contact'
    authTab: 'login',
    lastConsultationText: '',
    lastOrderText: '',
    searchHandler: null,
    onRenderCallback: null,
    listenersBound: false
  };

  function t(key, ...args) {
    const { I18N } = window.NSTD_DATA;
    const dict = I18N[state.lang] || I18N.vi;
    const val = dict[key];
    if (typeof val === 'function') return val(...args);
    return val !== undefined ? val : key;
  }

  function formatVND(amount) {
    const locale = state.lang === 'en' ? 'en-US' : 'vi-VN';
    return new Intl.NumberFormat(locale).format(amount) + '₫';
  }

  function getLocalizedItem(item) {
    const loc = item[state.lang] || item.vi;
    return { ...item, ...loc };
  }

  function getItemById(id) {
    const found = (window.NSTD_DATA.CATALOG || []).find(x => x.id === id);
    return found ? getLocalizedItem(found) : null;
  }

  // Translate + HTML-escape (for plain-text keys rendered inside templates)
  function tx(key, ...args) {
    return NSTD.escapeHtml(t(key, ...args));
  }

  function syncUserFields() {
    if (!state.currentUser) return;
    const setIfEmpty = (id, val) => {
      const el = document.getElementById(id);
      if (el && !el.value) el.value = val || '';
    };
    setIfEmpty('order-name', state.currentUser.name);
    setIfEmpty('order-phone', state.currentUser.phone);
    setIfEmpty('consult-name', state.currentUser.name);
    setIfEmpty('consult-phone', state.currentUser.phone);
    setIfEmpty('contact-name', state.currentUser.name);
    setIfEmpty('contact-phone', state.currentUser.phone);
    setIfEmpty('contact-email', state.currentUser.email);
  }

  function setLanguage(lang) {
    const next = lang === 'en' ? 'en' : 'vi';
    state.lang = next;
    NSTD.storage.saveLang(next);
    document.documentElement.lang = next;

    NSTD.renderHeader?.();
    NSTD.renderFooter?.();
    NSTD.renderOverlaysContent?.();
    NSTD.renderCart?.(false);

    if (typeof state.onRenderCallback === 'function') {
      state.onRenderCallback(next);
    }
  }

  function bindGlobalListeners() {
    if (state.listenersBound) return;
    state.listenersBound = true;

    // Close user dropdown on outside click
    document.addEventListener('click', (e) => {
      const wrap = document.getElementById('user-menu-wrapper');
      const dd = document.getElementById('user-dropdown');
      if (dd && wrap && !wrap.contains(e.target)) {
        dd.classList.add('hidden');
        document.getElementById('user-menu-btn')?.setAttribute('aria-expanded', 'false');
      }
    });

    // Escape closes active modals & drawers
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        NSTD.closeAuthModal?.();
        NSTD.closeConsultModal?.();
        NSTD.closeOrderModal?.();
        NSTD.closeCart?.();
      }
    });

    // Sticky header subtle shadow on scroll
    window.addEventListener('scroll', () => {
      const header = document.getElementById('main-header');
      header?.classList.toggle('shadow-soft', window.scrollY > 12);
    }, { passive: true });
  }

  function init({ activePage = 'home', initialNav = null, onRender = null, onSearch = null } = {}) {
    state.activePage = activePage;
    if (initialNav) {
      state.activeNav = initialNav;
    } else if (activePage === 'contact') {
      state.activeNav = 'contact';
    } else {
      state.activeNav = 'catalog';
    }

    state.onRenderCallback = onRender;
    state.searchHandler = onSearch;
    document.documentElement.lang = state.lang;

    NSTD.renderHeader?.();
    NSTD.renderFooter?.();
    NSTD.mountOverlaysShell?.();
    NSTD.renderCart?.(false);
    bindGlobalListeners();

    if (typeof onRender === 'function') {
      onRender(state.lang);
    }
  }

  Object.assign(NSTD, {
    CONSTANTS,
    getState: () => state,
    t,
    formatVND,
    getLocalizedItem,
    getItemById,
    tx,
    syncUserFields,
    setLanguage,
    init
  });
})(window.NSTD);
