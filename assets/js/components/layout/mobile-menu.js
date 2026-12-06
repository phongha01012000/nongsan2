// =============================================================================
// LAYOUT — MOBILE MENU DRAWER (44x44 touch targets, Elevated Glass)
// =============================================================================

(function (NSTD) {
  NSTD.ui.mobileMenuButton = function () {
    const { tx, icon } = NSTD;
    return `
      <button
        type="button" id="mobile-menu-btn" onclick="NSTD.toggleMobileMenu()"
        aria-label="${tx('ariaOpenMenu')}" aria-expanded="false" aria-controls="mobile-menu"
        class="lg:hidden touch-target inline-flex items-center justify-center w-11 h-11 rounded-full glass-pill text-forest-deep hover:text-forest-primary transition-colors shrink-0"
      >
        <span id="icon-hamburger">${icon('menu', 'w-5 h-5')}</span>
        <span id="icon-close" class="hidden">${icon('close', 'w-5 h-5')}</span>
      </button>
    `;
  };

  NSTD.ui.mobileMenu = function (searchValue = '') {
    return `
      <div id="mobile-menu" class="hidden lg:hidden pb-4 pt-3 mt-1 border-t border-forest-primary/15 space-y-3">
        ${NSTD.ui.mobileSearch(searchValue)}
        ${NSTD.ui.mobileNav()}
        ${NSTD.ui.languageSwitcherMobile()}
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
