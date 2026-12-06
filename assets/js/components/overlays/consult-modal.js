// =============================================================================
// NÔNG SẢN TÚ ĐỨC — TECHNICAL CONSULTATION BOOKING MODAL COMPONENT
// =============================================================================

window.NSTD = window.NSTD || {};

(function (NSTD) {
  function getConsultModalTemplate() {
    const state = NSTD.getState();
    const { t, escapeHtml } = NSTD;
    const { CONSULT_OPTIONS, AREA_PRESETS } = window.NSTD_DATA;

    const consultOptionsHtml = (CONSULT_OPTIONS || [])
      .map(opt => `<option value="${escapeHtml(opt.id)}">${escapeHtml(opt[state.lang] || opt.vi)}</option>`)
      .join('');

    const areaPresets = (AREA_PRESETS && AREA_PRESETS[state.lang]) || AREA_PRESETS.vi || [];
    const prefName = state.currentUser?.name || '';
    const prefPhone = state.currentUser?.phone || '';

    return `
      <div id="consult-modal" class="fixed inset-0 z-50 hidden items-center justify-center p-4 bg-forest-deep/60 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="consult-modal-title">
        <div class="bg-white rounded-3xl max-w-lg w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-forest-primary/15 relative">
          <div class="bg-forest-primary text-white px-6 py-5 rounded-t-3xl flex items-start justify-between gap-4">
            <div>
              <span class="inline-block text-[11px] font-bold uppercase tracking-widest text-leaf-mist mb-1">${t('consultTag')}</span>
              <h3 id="consult-modal-title" class="font-serif font-bold text-xl">${t('consultTitle')}</h3>
              <p class="text-xs text-white/85 mt-1">${t('consultSub')}</p>
            </div>
            <button type="button" onclick="NSTD.closeConsultModal()" aria-label="${escapeHtml(t('ariaCloseModal'))}" class="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center shrink-0 transition-colors">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
          </div>

          <form id="consult-form" onsubmit="NSTD.submitConsultation(event)" class="p-6 space-y-4">
            <div>
              <label for="consult-name" class="block text-sm font-semibold text-forest-deep mb-1.5">${t('consultName')} <span class="text-red-500">*</span></label>
              <input id="consult-name" name="name" type="text" required value="${escapeHtml(prefName)}" placeholder="${escapeHtml(t('authFullNamePh'))}" class="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-forest-primary focus:ring-2 focus:ring-leaf-fresh/25 focus:outline-none text-sm" />
            </div>
            <div>
              <label for="consult-phone" class="block text-sm font-semibold text-forest-deep mb-1.5">${t('consultPhone')} <span class="text-red-500">*</span></label>
              <input id="consult-phone" name="phone" type="tel" required value="${escapeHtml(prefPhone)}" placeholder="${escapeHtml(t('authPhonePh'))}" class="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-forest-primary focus:ring-2 focus:ring-leaf-fresh/25 focus:outline-none text-sm" />
            </div>
            <div>
              <label for="consult-service" class="block text-sm font-semibold text-forest-deep mb-1.5">${t('consultService')} <span class="text-red-500">*</span></label>
              <select id="consult-service" name="service" required class="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-forest-primary focus:ring-2 focus:ring-leaf-fresh/25 focus:outline-none text-sm bg-white">
                ${consultOptionsHtml}
              </select>
            </div>
            <div>
              <label for="consult-area" class="block text-sm font-semibold text-forest-deep mb-1.5">${t('consultArea')} <span class="text-red-500">*</span></label>
              <input id="consult-area" name="area" type="text" required placeholder="${escapeHtml(t('consultAreaPh'))}" class="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-forest-primary focus:ring-2 focus:ring-leaf-fresh/25 focus:outline-none text-sm" />
              <div class="flex flex-wrap gap-1.5 mt-2">
                ${areaPresets.map((preset, idx) => `<button type="button" onclick="NSTD.setAreaPreset(${idx})" class="px-2.5 py-1 rounded-lg bg-cream-soft hover:bg-leaf-mist text-xs text-forest-deep font-medium transition-colors">${escapeHtml(preset)}</button>`).join('')}
              </div>
            </div>
            <div>
              <label for="consult-note" class="block text-sm font-semibold text-forest-deep mb-1.5">${t('consultNote')} <span class="text-gray-400 font-normal">${t('consultOptional')}</span></label>
              <textarea id="consult-note" name="note" rows="2" placeholder="${escapeHtml(t('consultNotePh'))}" class="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-forest-primary focus:ring-2 focus:ring-leaf-fresh/25 focus:outline-none text-sm resize-none"></textarea>
            </div>
            <button type="submit" class="w-full py-3.5 rounded-xl bg-cta-warm hover:bg-cta-hover text-forest-deep font-bold text-sm shadow-sm transition-colors">${t('consultSubmit')}</button>
          </form>

          <div id="consult-success" class="hidden p-6 text-center space-y-4">
            <div class="w-14 h-14 rounded-full bg-leaf-mist text-forest-primary mx-auto flex items-center justify-center">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5"/></svg>
            </div>
            <div>
              <h4 class="font-serif font-bold text-xl text-forest-deep mb-1">${t('consultSuccessTitle')}</h4>
              <p class="text-sm text-body-ink/85">${t('consultSuccessDesc')}</p>
            </div>
            <div id="consult-summary-box" class="text-left bg-cream-soft rounded-2xl p-4 text-xs sm:text-sm space-y-1.5 border border-forest-primary/10"></div>
            <div class="flex flex-col sm:flex-row gap-2.5 pt-2">
              <button type="button" onclick="NSTD.copyConsultToZalo()" class="flex-1 py-2.5 px-4 rounded-xl bg-[#0068FF] hover:bg-[#0055D4] text-white font-semibold text-sm transition-colors">${t('consultCopyZalo')}</button>
              <button type="button" onclick="NSTD.closeConsultModal()" class="flex-1 py-2.5 px-4 rounded-xl bg-forest-primary hover:bg-forest-deep text-white font-semibold text-sm transition-colors">${t('consultDone')}</button>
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
      return (
        viNorm === targetNorm ||
        enNorm === targetNorm ||
        viNorm.includes(targetNorm.slice(0, 14)) ||
        enNorm.includes(targetNorm.slice(0, 14))
      );
    });
    return byLabel ? byLabel.id : null;
  }

  function openConsultModal(preselectedService = '') {
    const modal = document.getElementById('consult-modal');
    const form = document.getElementById('consult-form');
    const success = document.getElementById('consult-success');
    if (!modal || !form || !success) return;

    form.classList.remove('hidden');
    success.classList.add('hidden');
    NSTD.syncUserFields?.();

    const matchedId = resolveConsultOptionId(preselectedService);
    const select = document.getElementById('consult-service');
    if (select && matchedId) {
      select.value = matchedId;
    }

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    NSTD.syncBodyScrollLock?.();
  }

  function closeConsultModal() {
    const modal = document.getElementById('consult-modal');
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    NSTD.syncBodyScrollLock?.();
  }

  function setAreaPreset(indexOrText) {
    const el = document.getElementById('consult-area');
    if (!el) return;
    const lang = NSTD.getState().lang;
    const presets = (window.NSTD_DATA.AREA_PRESETS && window.NSTD_DATA.AREA_PRESETS[lang]) || [];
    el.value = typeof indexOrText === 'number' ? (presets[indexOrText] || '') : String(indexOrText);
  }

  function submitConsultation(e) {
    e.preventDefault();
    const state = NSTD.getState();
    const { t, escapeHtml } = NSTD;

    const name = document.getElementById('consult-name').value.trim();
    const phone = document.getElementById('consult-phone').value.trim();
    const serviceId = document.getElementById('consult-service').value;
    const area = document.getElementById('consult-area').value.trim();
    const note = document.getElementById('consult-note').value.trim();

    if (!name || !phone || !area) {
      NSTD.showToast?.(t('authErrEmpty'), 'warning');
      return;
    }

    const optObj = (window.NSTD_DATA.CONSULT_OPTIONS || []).find(o => o.id === serviceId);
    const serviceLabel = optObj ? (optObj[state.lang] || optObj.vi) : serviceId;

    const code = 'TV' + Math.floor(100000 + Math.random() * 900000);
    state.lastConsultationText =
      `[${t('consultExportHeader')} #${code}]\n` +
      `• ${t('consultCustomerLabel')} ${name}\n` +
      `• ${t('consultPhone')}: ${phone}\n` +
      `• ${t('consultServiceShortLabel')} ${serviceLabel}\n` +
      `• ${t('consultAreaShortLabel')} ${area}` +
      (note ? `\n• ${t('consultNoteShortLabel')} ${note}` : '');

    document.getElementById('consult-summary-box').innerHTML = `
      <p><strong class="text-forest-deep">${t('consultRefLabel')}</strong> <span class="font-bold text-forest-primary">${code}</span></p>
      <p><strong class="text-forest-deep">${t('consultCustomerLabel')}</strong> ${escapeHtml(name)} (${escapeHtml(phone)})</p>
      <p><strong class="text-forest-deep">${t('consultServiceShortLabel')}</strong> ${escapeHtml(serviceLabel)}</p>
      <p><strong class="text-forest-deep">${t('consultAreaShortLabel')}</strong> ${escapeHtml(area)}</p>
      ${note ? `<p><strong class="text-forest-deep">${t('consultNoteShortLabel')}</strong> ${escapeHtml(note)}</p>` : ''}
    `;

    document.getElementById('consult-form').classList.add('hidden');
    document.getElementById('consult-success').classList.remove('hidden');
    document.getElementById('consult-form').reset();
    NSTD.showToast?.(t('consultSuccessTitle'));
  }

  function copyConsultToZalo() {
    NSTD.copyToClipboard(NSTD.getState().lastConsultationText);
    NSTD.showToast?.(NSTD.t('consultCopiedToast'));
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
