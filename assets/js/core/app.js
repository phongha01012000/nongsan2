// =============================================================================
// NÔNG SẢN TÚ ĐỨC — CENTRAL APP STATE, THEME, I18N ENGINE & LIFECYCLE
// =============================================================================

window.NSTD = window.NSTD || {};

(function (NSTD) {
  const CONSTANTS = {
    FREE_SHIP_THRESHOLD: 500000,
    STANDARD_SHIP_FEE: 30000
  };

  const state = {
    lang: NSTD.storage.loadLang(),
    theme: NSTD.storage.loadTheme(),
    cart: NSTD.storage.loadCart(),
    users: NSTD.storage.loadUsers(),
    currentUser: NSTD.storage.loadSession(),
    activePage: 'home',   // 'home' | 'catalog' | 'product' | 'services' | 'about' | 'contact' | 'checkout'
    activeNav: 'home',    // 'home' | 'catalog' | 'services' | 'about' | 'contact'
    authTab: 'login',
    lastConsultationText: '',
    lastOrderText: '',
    searchHandler: null,
    onRenderCallback: null,
    listenersBound: false
  };

  function applyThemeClass(theme) {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }

  // Apply saved theme immediately before paint
  applyThemeClass(state.theme);

  function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    NSTD.storage.saveTheme(state.theme);
    applyThemeClass(state.theme);
    NSTD.renderHeader?.();
  }

  function t(key, ...args) {
    const { I18N } = window.NSTD_DATA;
    const dict = I18N[state.lang] || I18N.vi;
    const val = dict[key] !== undefined ? dict[key] : I18N.vi[key];
    if (typeof val === 'function') return val(...args);
    return val !== undefined ? val : key;
  }

  function formatVND(amount) {
    const isEn = state.lang === 'en';
    const formatted = new Intl.NumberFormat(isEn ? 'en-US' : 'vi-VN').format(amount);
    return isEn ? `${formatted}₫` : `${formatted}đ`;
  }

  function getLocalizedItem(item) {
    const loc = item[state.lang] || item.vi;
    const variants = Array.isArray(item.variants)
      ? item.variants.map(v => {
          const vLoc = v[state.lang] || v.vi || {};
          return {
            id: v.id,
            price: v.price,
            default: Boolean(v.default),
            label: vLoc.label || loc.unit || ''
          };
        })
      : [];
    return { ...item, ...loc, variants };
  }

  function getDefaultVariant(item) {
    if (!item) return null;
    const variants = Array.isArray(item.variants) ? item.variants : [];
    if (variants.length) {
      return variants.find(v => v.default) || variants[0];
    }
    return { id: 'default', price: item.price, label: item.unit, default: true };
  }

  function resolveItemVariant(item, variantId = null) {
    if (!item) return null;
    const variants = Array.isArray(item.variants) ? item.variants : [];
    if (variants.length) {
      const matched = variantId ? variants.find(v => v.id === variantId) : null;
      return matched || variants.find(v => v.default) || variants[0];
    }
    return { id: 'default', price: item.price, label: item.unit, default: true };
  }

  function getItemById(id) {
    const found = (window.NSTD_DATA.CATALOG || []).find(x => x.id === id || x.slug === id);
    return found ? getLocalizedItem(found) : null;
  }

  function tx(key, ...args) {
    return NSTD.escapeHtml(t(key, ...args));
  }

  function syncUserFields() {
    if (!state.currentUser) return;
    const setIfEmpty = (id, val) => {
      const el = document.getElementById(id);
      if (el && !el.value) el.value = val || '';
    };
    ['order-name', 'co-name', 'consult-name', 'contact-name'].forEach(id => setIfEmpty(id, state.currentUser.name));
    ['order-phone', 'co-phone', 'consult-phone', 'contact-phone'].forEach(id => setIfEmpty(id, state.currentUser.phone));
    ['co-email', 'contact-email'].forEach(id => setIfEmpty(id, state.currentUser.email));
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
    NSTD.observeReveals?.();
  }

  function bindGlobalListeners() {
    if (state.listenersBound) return;
    state.listenersBound = true;

    // Close user dropdown & search autocomplete on outside click
    document.addEventListener('click', (e) => {
      const wrap = document.getElementById('user-menu-wrapper');
      const dd = document.getElementById('user-dropdown');
      if (dd && wrap && !wrap.contains(e.target)) {
        dd.classList.add('hidden');
        document.getElementById('user-menu-btn')?.setAttribute('aria-expanded', 'false');
      }
      const dSearch = document.getElementById('desktop-search-wrap');
      const mSearch = document.getElementById('mobile-search-wrap');
      if ((!dSearch || !dSearch.contains(e.target)) && (!mSearch || !mSearch.contains(e.target))) {
        NSTD.closeSearchDropdown?.();
      }
    });

    // Escape closes active modals & drawers and restores focus to trigger
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        NSTD.closeSearchDropdown?.();
        NSTD.closeAuthModal?.();
        NSTD.closeConsultModal?.();
        NSTD.closeOrderModal?.();
        NSTD.closeCart?.();
        NSTD.toggleMobileMenu?.(false);
      }
    });

    // Sticky glass header elevation + Back-to-Top button visibility
    const onScroll = () => {
      const scrolled = window.scrollY > 12;
      document.getElementById('main-header')?.classList.toggle('is-scrolled', scrolled);
      const btt = document.getElementById('back-to-top-btn');
      if (btt) {
        const showBtt = window.scrollY > 420;
        btt.classList.toggle('opacity-0', !showBtt);
        btt.classList.toggle('pointer-events-none', !showBtt);
        btt.classList.toggle('translate-y-3', !showBtt);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function defaultNavForPage(page) {
    const map = {
      home: 'home',
      catalog: 'catalog',
      product: 'catalog',
      services: 'services',
      about: 'about',
      contact: 'contact',
      checkout: 'catalog'
    };
    return map[page] || 'home';
  }

  function init({ activePage = 'home', initialNav = null, onRender = null, onSearch = null } = {}) {
    state.activePage = activePage;
    state.activeNav = initialNav || defaultNavForPage(activePage);
    state.onRenderCallback = onRender;
    state.searchHandler = onSearch;
    document.documentElement.lang = state.lang;
    applyThemeClass(state.theme);

    NSTD.renderHeader?.();
    NSTD.renderFooter?.();
    NSTD.mountOverlaysShell?.();
    NSTD.renderCart?.(false);
    NSTD.updateBaseSchema?.();
    bindGlobalListeners();

    if (typeof onRender === 'function') {
      onRender(state.lang);
    }

    NSTD.observeReveals?.();
  }

  Object.assign(NSTD, {
    CONSTANTS,
    getState: () => state,
    toggleTheme,
    t,
    formatVND,
    getLocalizedItem,
    getDefaultVariant,
    resolveItemVariant,
    getItemById,
    tx,
    syncUserFields,
    setLanguage,
    init
  });
})(window.NSTD);
