// =============================================================================
// PRODUCT SECTION — PHOTO GALLERY (1:1 primary + 4:5 secondary thumbnails)
// =============================================================================

(function (NSTD) {
  NSTD.sections.product.thumbClass = (active) =>
    `pd-thumb-btn touch-target relative aspect-[4/5] rounded-2xl overflow-hidden border-2 transition-all ${active
      ? 'border-[#2D6A4F] ring-2 ring-[#52B788]/45 opacity-100'
      : 'border-transparent hover:border-[#52B788]/70 opacity-75 hover:opacity-100'}`;

  NSTD.sections.product.getGallery = (item) =>
    item.gallery && item.gallery.length ? item.gallery : [item.image];

  NSTD.sections.product.gallery = function (item, activeIdx = 0) {
    const { tx, escapeHtml } = NSTD;
    const P = NSTD.sections.product;
    const gallery = P.getGallery(item);

    return `
      <div class="lg:col-span-6 space-y-4">
        <div class="relative aspect-square rounded-2xl overflow-hidden bg-cream-soft border border-forest-primary/15 shadow-xs">
          <img id="pd-main-photo" src="${escapeHtml(gallery[activeIdx])}" alt="${escapeHtml(item.name)}" fetchpriority="high" onerror="NSTD.handleImgError(this)" class="w-full h-full object-cover transition-all duration-300" />
          <div class="absolute top-4 left-4 right-4 flex flex-wrap items-start justify-between gap-2 pointer-events-none">
            <span class="px-3.5 py-1.5 rounded-full bg-[#2D6A4F]/92 text-white text-xs font-semibold shadow-xs">${escapeHtml(item.badge)}</span>
            ${item.ageRestricted ? `<span class="px-3 py-1.5 rounded-full bg-[#B45309] text-white text-xs font-bold shadow-xs">${tx('ageBadgeText')}</span>` : ''}
          </div>
        </div>

        <div>
          <div class="grid grid-cols-3 gap-3 max-w-sm">
            ${gallery.map((src, i) => `
              <button type="button" onclick="ProductDetailPage.selectGalleryImage(${i})" class="${P.thumbClass(i === activeIdx)}">
                <img src="${escapeHtml(src)}" alt="${escapeHtml(item.name)} - ${i + 1}" loading="lazy" onerror="NSTD.handleImgError(this)" class="w-full h-full object-cover" />
              </button>
            `).join('')}
          </div>
          <p class="text-xs text-body-ink opacity-75 mt-2">${tx('pdGalleryHint')}</p>
        </div>
      </div>
    `;
  };
})(window.NSTD);
