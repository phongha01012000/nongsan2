// =============================================================================
// LAYOUT — USER MENU (signed-in dropdown / sign-in button, desktop + mobile)
// =============================================================================

(function (NSTD) {
  NSTD.ui.userMenuDesktop = function () {
    const { t, tx, escapeHtml, getInitials, icon } = NSTD;
    const user = NSTD.getState().currentUser;

    if (!user) {
      return `
        <button
          type="button" id="header-auth-btn" onclick="NSTD.openAuthModal('login')"
          class="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white hover:bg-leaf-mist/50 border border-forest-primary/25 text-forest-deep text-xs sm:text-sm font-semibold transition-colors shrink-0"
        >
          ${icon('user', 'w-4 h-4 text-forest-primary')}
          <span>${tx('authBtn')}</span>
        </button>
      `;
    }

    return `
      <div class="relative hidden sm:block" id="user-menu-wrapper">
        <button
          type="button" id="user-menu-btn" onclick="NSTD.toggleUserDropdown(event)" aria-expanded="false"
          class="inline-flex items-center gap-2 pl-1.5 pr-3 py-1.5 rounded-full bg-cream-soft hover:bg-leaf-mist/70 border border-forest-primary/20 text-forest-deep text-xs sm:text-sm font-semibold transition-colors max-w-[165px]"
        >
          <span class="w-7 h-7 rounded-full bg-forest-primary text-white text-xs font-bold flex items-center justify-center shrink-0">${escapeHtml(getInitials(user.name))}</span>
          <span class="truncate">${escapeHtml(user.name)}</span>
          ${icon('chevron-down', 'w-3.5 h-3.5 text-forest-primary shrink-0', 2.2)}
        </button>
        <div id="user-dropdown" class="hidden absolute right-0 mt-2 w-60 bg-white rounded-2xl shadow-xl border border-forest-primary/12 p-3 z-50">
          <div class="pb-2.5 mb-2.5 border-b border-gray-100">
            <p class="text-xs font-bold uppercase tracking-wider text-forest-primary">${tx('authMember')}</p>
            <p class="font-bold text-sm text-forest-deep truncate mt-0.5">${escapeHtml(user.name)}</p>
            <p class="text-xs text-gray-500 truncate">${escapeHtml(user.email || user.phone)}</p>
          </div>
          <button type="button" onclick="NSTD.logout()" class="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-left text-sm font-semibold text-red-600 hover:bg-red-50 transition-colors">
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
          <button type="button" onclick="NSTD.openAuthModal('login'); NSTD.toggleMobileMenu(false)" class="px-3 py-2.5 rounded-xl bg-forest-primary text-white text-sm font-semibold text-center">${tx('authTabLogin')}</button>
          <button type="button" onclick="NSTD.openAuthModal('register'); NSTD.toggleMobileMenu(false)" class="px-3 py-2.5 rounded-xl bg-white border border-forest-primary/25 text-forest-deep text-sm font-semibold text-center">${tx('authTabRegister')}</button>
        </div>
      `;
    }

    return `
      <div class="flex items-center justify-between gap-3 p-3 rounded-xl bg-cream-soft border border-forest-primary/15">
        <div class="flex items-center gap-2.5 min-w-0">
          <span class="w-8 h-8 rounded-full bg-forest-primary text-white text-xs font-bold flex items-center justify-center shrink-0">${escapeHtml(getInitials(user.name))}</span>
          <div class="min-w-0">
            <p class="font-bold text-sm text-forest-deep truncate">${escapeHtml(user.name)}</p>
            <p class="text-xs text-gray-500 truncate">${escapeHtml(user.email || user.phone)}</p>
          </div>
        </div>
        <button type="button" onclick="NSTD.logout(); NSTD.toggleMobileMenu(false)" class="px-3 py-1.5 rounded-lg bg-white border border-red-200 text-red-600 text-xs font-semibold shrink-0">${tx('authLogout')}</button>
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
