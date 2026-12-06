// =============================================================================
// PRODUCT SECTION — "PRODUCT NOT FOUND" STATE
// =============================================================================

(function (NSTD) {
  NSTD.sections.product.notFound = function () {
    const { tx } = NSTD;
    return `
      <div class="bg-white rounded-3xl p-12 text-center border border-forest-primary/10 shadow-card">
        <h1 class="font-serif font-bold text-2xl text-forest-deep mb-2">${tx('pdNotFoundTitle')}</h1>
        <p class="text-sm text-body-ink/80 mb-6">${tx('pdNotFoundDesc')}</p>
        <a href="index.html" class="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-forest-primary hover:bg-forest-deep text-white font-semibold text-sm transition-colors">${tx('pdBackBtn')}</a>
      </div>
    `;
  };
})(window.NSTD);
