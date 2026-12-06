// =============================================================================
// NÔNG SẢN TÚ ĐỨC — SAFE LOCALSTORAGE PERSISTENCE LAYER (THEME, LANG, CART, AUTH, ORDERS)
// =============================================================================

window.NSTD = window.NSTD || {};

(function (NSTD) {
  const STORAGE_KEYS = {
    lang: 'nstd_lang_v1',
    theme: 'nstd_theme_v1',
    cart: 'nstd_cart_v1',
    users: 'nstd_users_v2',
    session: 'nstd_session_v1',
    orders: 'nstd_orders_v1'
  };

  // Lightweight deterministic hash so user passwords are never stored in cleartext
  function hashSecret(str) {
    let h = 2166136261;
    const s = String(str || '');
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return 'h_' + (h >>> 0).toString(16);
  }

  const DEFAULT_USERS = [
    {
      name: 'Nguyễn Minh Quân',
      phone: '0912345678',
      email: 'demo@nongsantuduc.vn',
      passwordHash: hashSecret('123456')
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

  function loadTheme() {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.theme);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch (e) {}
    return 'light';
  }

  function saveTheme(theme) {
    try {
      localStorage.setItem(STORAGE_KEYS.theme, theme === 'dark' ? 'dark' : 'light');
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
          variantId: typeof entry.variantId === 'string' && entry.variantId ? entry.variantId : null,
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

  function loadOrders() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.orders);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveOrder(order) {
    try {
      const list = loadOrders();
      list.unshift(order);
      localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(list.slice(0, 20)));
    } catch (e) {}
  }

  NSTD.storage = {
    STORAGE_KEYS,
    hashSecret,
    loadLang,
    saveLang,
    loadTheme,
    saveTheme,
    loadUsers,
    saveUsers,
    loadSession,
    saveSession,
    loadCart,
    saveCart,
    loadOrders,
    saveOrder
  };
})(window.NSTD);
