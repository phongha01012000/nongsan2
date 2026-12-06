// =============================================================================
// LAYOUT — MOBILE MENU (hamburger button + slide-down panel)
// =============================================================================

(function (NSTD) {
  NSTD.ui.mobileMenuButton = function () {
    const { tx, icon } = NSTD;
    return `
      <button
        type="button" id="mobile-menu-btn" onclick="NSTD.toggleMobileMenu()"
        aria-label="${tx('ariaOpenMenu')}" aria-expanded="false"
        class="lg:hidden inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl border border-forest-primary/20 text-forest-deep hover:bg-leaf-mist/50 transition-colors shrink-0"
      >
        <span id="icon-hamburger">${icon('menu', 'w-5 h-5')}</span>
        <span id="icon-close" class="hidden">${icon('close', 'w-5 h-5')}</span>
      </button>
    `;
  };

  NSTD.ui.mobileMenu = function (searchValue = '') {
    return `
      <div id="mobile-menu" class="hidden lg:hidden pb-4 border-t border-forest-primary/10 pt-3 space-y-3">
        ${NSTD.ui.mobileSearch(searchValue)}
        ${NSTD.ui.mobileNav()}
        ${NSTD.ui.userMenuMobile()}
      </div>
    `;
  };

  function toggleMobileMenu(forceState) {
    const menu = document.getElementById('mobile-menu');
    const btn = document.getElementById('mobile-menu-btn');
    if (!menu || !btn) return;
    const shouldOpen = typeof forceState === 'boolean' ? forceState : menu.classList.contains('hidden');
    menu.classList.toggle('hidden', !shouldOpen);
    document.getElementById('icon-hamburger')?.classList.toggle('hidden', shouldOpen);
    document.getElementById('icon-close')?.classList.toggle('hidden', !shouldOpen);
    btn.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');
  }

  NSTD.toggleMobileMenu = toggleMobileMenu;
})(window.NSTD);
