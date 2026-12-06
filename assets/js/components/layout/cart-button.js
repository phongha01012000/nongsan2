// =============================================================================
// LAYOUT — CART BUTTON (header badge)
// =============================================================================

(function (NSTD) {
  NSTD.ui.cartButton = function (count = 0) {
    const { tx, icon } = NSTD;
    return `
      <button
        type="button" onclick="NSTD.openCart()" aria-label="${tx('cartLabel')}"
        class="relative inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-full bg-forest-primary hover:bg-forest-deep text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors shrink-0"
      >
        ${icon('cart', 'w-4 h-4 sm:w-5 sm:h-5', 1.9)}
        <span class="hidden md:inline">${tx('cartLabel')}</span>
        <span id="cart-count-badge" class="min-w-[20px] h-5 px-1.5 rounded-full bg-cta-warm text-forest-deep text-xs font-bold flex items-center justify-center">${count}</span>
      </button>
    `;
  };
})(window.NSTD);
