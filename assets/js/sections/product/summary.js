// =============================================================================
// PRODUCT SECTION — SUMMARY (origin, title, price, certifications, CTA)
// =============================================================================

(function (NSTD) {
  NSTD.sections.product.summary = function (item, qty = 1) {
    const { tx, escapeHtml, formatVND, icon } = NSTD;

    const certs = (item.certifications || []).map(c => `
      <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cream-soft border border-forest-primary/15 text-xs font-semibold text-forest-deep">
        ${icon('check-circle', 'w-3.5 h-3.5 text-leaf-fresh shrink-0')}
        ${escapeHtml(c)}
      </span>
    `).join('');

    return `
      <div class="lg:col-span-6 flex flex-col justify-between space-y-5">
        <div class="space-y-4">
          <div class="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-forest-primary bg-leaf-mist/60 px-3 py-1.5 rounded-full">
            ${icon('pin', 'w-4 h-4')}
            <span>${tx('pdOriginRegion')}: ${escapeHtml(item.regionLabel)}</span>
          </div>

          <h1 class="font-serif font-bold text-2xl sm:text-3xl lg:text-4xl text-forest-deep leading-tight">${escapeHtml(item.name)}</h1>

          <p class="text-sm text-forest-primary font-medium">${escapeHtml(item.originDetail)}</p>

          <div class="flex items-baseline gap-2.5 pb-4 border-b border-gray-100">
            <span class="font-extrabold text-3xl text-forest-primary">
              ${item.type === 'service' ? escapeHtml(item.priceLabel) : formatVND(item.price)}
            </span>
            <span class="text-sm text-gray-500">/ ${escapeHtml(item.unit)}</span>
          </div>

          ${item.ageRestricted ? `
            <div class="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-900 flex items-center gap-3">
              <span class="px-2.5 py-1 rounded-full bg-amber-500 text-white font-bold text-xs shrink-0">18+</span>
              <span>${tx('ageCardWarn')}</span>
            </div>
          ` : ''}

          <div>
            <p class="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">${tx('pdQualityCert')}</p>
            <div class="flex flex-wrap gap-2">${certs}</div>
          </div>

          <p class="text-sm sm:text-base text-body-ink leading-relaxed">${escapeHtml(item.shortDesc)}</p>
        </div>

        ${NSTD.sections.product.purchasePanel(item, qty)}
      </div>
    `;
  };
})(window.NSTD);
