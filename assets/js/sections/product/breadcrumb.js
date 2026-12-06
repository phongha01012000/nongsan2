// =============================================================================
// PRODUCT SECTION — BREADCRUMB / BACK BAR
// =============================================================================

(function (NSTD) {
  NSTD.sections.product.breadcrumb = function (item) {
    const { t, tx, icon, ui } = NSTD;

    const backButton = `
      <a href="products.html" class="touch-target inline-flex items-center gap-2 px-4 py-2 rounded-full glass-pill text-sm font-semibold text-forest-deep hover:text-forest-primary transition-colors no-underline">
        ${icon('arrow-left', 'w-4 h-4 text-forest-primary', 2.2)}
        <span>${tx('pdBackBtn')}</span>
      </a>
    `;
    if (!item) return backButton;

    const trail = [
      { label: t('pdBreadcrumbHome'), href: 'index.html' },
      { label: t('pdBreadcrumbCatalog'), href: `products.html?tab=${encodeURIComponent(item.categories[0])}` },
      { label: item.name }
    ];

    return `
      ${backButton}
      ${ui.breadcrumb(trail, false)}
    `;
  };
})(window.NSTD);
