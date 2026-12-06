// =============================================================================
// NÔNG SẢN TÚ ĐỨC — ELEVATED GLASS CONSULTATION BOOKING MODAL (WCAG 2.2 AA)
// Inline Vietnamese field validation + preserves user input + focus restoration
// =============================================================================

window.NSTD = window.NSTD || {};

(function (NSTD) {
  function getConsultModalTemplate() {
    const state = NSTD.getState();
    const { t, tx, escapeHtml, icon } = NSTD;
    const { CONSULT_OPTIONS, AREA_PRESETS } = window.NSTD_DATA;

    const consultOptionsHtml = (CONSULT_OPTIONS || [])
      .map(opt => `<option value="${escapeHtml(opt.id)}">${escapeHtml(opt[state.lang] || opt.vi)}</option>`)
      .join('');

    const areaPresets = (AREA_PRESETS && AREA_PRESETS[state.lang]) || AREA_PRESETS.vi || [];
    const prefName = state.currentUser?.name || '';
    const prefPhone = state.currentUser?.phone || '';

    return `
      <div id="consult-modal" class="fixed inset-0 z-50 hidden items-center justify-center p-4 bg-[#111814]/65 backdrop-blur-xs" role="dialog" aria-modal="true" aria-labelledby="consult-modal-title">
        <div class="glass-modal rounded-3xl max-w-lg w-full max-h-[92vh] overflow-y-auto relative">
          <div class="bg-[#2D6A4F] text-white px-6 py-5 rounded-t-3xl flex items-start justify-between gap-4">
            <div>
              <span class="inline-block text-[11px] font-bold uppercase tracking-widest text-[#D8F3DC] mb-1">${tx('consultTag')}</span>
              <h3 id="consult-modal-title" class="font-display font-bold text-2xl leading-tight">${tx('consultTitle')}</h3>
              <p class="text-xs text-white/85 mt-1">${tx('consultSub')}</p>
            </div>
            <button type="button" onclick="NSTD.closeConsultModal()" aria-label="${escapeHtml(t('ariaCloseModal'))}" class="touch-target w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center shrink-0 transition-colors">
              ${icon('close', 'w-5 h-5', 2.2)}
            </button>
          </div>

          <form id="consult-form" onsubmit="NSTD.submitConsultation(event)" novalidate class="p-6 space-y-4">
            <div>
              <label for="consult-name" class="block text-sm font-semibold text-forest-deep mb-1.5">${tx('consultName')} <span class="text-error-red">*</span></label>
              <input id="consult-name" name="name" type="text" value="${escapeHtml(prefName)}" placeholder="${escapeHtml(t('authFullNamePh'))}" class="nstd-input" oninput="NSTD.clearFieldError('consult-name')" />
            </div>
            <div>
              <label for="consult-phone" class="block text-sm font-semibold text-forest-deep mb-1.5">${tx('consultPhone')} <span class="text-error-red">*</span></label>
              <input id="consult-phone" name="phone" type="tel" value="${escapeHtml(prefPhone)}" placeholder="${escapeHtml(t('authPhonePh'))}" class="nstd-input" oninput="NSTD.clearFieldError('consult-phone')" />
            </div>
            <div>
              <label for="consult-service" class="block text-sm font-semibold text-forest-deep mb-1.5">${tx('consultService')} <span class="text-error-red">*</span></label>
              <select id="consult-service" name="service" class="nstd-input">
                ${consultOptionsHtml}
              </select>
            </div>
            <div>
              <label for="consult-area" class="block text-sm font-semibold text-forest-deep mb-1.5">${tx('consultArea')} <span class="text-error-red">*</span></label>
              <input id="consult-area" name="area" type="text" placeholder="${escapeHtml(t('consultAreaPh'))}" class="nstd-input" oninput="NSTD.clearFieldError('consult-area')" />
              <div class="flex flex-wrap gap-1.5 mt-2">
                ${areaPresets.map((preset, idx) => `<button type="button" onclick="NSTD.setAreaPreset(${idx})" class="min-h-[36px] px-3 py-1 rounded-full glass-pill text-xs text-forest-deep font-semibold hover:text-forest-primary transition-colors">${escapeHtml(preset)}</button>`).join('')}
              </div>
            </div>
            <div>
              <label for="consult-note" class="block text-sm font-semibold text-forest-deep mb-1.5">${tx('consultNote')} <span class="text-body-ink opacity-70 font-normal">${tx('consultOptional')}</span></label>
              <textarea id="consult-note" name="note" rows="2" placeholder="${escapeHtml(t('consultNotePh'))}" class="nstd-input resize-none"></textarea>
            </div>
            <button type="submit" class="touch-target w-full py-3.5 rounded-xl btn-cta-amber text-sm shadow-xs">${tx('consultSubmit')}</button>
          </form>

          <div id="consult-success" class="hidden p-6 text-center space-y-4">
            <div class="w-14 h-14 rounded-full bg-[#D8F3DC] text-[#1B4332] mx-auto flex items-center justify-center">
              ${icon('tick', 'w-7 h-7', 2.4)}
            </div>
            <div>
              <h4 class="font-display font-bold text-2xl text-forest-deep mb-1">${tx('consultSuccessTitle')}</h4>
              <p class="text-sm text-body-ink">${tx('consultSuccessDesc')}</p>
            </div>
            <div id="consult-summary-box" class="text-left glass-card-subtle rounded-2xl p-4 text-xs sm:text-sm space-y-1.5 text-forest-deep"></div>
            <div class="flex flex-col sm:flex-row gap-2.5 pt-2">
              <button type="button" onclick="NSTD.copyConsultToZalo()" class="touch-target flex-1 py-2.5 px-4 rounded-xl bg-[#0068FF] hover:bg-[#0055D4] text-white font-semibold text-sm transition-colors">${tx('consultCopyZalo')}</button>
              <button type="button" onclick="NSTD.closeConsultModal()" class="touch-target flex-1 py-2.5 px-4 rounded-xl bg-[#2D6A4F] hover:bg-[#1B4332] text-white font-semibold text-sm transition-colors">${tx('consultDone')}</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function resolveConsultOptionId(keyOrName) {
    if (!keyOrName) return null;
    const options = window.NSTD_DATA.CONSULT_OPTIONS || [];
    const direct = options.find(opt => opt.id === keyOrName);
    if (direct) return direct.id;

    const targetNorm = NSTD.normalizeVietnamese(keyOrName);
    const byLabel = options.find(opt => {
      const viNorm = NSTD.normalizeVietnamese(opt.vi);
      const enNorm = NSTD.normalizeVietnamese(opt.en);
      return viNorm === targetNorm || enNorm === targetNorm || viNorm.includes(targetNorm.slice(0, 14));
    });
    return byLabel ? byLabel.id : null;
  }

  function openConsultModal(preselectedService = '', triggerEl = null) {
    NSTD.rememberFocusTrigger?.(triggerEl);
    const modal = document.getElementById('consult-modal');
    const form = document.getElementById('consult-form');
    const success = document.getElementById('consult-success');
    if (!modal || !form || !success) return;

    NSTD.clearFormErrors(form);
    form.classList.remove('hidden');
    success.classList.add('hidden');
    NSTD.syncUserFields?.();

    const matchedId = resolveConsultOptionId(preselectedService);
    const select = document.getElementById('consult-service');
    if (select && matchedId) select.value = matchedId;

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    NSTD.syncBodyScrollLock?.();
    NSTD.focusFirstInteractive?.(form);
  }

  function closeConsultModal() {
    const modal = document.getElementById('consult-modal');
    if (!modal || modal.classList.contains('hidden')) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    NSTD.syncBodyScrollLock?.();
    NSTD.restoreTriggerFocus?.();
  }

  function setAreaPreset(indexOrText) {
    const el = document.getElementById('consult-area');
    if (!el) return;
    const lang = NSTD.getState().lang;
    const presets = (window.NSTD_DATA.AREA_PRESETS && window.NSTD_DATA.AREA_PRESETS[lang]) || [];
    el.value = typeof indexOrText === 'number' ? (presets[indexOrText] || '') : String(indexOrText);
    NSTD.clearFieldError('consult-area');
  }

  function submitConsultation(e) {
    e.preventDefault();
    const state = NSTD.getState();
    const { t, escapeHtml } = NSTD;
    const form = document.getElementById('consult-form');
    NSTD.clearFormErrors(form);

    const name = document.getElementById('consult-name').value.trim();
    const phone = document.getElementById('consult-phone').value.trim();
    const serviceId = document.getElementById('consult-service').value;
    const area = document.getElementById('consult-area').value.trim();
    const note = document.getElementById('consult-note').value.trim();

    let hasError = false;
    if (!name) { NSTD.setFieldError('consult-name', t('errNameRequired')); hasError = true; }
    if (!NSTD.isValidPhone(phone)) { NSTD.setFieldError('consult-phone', t('errPhoneInvalid')); hasError = true; }
    if (!area) { NSTD.setFieldError('consult-area', t('errAreaRequired')); hasError = true; }
    if (hasError) return;

    const optObj = (window.NSTD_DATA.CONSULT_OPTIONS || []).find(o => o.id === serviceId);
    const serviceLabel = optObj ? (optObj[state.lang] || optObj.vi) : serviceId;

    const code = 'TV' + Math.floor(100000 + Math.random() * 900000);
    state.lastConsultationText =
      `[${t('consultExportHeader')} #${code}]\n` +
      `• ${t('consultCustomerLabel')} ${name} (${phone})\n` +
      `• ${t('consultServiceShortLabel')} ${serviceLabel}\n` +
      `• ${t('consultAreaShortLabel')} ${area}` +
      (note ? `\n• ${t('consultNoteShortLabel')} ${note}` : '');

    document.getElementById('consult-summary-box').innerHTML = `
      <p><strong>${t('consultRefLabel')}</strong> <span class="price-mono text-forest-primary font-bold">#${code}</span></p>
      <p><strong>${t('consultCustomerLabel')}</strong> ${escapeHtml(name)} — <span class="price-mono">${escapeHtml(phone)}</span></p>
      <p><strong>${t('consultServiceShortLabel')}</strong> ${escapeHtml(serviceLabel)}</p>
      <p><strong>${t('consultAreaShortLabel')}</strong> ${escapeHtml(area)}</p>
      ${note ? `<p><strong>${t('consultNoteShortLabel')}</strong> ${escapeHtml(note)}</p>` : ''}
    `;

    form.classList.add('hidden');
    document.getElementById('consult-success').classList.remove('hidden');
    NSTD.showToast?.(t('msgRequestSuccess'));
  }

  function copyConsultToZalo() {
    NSTD.copyToClipboard(NSTD.getState().lastConsultationText);
    NSTD.showToast?.(NSTD.t('consultCopiedToast'));
    window.open(window.NSTD_DATA.SITE.zaloUrl, '_blank', 'noopener,noreferrer');
  }

  Object.assign(NSTD, {
    getConsultModalTemplate,
    openConsultModal,
    closeConsultModal,
    setAreaPreset,
    submitConsultation,
    copyConsultToZalo
  });
})(window.NSTD);
