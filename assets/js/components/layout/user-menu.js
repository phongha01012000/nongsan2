// =============================================================================
// LAYOUT — USER MENU (signed-in dropdown / sign-in button, desktop + mobile)
// =============================================================================

(function (NSTD) {
  NSTD.ui.userMenuDesktop = function () {
    const { tx, escapeHtml, getInitials, icon } = NSTD;
    const user = NSTD.getState().currentUser;

    if (!user) {
      return `
        <button
          type="button" id="header-auth-btn" onclick="NSTD.openAuthModal('login', this)"
          class="hidden md:inline-flex items-center gap-1.5 px-3.5 min-h-[44px] rounded-full glass-pill text-forest-deep hover:text-forest-primary text-xs sm:text-sm font-semibold transition-colors shrink-0"
        >
          ${icon('user', 'w-4 h-4 text-forest-primary')}
          <span>${tx('authBtn')}</span>
        </button>
      `;
    }

    return `
      <div class="relative hidden md:block" id="user-menu-wrapper">
        <button
          type="button" id="user-menu-btn" onclick="NSTD.toggleUserDropdown(event)" aria-expanded="false"
          class="inline-flex items-center gap-2 pl-2 pr-3 min-h-[44px] rounded-full glass-pill text-forest-deep text-xs sm:text-sm font-semibold transition-colors max-w-[168px]"
        >
          <span class="w-7 h-7 rounded-full bg-forest-primary text-white text-xs font-bold flex items-center justify-center shrink-0">${escapeHtml(getInitials(user.name))}</span>
          <span class="truncate">${escapeHtml(user.name)}</span>
          ${icon('chevron-down', 'w-3.5 h-3.5 text-forest-primary shrink-0', 2.2)}
        </button>
        <div id="user-dropdown" class="hidden absolute right-0 mt-2 w-64 glass-modal rounded-2xl p-3.5 z-50">
          <div class="pb-2.5 mb-2.5 border-b border-outline-soft border-gray-200/70">
            <p class="text-[11px] font-bold uppercase tracking-wider text-forest-primary">${tx('authMember')}</p>
            <p class="font-bold text-sm text-forest-deep truncate mt-0.5">${escapeHtml(user.name)}</p>
            <p class="text-xs text-body-ink truncate">${escapeHtml(user.email || user.phone)}</p>
          </div>
          <button type="button" onclick="NSTD.logout()" class="touch-target w-full flex items-center gap-2 px-3 py-2 rounded-xl text-left text-sm font-semibold text-error-red hover:bg-red-500/10 transition-colors">
            ${icon('logout', 'w-4 h-4')}
            <span>${tx('authLogout')}</span>
          </button>
        </div>
      </div>
    `;
  };

  NSTD.ui.userMenuMobile = function () {
    const { tx, escapeHtml, getInitials } = NSTD;
    const user = NSTD.getState().currentUser;

    if (!user) {
      return `
        <div class="grid grid-cols-2 gap-2">
          <button type="button" onclick="NSTD.toggleMobileMenu(false); NSTD.openAuthModal('login')" class="touch-target px-3 py-2.5 rounded-xl bg-forest-primary text-white text-sm font-semibold text-center">${tx('authTabLogin')}</button>
          <button type="button" onclick="NSTD.toggleMobileMenu(false); NSTD.openAuthModal('register')" class="touch-target px-3 py-2.5 rounded-xl glass-card-subtle text-forest-deep text-sm font-semibold text-center">${tx('authTabRegister')}</button>
        </div>
      `;
    }

    return `
      <div class="flex items-center justify-between gap-3 p-3 rounded-xl glass-card-subtle">
        <div class="flex items-center gap-2.5 min-w-0">
          <span class="w-9 h-9 rounded-full bg-forest-primary text-white text-xs font-bold flex items-center justify-center shrink-0">${escapeHtml(getInitials(user.name))}</span>
          <div class="min-w-0">
            <p class="font-bold text-sm text-forest-deep truncate">${escapeHtml(user.name)}</p>
            <p class="text-xs text-body-ink truncate">${escapeHtml(user.email || user.phone)}</p>
          </div>
        </div>
        <button type="button" onclick="NSTD.logout(); NSTD.toggleMobileMenu(false)" class="touch-target px-3 py-1.5 rounded-xl border border-red-300/60 text-error-red text-xs font-semibold shrink-0">${tx('authLogout')}</button>
      </div>
    `;
  };

  function toggleUserDropdown(e) {
    e?.stopPropagation();
    const dd = document.getElementById('user-dropdown');
    const btn = document.getElementById('user-menu-btn');
    if (!dd) return;
    const isHidden = dd.classList.contains('hidden');
    dd.classList.toggle('hidden', !isHidden);
    btn?.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
  }

  NSTD.toggleUserDropdown = toggleUserDropdown;
})(window.NSTD);
