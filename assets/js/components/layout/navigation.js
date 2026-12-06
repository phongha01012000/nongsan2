// =============================================================================
// LAYOUT — MAIN NAVIGATION (5 Clean Pages, Bold + Glass Active Pill, Zero Underline)
// =============================================================================

(function (NSTD) {
  const NAV_ITEMS = [
    { key: 'home', href: 'index.html', labelKey: 'navHome' },
    { key: 'catalog', href: 'products.html', labelKey: 'navProducts' },
    { key: 'services', href: 'services.html', labelKey: 'navServices' },
    { key: 'about', href: 'about.html', labelKey: 'navAbout' },
    { key: 'contact', href: 'contact.html', labelKey: 'navContact' }
  ];

  function linkHtml(item, isMobile) {
    const active = NSTD.getState().activeNav === item.key;
    const baseCls = isMobile
      ? `nav-link-clean touch-target flex items-center px-3.5 py-2.5 rounded-xl text-sm transition-all ${active ? 'glass-nav-active text-forest-deep' : 'glass-card-subtle font-normal text-forest-deep hover:text-forest-primary'}`
      : `nav-link-clean touch-target inline-flex items-center px-2.5 2xl:px-3.5 py-2 rounded-full text-sm whitespace-nowrap transition-all ${active ? 'glass-nav-active text-forest-deep' : 'font-normal text-forest-deep hover:bg-forest-primary/10 hover:text-forest-primary'}`;

    const closeAttr = isMobile ? ' onclick="NSTD.toggleMobileMenu(false)"' : '';
    return `<a href="${item.href}" data-nav-key="${item.key}" aria-current="${active ? 'page' : 'false'}"${closeAttr} class="${baseCls}">${NSTD.tx(item.labelKey)}</a>`;
  }

  NSTD.ui.desktopNav = function () {
    return `
      <nav class="hidden lg:flex items-center gap-1 shrink-0" aria-label="${NSTD.tx('ariaMainNav')}">
        ${NAV_ITEMS.map(item => linkHtml(item, false)).join('')}
      </nav>
    `;
  };

  NSTD.ui.mobileNav = function () {
    return `
      <nav class="grid grid-cols-2 gap-2" aria-label="${NSTD.tx('ariaMainNav')}">
        ${NAV_ITEMS.map(item => linkHtml(item, true)).join('')}
      </nav>
    `;
  };

  function setActiveNav(navKey) {
    NSTD.getState().activeNav = navKey;
    document.querySelectorAll('[data-nav-key]').forEach(link => {
      const isActive = link.dataset.navKey === navKey;
      link.classList.toggle('glass-nav-active', isActive);
      link.classList.toggle('font-bold', isActive);
      link.classList.toggle('font-normal', !isActive);
      link.setAttribute('aria-current', isActive ? 'page' : 'false');
    });
  }

  NSTD.setActiveNav = setActiveNav;
})(window.NSTD);
