// =============================================================================
// HOME SECTION 03 — FEATURED SEASONAL PRODUCTS (4-Column Adaptive Grid)
// =============================================================================

(function (NSTD) {
  NSTD.sections.home.featured = function () {
    const { tx, icon, ui } = NSTD;
    const featuredItems = (window.NSTD_DATA.CATALOG || [])
      .filter(i => i.type === 'product' && i.featured)
      .slice(0, 4)
      .map(NSTD.getLocalizedItem);

    const actionHtml = `
      <a href="products.html" class="touch-target inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-card-subtle text-forest-primary hover:text-forest-deep text-sm font-bold transition-colors no-underline">
        <span>${tx('featViewAll')}</span>
        ${icon('arrow-right', 'w-4 h-4', 2.2)}
      </a>
    `;

    const content = `
      ${ui.sectionHeader({
        eyebrow: tx('featEyebrow'),
        title: tx('featTitle'),
        description: tx('featDesc'),
        actionHtml
      })}
      <div class="nstd-product-grid-4">
        ${featuredItems.map((item, idx) => NSTD.renderCatalogCard(item, idx)).join('')}
      </div>
    `;

    return ui.layeredSection({
      id: 'san-pham-noi-bat',
      bgImage: window.NSTD_DATA.BACKGROUNDS.regionTayNguyen,
      scrimClass: 'scrim-light-glass',
      content
    });
  };
})(window.NSTD);
