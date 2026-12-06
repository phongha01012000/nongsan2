// =============================================================================
// PRODUCT SECTION — PURCHASE PANEL (cart actions for products, booking for services)
// =============================================================================

(function (NSTD) {
  NSTD.sections.product.purchasePanel = function (item, qty = 1) {
    const { tx, escapeHtml, formatVND, icon } = NSTD;
    const id = escapeHtml(item.id);

    if (item.type === 'service') {
      return `
        <div class="flex flex-col sm:flex-row gap-3 pt-2">
          <button type="button" onclick="NSTD.openConsultModal('${id}')"
            class="flex-1 py-3.5 px-6 rounded-xl bg-cta-warm hover:bg-cta-hover text-forest-deep font-bold text-sm sm:text-base shadow-sm transition-colors">
            ${tx('pdBookService')}
          </button>
          <a href="contact.html"
            class="flex-1 py-3.5 px-6 rounded-xl bg-forest-primary hover:bg-forest-deep text-white font-semibold text-sm sm:text-base text-center shadow-sm transition-colors">
            ${tx('pdCallExpert')}
          </a>
        </div>
      `;
    }

    return `
      <div class="space-y-4 pt-2">
        <div class="flex flex-wrap items-center justify-between gap-4 bg-cream-soft rounded-2xl p-4 border border-forest-primary/10">
          <div class="flex items-center gap-3">
            <span class="text-sm font-semibold text-forest-deep">${tx('pdQtyLabel')}:</span>
            <div class="inline-flex items-center border border-forest-primary/20 rounded-xl bg-white p-1">
              <button type="button" onclick="ProductDetailPage.adjustQty(-1)" aria-label="${tx('ariaQtyDec')}" class="w-9 h-9 rounded-lg hover:bg-cream-soft text-forest-deep font-bold text-base flex items-center justify-center">−</button>
              <span id="pd-qty-val" class="w-10 text-center font-bold text-forest-deep text-sm">${qty}</span>
              <button type="button" onclick="ProductDetailPage.adjustQty(1)" aria-label="${tx('ariaQtyInc')}" class="w-9 h-9 rounded-lg hover:bg-cream-soft text-forest-deep font-bold text-base flex items-center justify-center">+</button>
            </div>
          </div>
          <div class="text-right">
            <span class="block text-[11px] uppercase tracking-wider text-gray-500 font-semibold">${tx('cartSubtotal')}</span>
            <span id="pd-subtotal-live" class="font-extrabold text-xl text-forest-primary">${formatVND(item.price * qty)}</span>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button type="button" onclick="NSTD.addToCart('${id}', ProductDetailPage.getQty(), false)"
            class="py-3.5 px-6 rounded-xl bg-cta-warm hover:bg-cta-hover text-forest-deep font-bold text-sm sm:text-base shadow-sm transition-all active:scale-[0.98] flex items-center justify-center gap-2">
            ${icon('plus', 'w-5 h-5', 2.2)}
            <span>${tx('pdAddCart')}</span>
          </button>
          <button type="button" onclick="NSTD.addToCart('${id}', ProductDetailPage.getQty(), true)"
            class="py-3.5 px-6 rounded-xl bg-forest-primary hover:bg-forest-deep text-white font-bold text-sm sm:text-base shadow-sm transition-all active:scale-[0.98]">
            ${tx('pdBuyNow')}
          </button>
        </div>
      </div>
    `;
  };
})(window.NSTD);
