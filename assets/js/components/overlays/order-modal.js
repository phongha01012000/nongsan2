// =============================================================================
// OVERLAYS — ELEVATED GLASS ORDER CONFIRMATION / ZALO PREVIEW MODAL
// =============================================================================

(function (NSTD) {
  function getOrderModalTemplate() {
    const { tx, icon } = NSTD;
    const { zaloUrl } = window.NSTD_DATA.SITE;
    return `
      <div id="order-modal" class="fixed inset-0 z-[60] hidden items-center justify-center p-4 bg-[#111814]/65 backdrop-blur-xs" role="dialog" aria-modal="true" aria-labelledby="order-modal-title">
        <div class="glass-modal rounded-3xl max-w-md w-full p-6 space-y-4">
          <div class="flex items-start justify-between gap-3">
            <div class="flex items-center gap-3">
              <div class="w-11 h-11 rounded-2xl bg-[#D8F3DC] text-[#1B4332] flex items-center justify-center shrink-0">
                ${icon('tick', 'w-6 h-6', 2.3)}
              </div>
              <div>
                <h4 id="order-modal-title" class="font-display font-bold text-xl text-forest-deep"></h4>
                <p id="order-modal-subtitle" class="text-xs text-forest-primary font-medium"></p>
              </div>
            </div>
            <button type="button" onclick="NSTD.closeOrderModal()" aria-label="${tx('ariaCloseOrder')}" class="touch-target w-10 h-10 rounded-full glass-pill flex items-center justify-center text-forest-deep">
              ${icon('close', 'w-5 h-5')}
            </button>
          </div>
          <pre id="order-modal-text" class="glass-card-subtle rounded-2xl p-4 text-xs text-forest-deep whitespace-pre-wrap price-mono leading-relaxed max-h-64 overflow-y-auto"></pre>
          <div class="flex flex-col sm:flex-row gap-2.5">
            <button type="button" onclick="NSTD.copyOrderTextAgain()" class="touch-target flex-1 py-2.5 px-4 rounded-xl bg-[#2D6A4F] hover:bg-[#1B4332] text-white font-semibold text-sm transition-colors">${tx('orderCopyBtn')}</button>
            <a href="${zaloUrl}" target="_blank" rel="noopener noreferrer" class="touch-target flex-1 inline-flex items-center justify-center py-2.5 px-4 rounded-xl btn-cta-amber text-sm text-center no-underline">${tx('orderOpenZalo')}</a>
          </div>
        </div>
      </div>
    `;
  }

  function showOrderModal(title, subtitle, text) {
    const modal = document.getElementById('order-modal');
    if (!modal) return;
    document.getElementById('order-modal-title').textContent = title;
    document.getElementById('order-modal-subtitle').textContent = subtitle;
    document.getElementById('order-modal-text').textContent = text;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    NSTD.syncBodyScrollLock?.();
    NSTD.focusFirstInteractive?.(modal);
  }

  function closeOrderModal() {
    const modal = document.getElementById('order-modal');
    if (!modal || modal.classList.contains('hidden')) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    NSTD.syncBodyScrollLock?.();
    NSTD.restoreTriggerFocus?.();
  }

  function copyOrderTextAgain() {
    NSTD.copyToClipboard(NSTD.getState().lastOrderText);
    NSTD.showToast?.(NSTD.t('orderCopiedAgainToast'));
  }

  Object.assign(NSTD, { getOrderModalTemplate, showOrderModal, closeOrderModal, copyOrderTextAgain });
})(window.NSTD);
