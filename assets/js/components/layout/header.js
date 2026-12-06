// =============================================================================
// LAYOUT — STICKY GLASS HEADER (.glass-header)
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
    topBar.className = 'bg-[#1B4332] py-2';

    mainHeader = document.createElement('header');
    mainHeader.id = 'main-header';
    mainHeader.className = 'sticky top-0 z-40 glass-header';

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
    mainHeader.classList.toggle('is-scrolled', window.scrollY > 12);

    mainHeader.innerHTML = `
      <div class="nstd-container">
        <div class="flex items-center justify-between min-h-[68px] lg:min-h-[76px] py-2 gap-2">
          ${ui.brand()}
          ${ui.desktopNav()}
          <div class="flex items-center gap-1.5 sm:gap-2 justify-end shrink-0">
            ${ui.desktopSearch(searchValue)}
            ${ui.languageSwitcher()}
            ${ui.themeToggle()}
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
