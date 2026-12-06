// =============================================================================
// PRODUCT SECTION — PHOTO GALLERY (main photo + thumbnail strip)
// =============================================================================

(function (NSTD) {
  // Thumbnail class strings shared with the page controller (active / inactive)
  NSTD.sections.product.thumbClass = (active) =>
    `pd-thumb-btn relative aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all ${active
      ? 'border-forest-primary ring-2 ring-leaf-fresh/40'
      : 'border-transparent hover:border-leaf-fresh/70 opacity-75 hover:opacity-100'}`;

  NSTD.sections.product.getGallery = (item) =>
    item.gallery && item.gallery.length ? item.gallery : [item.image];

  NSTD.sections.product.gallery = function (item, activeIdx = 0) {
    const { tx, escapeHtml } = NSTD;
    const P = NSTD.sections.product;
    const gallery = P.getGallery(item);

    return `
      <div class="lg:col-span-6 space-y-4">
        <div class="relative aspect-[4/3] rounded-2xl overflow-hidden bg-cream-soft border border-forest-primary/10">
          <img id="pd-main-photo" src="${escapeHtml(gallery[activeIdx])}" alt="${escapeHtml(item.name)}" onerror="NSTD.handleImgError(this)" class="w-full h-full object-cover transition-all duration-300" />
          <div class="absolute top-4 left-4 flex flex-wrap gap-2">
            <span class="px-3.5 py-1.5 rounded-full bg-forest-primary/92 text-white text-xs font-semibold shadow-sm">${escapeHtml(item.badge)}</span>
            ${item.ageRestricted ? `<span class="px-3 py-1.5 rounded-full bg-amber-500 text-white text-xs font-extrabold shadow-sm">18+</span>` : ''}
          </div>
        </div>

        <div>
          <div class="grid grid-cols-3 gap-3">
            ${gallery.map((src, i) => `
              <button type="button" onclick="ProductDetailPage.selectGalleryImage(${i})" class="${P.thumbClass(i === activeIdx)}">
                <img src="${escapeHtml(src)}" alt="${escapeHtml(item.name)} - ${i + 1}" onerror="NSTD.handleImgError(this)" class="w-full h-full object-cover" />
              </button>
            `).join('')}
          </div>
          <p class="text-xs text-gray-400 mt-2 text-center">${tx('pdGalleryHint')}</p>
        </div>
      </div>
    `;
  };
})(window.NSTD);
