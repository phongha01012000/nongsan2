// =============================================================================
// PRODUCT SECTION — BREADCRUMB / BACK BAR
// =============================================================================

(function (NSTD) {
  NSTD.sections.product.breadcrumb = function (item) {
    const { tx, escapeHtml, icon } = NSTD;

    const backButton = `
      <a href="index.html" class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-leaf-mist/50 border border-forest-primary/15 text-sm font-semibold text-forest-deep transition-colors shadow-xs">
        ${icon('arrow-left', 'w-4 h-4 text-forest-primary', 2.2)}
        <span>${tx('pdBackBtn')}</span>
      </a>
    `;
    if (!item) return backButton;

    return `
      ${backButton}
      <nav aria-label="Breadcrumb" class="flex items-center gap-2 text-xs sm:text-sm text-gray-500">
        <a href="index.html" class="hover:text-forest-primary">${tx('pdBreadcrumbHome')}</a>
        <span>/</span>
        <a href="index.html?tab=${encodeURIComponent(item.categories[0])}" class="hover:text-forest-primary">${tx('pdBreadcrumbCatalog')}</a>
        <span>/</span>
        <span class="text-forest-deep font-semibold truncate max-w-[200px] sm:max-w-xs">${escapeHtml(item.name)}</span>
      </nav>
    `;
  };
})(window.NSTD);
