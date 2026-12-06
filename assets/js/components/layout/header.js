// =============================================================================
// LAYOUT — HEADER (composes top bar + brand + nav + search + lang + user + cart)
// =============================================================================

(function (NSTD) {
  function ensureHeaderMounts() {
    let topBar = document.getElementById('top-announcement-bar');
    let mainHeader = document.getElementById('main-header');
    if (topBar && mainHeader) return { topBar, mainHeader };

    const legacyMount = document.getElementById('shared-header-mount');
    if (!legacyMount || !legacyMount.parentNode) return { topBar: null, mainHeader: null };

    topBar = document.createElement('div');
    topBar.id = 'top-announcement-bar';
    topBar.className = 'bg-forest-deep text-leaf-mist text-xs sm:text-sm py-2 px-4';

    mainHeader = document.createElement('header');
    mainHeader.id = 'main-header';
    mainHeader.className = 'sticky top-0 z-40 bg-cream/95 backdrop-blur-md border-b border-forest-primary/10 transition-shadow';

    legacyMount.parentNode.insertBefore(topBar, legacyMount);
    legacyMount.parentNode.insertBefore(mainHeader, legacyMount);
    legacyMount.remove();

    return { topBar, mainHeader };
  }

  function renderHeader() {
    const { topBar, mainHeader } = ensureHeaderMounts();
    if (!topBar || !mainHeader) return;

    const ui = NSTD.ui;
    const searchValue = NSTD.getSearchValue();
    const cartCount = NSTD.getCartSummary ? NSTD.getCartSummary().totalCount : 0;

    topBar.innerHTML = ui.topBar();

    mainHeader.classList.toggle('shadow-soft', window.scrollY > 12);
    mainHeader.innerHTML = `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16 lg:h-20 gap-2 sm:gap-3">
          ${ui.brand()}
          ${ui.desktopNav()}
          <div class="flex items-center gap-1.5 sm:gap-2.5 justify-end shrink-0">
            ${ui.desktopSearch(searchValue)}
            ${ui.languageSwitcher()}
            ${ui.userMenuDesktop()}
            ${ui.cartButton(cartCount)}
            ${ui.mobileMenuButton()}
          </div>
        </div>
        ${ui.mobileMenu(searchValue)}
      </div>
    `;
  }

  NSTD.renderHeader = renderHeader;
})(window.NSTD);
