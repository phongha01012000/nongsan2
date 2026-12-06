// =============================================================================
// PRODUCT SECTION — PURCHASE PANEL (44x44 Qty Selector, Add to Cart & Checkout)
// =============================================================================

(function (NSTD) {
  NSTD.sections.product.purchasePanel = function (item, qty = 1, activeVariant = null) {
    const { tx, escapeHtml, formatVND, icon } = NSTD;
    const id = escapeHtml(item.id);
    const unitPrice = activeVariant ? activeVariant.price : item.price;

    if (item.type === 'service') {
      return `
        <div class="flex flex-col sm:flex-row gap-3 pt-2">
          <button type="button" onclick="NSTD.openConsultModal('${id}', this)"
            class="touch-target flex-1 py-3.5 px-6 rounded-xl btn-cta-amber text-sm sm:text-base shadow-xs">
            ${tx('pdBookService')}
          </button>
          <a href="contact.html"
            class="touch-target flex-1 inline-flex items-center justify-center py-3.5 px-6 rounded-xl bg-[#2D6A4F] hover:bg-[#1B4332] text-white font-semibold text-sm sm:text-base text-center shadow-xs transition-colors no-underline">
            ${tx('pdCallExpert')}
          </a>
        </div>
      `;
    }

    return `
      <div class="space-y-4 pt-2">
        <div class="flex flex-wrap items-center justify-between gap-4 glass-card-subtle rounded-2xl p-4">
          <div class="flex items-center gap-3">
            <span class="text-sm font-semibold text-forest-deep">${tx('pdQtyLabel')}:</span>
            <div class="inline-flex items-center rounded-xl glass-pill p-1">
              <button type="button" onclick="ProductDetailPage.adjustQty(-1)" aria-label="${tx('ariaQtyDec')}" class="touch-target w-11 h-11 rounded-lg hover:bg-forest-primary/10 text-forest-deep font-bold text-lg flex items-center justify-center">−</button>
              <span id="pd-qty-val" class="price-mono w-11 text-center font-bold text-forest-deep text-base">${qty}</span>
              <button type="button" onclick="ProductDetailPage.adjustQty(1)" aria-label="${tx('ariaQtyInc')}" class="touch-target w-11 h-11 rounded-lg hover:bg-forest-primary/10 text-forest-deep font-bold text-lg flex items-center justify-center">+</button>
            </div>
          </div>
          <div class="text-right">
            <span class="block text-[11px] uppercase tracking-wider text-body-ink opacity-75 font-semibold">${tx('cartSubtotal')}</span>
            <span id="pd-subtotal-live" class="price-mono font-bold text-xl text-forest-primary">${formatVND(unitPrice * qty)}</span>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button type="button" onclick="NSTD.addToCart('${id}', ProductDetailPage.getQty(), false, ProductDetailPage.getSelectedVariantId())"
            class="touch-target py-3.5 px-6 rounded-xl btn-cta-amber text-sm sm:text-base shadow-xs active:scale-[0.98] flex items-center justify-center gap-2">
            ${icon('plus', 'w-5 h-5', 2.2)}
            <span>${tx('pdAddCart')}</span>
          </button>
          <button type="button" onclick="NSTD.addToCart('${id}', ProductDetailPage.getQty(), true, ProductDetailPage.getSelectedVariantId())"
            class="touch-target py-3.5 px-6 rounded-xl bg-[#2D6A4F] hover:bg-[#1B4332] text-white font-bold text-sm sm:text-base shadow-xs transition-all active:scale-[0.98]">
            ${tx('pdBuyNow')}
          </button>
        </div>
      </div>
    `;
  };
})(window.NSTD);
