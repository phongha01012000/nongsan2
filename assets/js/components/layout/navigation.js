// =============================================================================
// LAYOUT — MAIN NAVIGATION (desktop + mobile links, active state, click routing)
// =============================================================================

(function (NSTD) {
  // Single source of truth for navigation links.
  // intercept: on the home page, scroll/filter in place instead of reloading.
  const NAV_ITEMS = [
    { key: 'catalog', href: 'index.html', labelKey: 'navProducts', intercept: true },
    { key: 'story', href: 'index.html?section=story', labelKey: 'navStory', intercept: true },
    { key: 'dich-vu', href: 'index.html?tab=dich-vu', labelKey: 'navServices', intercept: true },
    { key: 'contact', href: 'contact.html', labelKey: 'navContact', intercept: false }
  ];

  function weight(navKey) {
    return NSTD.getState().activeNav === navKey ? 'font-bold' : 'font-normal';
  }

  function linkHtml(item, className, closeMobile) {
    const active = NSTD.getState().activeNav === item.key;
    const onclick = item.intercept
      ? ` onclick="return NSTD.handleNavClick(event, '${item.key}'${closeMobile ? ', true' : ''})"`
      : '';
    return `<a href="${item.href}" data-nav-key="${item.key}" aria-current="${active ? 'page' : 'false'}"${onclick} class="${className}">${NSTD.t(item.labelKey)}</a>`;
  }

  NSTD.ui.desktopNav = function () {
    const cls = (key) => `whitespace-nowrap text-forest-deep hover:text-forest-primary no-underline transition-colors py-1 ${weight(key)}`;
    return `
      <nav class="hidden lg:flex items-center gap-5 text-sm shrink-0" aria-label="${NSTD.tx('ariaMainNav')}">
        ${NAV_ITEMS.map(item => linkHtml(item, cls(item.key), false)).join('')}
      </nav>
    `;
  };

  NSTD.ui.mobileNav = function () {
    const cls = (key) => `px-3 py-2.5 rounded-xl bg-white border border-forest-primary/10 hover:border-leaf-fresh text-forest-deep no-underline transition-colors ${weight(key)}`;
    return `
      <nav class="grid grid-cols-2 gap-2 text-sm text-forest-deep" aria-label="${NSTD.tx('ariaMainNav')}">
        ${NAV_ITEMS.map(item => linkHtml(item, cls(item.key), true)).join('')}
      </nav>
    `;
  };

  function updateNavActiveClasses() {
    const activeNav = NSTD.getState().activeNav;
    document.querySelectorAll('[data-nav-key]').forEach(link => {
      const isActive = link.dataset.navKey === activeNav;
      link.classList.toggle('font-bold', isActive);
      link.classList.toggle('font-normal', !isActive);
      link.setAttribute('aria-current', isActive ? 'page' : 'false');
    });
  }

  function setActiveNav(navKey) {
    NSTD.getState().activeNav = navKey;
    updateNavActiveClasses();
  }

  function handleNavClick(e, target, closeMobile = false) {
    if (closeMobile) NSTD.toggleMobileMenu(false);
    if (NSTD.getState().activePage !== 'home') return true;

    e.preventDefault();
    setActiveNav(target);
    if (target === 'catalog' && typeof window.navigateHomeTab === 'function') {
      window.navigateHomeTab('all', 'all', true);
    } else if (target === 'dich-vu' && typeof window.navigateHomeTab === 'function') {
      window.navigateHomeTab('dich-vu', 'all', true);
    } else if (target === 'story') {
      document.getElementById('cau-chuyen')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    return false;
  }

  Object.assign(NSTD, { setActiveNav, handleNavClick });
})(window.NSTD);
