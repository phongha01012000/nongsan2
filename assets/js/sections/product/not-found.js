// =============================================================================
// PRODUCT SECTION — "PRODUCT NOT FOUND" GLASS EMPTY STATE
// =============================================================================

(function (NSTD) {
  NSTD.sections.product.notFound = function () {
    const { tx } = NSTD;
    return `
      <div class="glass-card rounded-3xl p-10 sm:p-14 text-center">
        <h1 class="type-headline-lg text-forest-deep mb-2">${tx('pdNotFoundTitle')}</h1>
        <p class="text-sm sm:text-base text-body-ink mb-6">${tx('pdNotFoundDesc')}</p>
        <a href="san-pham.html" class="touch-target inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#2D6A4F] hover:bg-[#1B4332] text-white font-semibold text-sm transition-colors no-underline">${tx('pdBackBtn')}</a>
      </div>
    `;
  };
})(window.NSTD);
