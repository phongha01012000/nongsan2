// =============================================================================
// NÔNG SẢN TÚ ĐỨC — ELEVATED GLASS AUTHENTICATION MODAL (WCAG 2.2 AA)
// =============================================================================

window.NSTD = window.NSTD || {};

(function (NSTD) {
  function getAuthModalTemplate() {
    const { t, tx, escapeHtml, icon } = NSTD;
    return `
      <div id="auth-modal" class="fixed inset-0 z-50 hidden items-center justify-center p-4 bg-[#111814]/65 backdrop-blur-xs" role="dialog" aria-modal="true" aria-labelledby="auth-modal-title">
        <div class="glass-modal rounded-3xl max-w-md w-full max-h-[92vh] overflow-y-auto relative">
          <div class="bg-[#2D6A4F] text-white px-6 py-5 rounded-t-3xl flex items-start justify-between gap-4">
            <div>
              <span class="inline-block text-[11px] font-bold uppercase tracking-widest text-[#D8F3DC] mb-1">${tx('brandName')}</span>
              <h3 id="auth-modal-title" class="font-display font-bold text-2xl leading-tight">${tx('authTitle')}</h3>
              <p class="text-xs text-white/85 mt-1">${tx('authSub')}</p>
            </div>
            <button type="button" onclick="NSTD.closeAuthModal()" aria-label="${escapeHtml(t('ariaCloseModal'))}" class="touch-target w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center shrink-0 transition-colors">
              ${icon('close', 'w-5 h-5', 2.2)}
            </button>
          </div>

          <div class="p-6">
            <div class="grid grid-cols-2 gap-1.5 p-1 rounded-xl glass-card-subtle mb-5" role="tablist">
              <button type="button" role="tab" id="auth-tab-login" onclick="NSTD.switchAuthTab('login')" class="touch-target py-2 rounded-lg text-sm font-bold text-forest-deep transition-all">${tx('authTabLogin')}</button>
              <button type="button" role="tab" id="auth-tab-register" onclick="NSTD.switchAuthTab('register')" class="touch-target py-2 rounded-lg text-sm font-normal text-forest-deep transition-all">${tx('authTabRegister')}</button>
            </div>

            <div id="auth-error-box" role="alert" class="hidden mb-4 p-3 rounded-xl bg-[#FFDAD6] border border-[#BA1A1A]/30 text-xs text-[#93000A] font-semibold"></div>

            <!-- Login Form -->
            <form id="auth-login-form" onsubmit="NSTD.handleLogin(event)" novalidate class="space-y-4">
              <div>
                <label for="login-identifier" class="block text-sm font-semibold text-forest-deep mb-1.5">${tx('authLoginId')} <span class="text-error-red">*</span></label>
                <input id="login-identifier" type="text" autocomplete="username" placeholder="${escapeHtml(t('authLoginIdPh'))}" class="nstd-input" oninput="NSTD.clearFieldError('login-identifier')" />
              </div>
              <div>
                <label for="login-password" class="block text-sm font-semibold text-forest-deep mb-1.5">${tx('authPassword')} <span class="text-error-red">*</span></label>
                <input id="login-password" type="password" autocomplete="current-password" placeholder="${escapeHtml(t('authPasswordPh'))}" class="nstd-input" oninput="NSTD.clearFieldError('login-password')" />
              </div>
              <p class="text-xs text-forest-primary glass-card-subtle px-3 py-2.5 rounded-xl price-mono">${tx('authDemoHint')}</p>
              <button type="submit" class="touch-target w-full py-3 rounded-xl btn-cta-amber text-sm shadow-xs">${tx('authSubmitLogin')}</button>
            </form>

            <!-- Register Form -->
            <form id="auth-register-form" onsubmit="NSTD.handleRegister(event)" novalidate class="hidden space-y-3.5">
              <div>
                <label for="reg-name" class="block text-sm font-semibold text-forest-deep mb-1">${tx('authFullName')} <span class="text-error-red">*</span></label>
                <input id="reg-name" type="text" autocomplete="name" placeholder="${escapeHtml(t('authFullNamePh'))}" class="nstd-input" oninput="NSTD.clearFieldError('reg-name')" />
              </div>
              <div>
                <label for="reg-phone" class="block text-sm font-semibold text-forest-deep mb-1">${tx('authPhone')} <span class="text-error-red">*</span></label>
                <input id="reg-phone" type="tel" autocomplete="tel" placeholder="${escapeHtml(t('authPhonePh'))}" class="nstd-input" oninput="NSTD.clearFieldError('reg-phone')" />
              </div>
              <div>
                <label for="reg-email" class="block text-sm font-semibold text-forest-deep mb-1">${tx('authEmail')} <span class="text-error-red">*</span></label>
                <input id="reg-email" type="email" autocomplete="email" placeholder="${escapeHtml(t('authEmailPh'))}" class="nstd-input" oninput="NSTD.clearFieldError('reg-email')" />
              </div>
              <div>
                <label for="reg-password" class="block text-sm font-semibold text-forest-deep mb-1">${tx('authPassword')} <span class="text-error-red">*</span></label>
                <input id="reg-password" type="password" autocomplete="new-password" placeholder="${escapeHtml(t('authPasswordPh'))}" class="nstd-input" oninput="NSTD.clearFieldError('reg-password')" />
              </div>
              <button type="submit" class="touch-target w-full py-3 rounded-xl btn-cta-amber text-sm shadow-xs mt-1">${tx('authSubmitRegister')}</button>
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

    const baseCls = 'touch-target py-2 rounded-lg text-sm transition-all text-forest-deep no-underline';
    loginTab.className = `${baseCls} ${state.authTab === 'login' ? 'glass-nav-active font-bold' : 'font-normal hover:text-forest-primary'}`;
    regTab.className = `${baseCls} ${state.authTab === 'register' ? 'glass-nav-active font-bold' : 'font-normal hover:text-forest-primary'}`;
    loginTab.setAttribute('aria-selected', state.authTab === 'login' ? 'true' : 'false');
    regTab.setAttribute('aria-selected', state.authTab === 'register' ? 'true' : 'false');
    loginForm.classList.toggle('hidden', state.authTab !== 'login');
    regForm.classList.toggle('hidden', state.authTab !== 'register');
  }

  function openAuthModal(tab = 'login', triggerEl = null) {
    NSTD.rememberFocusTrigger?.(triggerEl);
    switchAuthTab(tab);
    hideAuthError();
    const modal = document.getElementById('auth-modal');
    if (!modal) return;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    NSTD.syncBodyScrollLock?.();
    NSTD.focusFirstInteractive?.(modal);
  }

  function closeAuthModal() {
    const modal = document.getElementById('auth-modal');
    if (!modal || modal.classList.contains('hidden')) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    NSTD.syncBodyScrollLock?.();
    NSTD.restoreTriggerFocus?.();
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
    const candidateHash = NSTD.storage.hashSecret(passVal);
    const matched = state.users.find(u =>
      (u.email.toLowerCase() === idVal || u.phone.replace(/\s+/g, '') === cleanPhone) &&
      (u.passwordHash === candidateHash || u.password === passVal)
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
    const form = document.getElementById('auth-register-form');
    NSTD.clearFormErrors(form);

    const name = document.getElementById('reg-name').value.trim();
    const phone = document.getElementById('reg-phone').value.trim();
    const email = document.getElementById('reg-email').value.trim().toLowerCase();
    const password = document.getElementById('reg-password').value;

    let hasErr = false;
    if (!name) { NSTD.setFieldError('reg-name', NSTD.t('errNameRequired')); hasErr = true; }
    if (!NSTD.isValidPhone(phone)) { NSTD.setFieldError('reg-phone', NSTD.t('errPhoneInvalid')); hasErr = true; }
    if (!email || !email.includes('@')) { showAuthError(NSTD.t('authErrEmpty')); hasErr = true; }
    if (!password || password.length < 6) { NSTD.setFieldError('reg-password', NSTD.t('authErrPassLen')); hasErr = true; }
    if (hasErr) return;

    const cleanPhone = phone.replace(/\s+/g, '');
    const exists = state.users.some(u =>
      u.email.toLowerCase() === email || u.phone.replace(/\s+/g, '') === cleanPhone
    );
    if (exists) {
      showAuthError(NSTD.t('authErrExists'));
      return;
    }

    const newUser = { name, phone, email, passwordHash: NSTD.storage.hashSecret(password) };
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
