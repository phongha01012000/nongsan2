// =============================================================================
// PRODUCT SECTION — SUMMARY (verified origin, lot code, tabular-nums price, CTA)
// =============================================================================

(function (NSTD) {
  NSTD.sections.product.summary = function (item, qty = 1) {
    const { tx, escapeHtml, formatVND, icon } = NSTD;

    const certs = (item.certifications || []).map(c => `
      <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-pill text-xs font-semibold text-forest-deep">
        ${icon('check-circle', 'w-3.5 h-3.5 text-leaf-fresh shrink-0')}
        <span>${escapeHtml(c)}</span>
      </span>
    `).join('');

    return `
      <div class="lg:col-span-6 flex flex-col justify-between space-y-5">
        <div class="space-y-4">
          <div class="flex flex-wrap items-center gap-2">
            <span class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider badge-leaf-green px-3 py-1.5 rounded-full">
              ${icon('pin', 'w-3.5 h-3.5')}
              <span>${escapeHtml(item.regionLabel)} • ${tx('verifiedOriginTag')}</span>
            </span>
            ${item.lotCode ? `<span class="price-mono text-xs px-3 py-1.5 rounded-full glass-pill text-forest-deep font-semibold">${tx('pdLotLabel')} ${escapeHtml(item.lotCode)}</span>` : ''}
          </div>

          <h1 class="type-headline-lg text-forest-deep">${escapeHtml(item.name)}</h1>

          <div class="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-forest-primary font-semibold">
            <span>${escapeHtml(item.originDetail)}</span>
            <span aria-hidden="true">•</span>
            <span class="inline-flex items-center gap-1 text-warning-aa">
              ${icon('star', 'w-4 h-4 text-[#D97706]')}
              <span class="price-mono">${item.rating || '4.9'} (${item.reviewCount || 45})</span>
            </span>
          </div>

          <div class="flex flex-wrap items-baseline gap-2.5 pb-4 border-b border-forest-primary/15">
            <span class="price-mono font-bold text-3xl sm:text-4xl text-forest-primary">
              ${item.type === 'service' ? escapeHtml(item.priceLabel) : formatVND(item.price)}
            </span>
            <span class="text-sm text-body-ink">/ ${escapeHtml(item.unit)}</span>
            ${item.type !== 'service' ? `<span class="ml-auto px-2.5 py-1 rounded-full bg-[#D8F3DC] text-[#1B4332] text-xs font-bold">${tx('inStockBadge')}</span>` : ''}
          </div>

          ${item.ageRestricted ? `
            <div class="p-3.5 rounded-2xl warning-surface text-xs sm:text-sm flex items-center gap-3">
              <span class="px-2.5 py-1 rounded-full bg-[#B45309] text-white font-bold text-xs shrink-0">18+</span>
              <span class="font-semibold">${tx('ageCardWarn')}</span>
            </div>
          ` : ''}

          <div>
            <p class="text-xs font-bold uppercase tracking-wider text-body-ink opacity-75 mb-2">${tx('pdQualityCert')}</p>
            <div class="flex flex-wrap gap-2">${certs}</div>
          </div>

          <p class="text-sm sm:text-base text-body-ink leading-relaxed">${escapeHtml(item.shortDesc)}</p>
        </div>

        ${NSTD.sections.product.purchasePanel(item, qty)}
      </div>
    `;
  };
})(window.NSTD);
