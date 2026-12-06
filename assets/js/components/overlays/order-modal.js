// =============================================================================
// OVERLAYS — ORDER CONFIRMATION / ZALO PREVIEW MODAL
// =============================================================================

(function (NSTD) {
  function getOrderModalTemplate() {
    const { tx, icon } = NSTD;
    const { zaloUrl } = window.NSTD_DATA.SITE;
    return `
      <div id="order-modal" class="fixed inset-0 z-[60] hidden items-center justify-center p-4 bg-forest-deep/65 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="order-modal-title">
        <div class="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-forest-primary/15 space-y-4">
          <div class="flex items-start justify-between gap-3">
            <div class="flex items-center gap-3">
              <div class="w-11 h-11 rounded-2xl bg-leaf-mist text-forest-primary flex items-center justify-center shrink-0">
                ${icon('tick', 'w-6 h-6', 2.2)}
              </div>
              <div>
                <h4 id="order-modal-title" class="font-serif font-bold text-lg text-forest-deep"></h4>
                <p id="order-modal-subtitle" class="text-xs text-forest-primary"></p>
              </div>
            </div>
            <button type="button" onclick="NSTD.closeOrderModal()" aria-label="${tx('ariaCloseOrder')}" class="text-gray-400 hover:text-forest-deep p-1">
              ${icon('close', 'w-5 h-5')}
            </button>
          </div>
          <pre id="order-modal-text" class="bg-cream-soft border border-forest-primary/10 rounded-2xl p-4 text-xs text-forest-deep whitespace-pre-wrap font-sans leading-relaxed max-h-64 overflow-y-auto"></pre>
          <div class="flex flex-col sm:flex-row gap-2.5">
            <button type="button" onclick="NSTD.copyOrderTextAgain()" class="flex-1 py-2.5 px-4 rounded-xl bg-forest-primary hover:bg-forest-deep text-white font-semibold text-sm transition-colors">${tx('orderCopyBtn')}</button>
            <a href="${zaloUrl}" target="_blank" rel="noopener noreferrer" class="flex-1 py-2.5 px-4 rounded-xl bg-[#0068FF] hover:bg-[#0055D4] text-white font-semibold text-sm text-center transition-colors">${tx('orderOpenZalo')}</a>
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
  }

  function closeOrderModal() {
    const modal = document.getElementById('order-modal');
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    NSTD.syncBodyScrollLock?.();
  }

  function copyOrderTextAgain() {
    NSTD.copyToClipboard(NSTD.getState().lastOrderText);
    NSTD.showToast?.(NSTD.t('orderCopiedAgainToast'));
  }

  Object.assign(NSTD, { getOrderModalTemplate, showOrderModal, closeOrderModal, copyOrderTextAgain });
})(window.NSTD);
