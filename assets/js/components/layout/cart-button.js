// =============================================================================
// LAYOUT — CART BUTTON (44x44+ touch target, tabular-nums CTA Amber badge)
// =============================================================================

(function (NSTD) {
  NSTD.ui.cartButton = function (count = 0) {
    const { tx, icon } = NSTD;
    return `
      <button
        type="button" id="header-cart-btn" onclick="NSTD.openCart(this)" aria-label="${tx('cartLabel')}"
        class="touch-target relative inline-flex items-center gap-1.5 px-3 sm:px-4 min-h-[44px] rounded-full bg-forest-primary hover:bg-forest-deep text-white text-xs sm:text-sm font-semibold shadow-xs transition-colors shrink-0"
      >
        ${icon('cart', 'w-5 h-5', 1.9)}
        <span class="hidden sm:inline">${tx('cartLabel')}</span>
        <span id="cart-count-badge" class="price-mono min-w-[22px] h-[22px] px-1.5 rounded-full btn-cta-amber text-xs flex items-center justify-center">${count}</span>
      </button>
    `;
  };
})(window.NSTD);
