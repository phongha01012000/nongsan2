// =============================================================================
// NÔNG SẢN TÚ ĐỨC — SAFE LOCALSTORAGE PERSISTENCE LAYER
// =============================================================================

window.NSTD = window.NSTD || {};

(function (NSTD) {
  const STORAGE_KEYS = {
    lang: 'nstd_lang_v1',
    cart: 'nstd_cart_v1',
    users: 'nstd_users_v1',
    session: 'nstd_session_v1'
  };

  const DEFAULT_USERS = [
    {
      name: 'Nguyễn Minh Quân',
      phone: '0912345678',
      email: 'demo@nongsantuduc.vn',
      password: '123456'
    }
  ];

  function loadLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.lang);
      return saved === 'en' ? 'en' : 'vi';
    } catch (e) {
      return 'vi';
    }
  }

  function saveLang(lang) {
    try {
      localStorage.setItem(STORAGE_KEYS.lang, lang === 'en' ? 'en' : 'vi');
    } catch (e) {}
  }

  function loadUsers() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.users);
      if (!raw) {
        localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(DEFAULT_USERS));
        return [...DEFAULT_USERS];
      }
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) && parsed.length ? parsed : [...DEFAULT_USERS];
    } catch (e) {
      return [...DEFAULT_USERS];
    }
  }

  function saveUsers(users) {
    try {
      localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users));
    } catch (e) {}
  }

  function loadSession() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.session);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' && parsed.name ? parsed : null;
    } catch (e) {
      return null;
    }
  }

  function saveSession(user) {
    try {
      if (user) {
        localStorage.setItem(STORAGE_KEYS.session, JSON.stringify(user));
      } else {
        localStorage.removeItem(STORAGE_KEYS.session);
      }
    } catch (e) {}
  }

  function loadCart() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.cart);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed
        .filter(entry => entry && typeof entry.id === 'string' && Number.isFinite(Number(entry.qty)))
        .map(entry => ({
          id: entry.id,
          qty: Math.max(1, Math.min(99, Math.floor(Number(entry.qty))))
        }));
    } catch (e) {
      return [];
    }
  }

  function saveCart(cart) {
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch (e) {}
  }

  NSTD.storage = {
    STORAGE_KEYS,
    loadLang,
    saveLang,
    loadUsers,
    saveUsers,
    loadSession,
    saveSession,
    loadCart,
    saveCart
  };
})(window.NSTD);
