// =============================================================================
// NÔNG SẢN TÚ ĐỨC — AUTHENTICATION MODAL COMPONENT (LOGIN / REGISTER / LOGOUT)
// =============================================================================

window.NSTD = window.NSTD || {};

(function (NSTD) {
  function getAuthModalTemplate() {
    const { t, escapeHtml } = NSTD;
    return `
      <div id="auth-modal" class="fixed inset-0 z-50 hidden items-center justify-center p-4 bg-forest-deep/60 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="auth-modal-title">
        <div class="bg-white rounded-3xl max-w-md w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-forest-primary/15 relative">
          <div class="bg-forest-primary text-white px-6 py-5 rounded-t-3xl flex items-start justify-between gap-4">
            <div>
              <span class="inline-block text-[11px] font-bold uppercase tracking-widest text-leaf-mist mb-1">${t('brandName')}</span>
              <h3 id="auth-modal-title" class="font-serif font-bold text-xl">${t('authTitle')}</h3>
              <p class="text-xs text-white/85 mt-1">${t('authSub')}</p>
            </div>
            <button type="button" onclick="NSTD.closeAuthModal()" aria-label="${escapeHtml(t('ariaCloseModal'))}" class="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center shrink-0 transition-colors">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
          </div>

          <div class="p-6">
            <!-- Auth Tabs (active = bold only, no underline) -->
            <div class="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-cream-soft border border-forest-primary/10 mb-5" role="tablist">
              <button type="button" role="tab" id="auth-tab-login" onclick="NSTD.switchAuthTab('login')" class="py-2 rounded-lg text-sm font-bold text-forest-deep no-underline transition-all">${t('authTabLogin')}</button>
              <button type="button" role="tab" id="auth-tab-register" onclick="NSTD.switchAuthTab('register')" class="py-2 rounded-lg text-sm font-normal text-forest-deep no-underline transition-all">${t('authTabRegister')}</button>
            </div>

            <div id="auth-error-box" class="hidden mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium"></div>

            <!-- Login Form -->
            <form id="auth-login-form" onsubmit="NSTD.handleLogin(event)" class="space-y-4">
              <div>
                <label for="login-identifier" class="block text-sm font-semibold text-forest-deep mb-1.5">${t('authLoginId')} <span class="text-red-500">*</span></label>
                <input id="login-identifier" type="text" autocomplete="username" required placeholder="${escapeHtml(t('authLoginIdPh'))}" class="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-forest-primary focus:ring-2 focus:ring-leaf-fresh/25 focus:outline-none text-sm" />
              </div>
              <div>
                <label for="login-password" class="block text-sm font-semibold text-forest-deep mb-1.5">${t('authPassword')} <span class="text-red-500">*</span></label>
                <input id="login-password" type="password" autocomplete="current-password" required placeholder="${escapeHtml(t('authPasswordPh'))}" class="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-forest-primary focus:ring-2 focus:ring-leaf-fresh/25 focus:outline-none text-sm" />
              </div>
              <p class="text-xs text-forest-primary bg-cream-soft px-3 py-2 rounded-xl border border-forest-primary/10">${t('authDemoHint')}</p>
              <button type="submit" class="w-full py-3 rounded-xl bg-cta-warm hover:bg-cta-hover text-forest-deep font-bold text-sm shadow-sm transition-colors">${t('authSubmitLogin')}</button>
            </form>

            <!-- Register Form -->
            <form id="auth-register-form" onsubmit="NSTD.handleRegister(event)" class="hidden space-y-3.5">
              <div>
                <label for="reg-name" class="block text-sm font-semibold text-forest-deep mb-1">${t('authFullName')} <span class="text-red-500">*</span></label>
                <input id="reg-name" type="text" autocomplete="name" required placeholder="${escapeHtml(t('authFullNamePh'))}" class="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-forest-primary focus:ring-2 focus:ring-leaf-fresh/25 focus:outline-none text-sm" />
              </div>
              <div>
                <label for="reg-phone" class="block text-sm font-semibold text-forest-deep mb-1">${t('authPhone')} <span class="text-red-500">*</span></label>
                <input id="reg-phone" type="tel" autocomplete="tel" required placeholder="${escapeHtml(t('authPhonePh'))}" class="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-forest-primary focus:ring-2 focus:ring-leaf-fresh/25 focus:outline-none text-sm" />
              </div>
              <div>
                <label for="reg-email" class="block text-sm font-semibold text-forest-deep mb-1">${t('authEmail')} <span class="text-red-500">*</span></label>
                <input id="reg-email" type="email" autocomplete="email" required placeholder="${escapeHtml(t('authEmailPh'))}" class="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-forest-primary focus:ring-2 focus:ring-leaf-fresh/25 focus:outline-none text-sm" />
              </div>
              <div>
                <label for="reg-password" class="block text-sm font-semibold text-forest-deep mb-1">${t('authPassword')} <span class="text-red-500">*</span></label>
                <input id="reg-password" type="password" autocomplete="new-password" required minlength="6" placeholder="${escapeHtml(t('authPasswordPh'))}" class="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-forest-primary focus:ring-2 focus:ring-leaf-fresh/25 focus:outline-none text-sm" />
              </div>
              <button type="submit" class="w-full py-3 rounded-xl bg-cta-warm hover:bg-cta-hover text-forest-deep font-bold text-sm shadow-sm transition-colors mt-1">${t('authSubmitRegister')}</button>
            </form>
          </div>
        </div>
      </div>
    `;
  }

  function showAuthError(msg) {
    const box = document.getElementById('auth-error-box');
    if (!box) return;
    box.textContent = msg;
    box.classList.remove('hidden');
  }

  function hideAuthError() {
    document.getElementById('auth-error-box')?.classList.add('hidden');
  }

  function switchAuthTab(tab) {
    const state = NSTD.getState();
    state.authTab = tab === 'register' ? 'register' : 'login';
    hideAuthError();

    const loginTab = document.getElementById('auth-tab-login');
    const regTab = document.getElementById('auth-tab-register');
    const loginForm = document.getElementById('auth-login-form');
    const regForm = document.getElementById('auth-register-form');
    if (!loginTab || !regTab || !loginForm || !regForm) return;

    const activeCls = 'py-2 rounded-lg text-sm font-bold transition-all text-forest-deep hover:text-forest-primary no-underline focus:outline-none focus-visible:ring-2 focus-visible:ring-leaf-fresh/40';
    const inactiveCls = 'py-2 rounded-lg text-sm font-normal transition-all text-forest-deep hover:text-forest-primary no-underline focus:outline-none focus-visible:ring-2 focus-visible:ring-leaf-fresh/40';

    loginTab.className = state.authTab === 'login' ? activeCls : inactiveCls;
    regTab.className = state.authTab === 'register' ? activeCls : inactiveCls;
    loginTab.setAttribute('aria-selected', state.authTab === 'login' ? 'true' : 'false');
    regTab.setAttribute('aria-selected', state.authTab === 'register' ? 'true' : 'false');
    loginForm.classList.toggle('hidden', state.authTab !== 'login');
    regForm.classList.toggle('hidden', state.authTab !== 'register');
  }

  function openAuthModal(tab = 'login') {
    switchAuthTab(tab);
    hideAuthError();
    const modal = document.getElementById('auth-modal');
    if (!modal) return;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    NSTD.syncBodyScrollLock?.();
  }

  function closeAuthModal() {
    const modal = document.getElementById('auth-modal');
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    NSTD.syncBodyScrollLock?.();
  }

  function handleLogin(e) {
    e.preventDefault();
    const state = NSTD.getState();
    const idVal = document.getElementById('login-identifier').value.trim().toLowerCase();
    const passVal = document.getElementById('login-password').value;

    if (!idVal || !passVal) {
      showAuthError(NSTD.t('authErrEmpty'));
      return;
    }

    const cleanPhone = idVal.replace(/\s+/g, '');
    const matched = state.users.find(u =>
      (u.email.toLowerCase() === idVal || u.phone.replace(/\s+/g, '') === cleanPhone) &&
      u.password === passVal
    );

    if (!matched) {
      showAuthError(NSTD.t('authErrInvalid'));
      return;
    }

    state.currentUser = { name: matched.name, phone: matched.phone, email: matched.email };
    NSTD.storage.saveSession(state.currentUser);
    closeAuthModal();
    NSTD.renderHeader?.();
    NSTD.syncUserFields?.();
    NSTD.showToast?.(NSTD.t('authSuccessLogin', matched.name));
  }

  function handleRegister(e) {
    e.preventDefault();
    const state = NSTD.getState();
    const name = document.getElementById('reg-name').value.trim();
    const phone = document.getElementById('reg-phone').value.trim();
    const email = document.getElementById('reg-email').value.trim().toLowerCase();
    const password = document.getElementById('reg-password').value;

    if (!name || !phone || !email || !password) {
      showAuthError(NSTD.t('authErrEmpty'));
      return;
    }
    if (password.length < 6) {
      showAuthError(NSTD.t('authErrPassLen'));
      return;
    }

    const cleanPhone = phone.replace(/\s+/g, '');
    const exists = state.users.some(u =>
      u.email.toLowerCase() === email || u.phone.replace(/\s+/g, '') === cleanPhone
    );
    if (exists) {
      showAuthError(NSTD.t('authErrExists'));
      return;
    }

    const newUser = { name, phone, email, password };
    state.users.push(newUser);
    NSTD.storage.saveUsers(state.users);

    state.currentUser = { name, phone, email };
    NSTD.storage.saveSession(state.currentUser);
    closeAuthModal();
    NSTD.renderHeader?.();
    NSTD.syncUserFields?.();
    NSTD.showToast?.(NSTD.t('authSuccessRegister', name));
  }

  function logout() {
    const state = NSTD.getState();
    state.currentUser = null;
    NSTD.storage.saveSession(null);
    NSTD.renderHeader?.();
    NSTD.showToast?.(NSTD.t('authSuccessLogout'));
  }

  Object.assign(NSTD, {
    getAuthModalTemplate,
    openAuthModal,
    closeAuthModal,
    switchAuthTab,
    handleLogin,
    handleRegister,
    logout
  });
})(window.NSTD);
