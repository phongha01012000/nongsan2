// =============================================================================
// PRODUCT SECTION — SUMMARY (verified origin, lot code, tabular-nums price, CTA)
// =============================================================================

(function (NSTD) {
  function variantChipClass(active) {
    return active
      ? 'pd-variant-btn touch-target min-h-[44px] px-3.5 py-2.5 rounded-2xl border-2 border-[#2D6A4F] dark:border-[#95D4B3] bg-[#D8F3DC]/90 dark:bg-[#1E4D38] text-[#1B4332] dark:text-[#E8F0EA] font-bold text-left transition-all flex items-center justify-between gap-2.5 shadow-xs'
      : 'pd-variant-btn touch-target min-h-[44px] px-3.5 py-2.5 rounded-2xl border border-forest-primary/20 dark:border-white/20 glass-card-subtle text-forest-deep dark:text-[#E8F0EA] hover:border-forest-primary/50 font-medium text-left transition-all flex items-center justify-between gap-2.5';
  }

  NSTD.sections.product.variantChipClass = variantChipClass;

  NSTD.sections.product.summary = function (item, qty = 1, activeVariant = null) {
    const { tx, escapeHtml, formatVND, icon } = NSTD;
    const isService = item.type === 'service';
    const variant = isService ? null : (activeVariant || NSTD.resolveItemVariant(item));
    const displayPrice = isService ? item.priceLabel : formatVND(variant.price);
    const displayUnit = isService ? item.unit : variant.label;
    const hasVariants = !isService && Array.isArray(item.variants) && item.variants.length > 1;

    const certs = (item.certifications || []).map(c => `
      <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-pill text-xs font-semibold text-forest-deep">
        ${icon('check-circle', 'w-3.5 h-3.5 text-leaf-fresh shrink-0')}
        <span>${escapeHtml(c)}</span>
      </span>
    `).join('');

    const variantSelectorHtml = hasVariants ? `
      <div class="space-y-2.5">
        <p id="pd-variant-heading" class="text-xs font-bold uppercase tracking-wider text-body-ink opacity-75">${tx('pdVariantLabel')}</p>
        <div role="radiogroup" aria-labelledby="pd-variant-heading" class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          ${item.variants.map(v => {
            const isSelected = v.id === variant.id;
            return `
              <button
                type="button"
                role="radio"
                aria-checked="${isSelected ? 'true' : 'false'}"
                data-variant-id="${escapeHtml(v.id)}"
                onclick="ProductDetailPage.selectVariant('${escapeHtml(v.id)}')"
                class="${variantChipClass(isSelected)}"
              >
                <span class="flex items-center gap-2 min-w-0">
                  <span class="pd-variant-check ${isSelected ? '' : 'hidden'} text-forest-primary shrink-0">
                    ${icon('check-circle', 'w-4 h-4')}
                  </span>
                  <span class="text-xs sm:text-sm leading-snug text-forest-deep dark:text-[#E8F0EA]">${escapeHtml(v.label)}</span>
                </span>
                <span class="price-mono text-xs sm:text-sm font-bold text-forest-primary shrink-0">${formatVND(v.price)}</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    ` : '';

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
            <span id="pd-price-live" class="price-mono font-bold text-3xl sm:text-4xl text-forest-primary">
              ${escapeHtml(displayPrice)}
            </span>
            <span id="pd-unit-live" class="text-sm text-body-ink">/ ${escapeHtml(displayUnit)}</span>
            ${!isService ? `<span class="ml-auto px-2.5 py-1 rounded-full bg-[#D8F3DC] text-[#1B4332] text-xs font-bold">${tx('inStockBadge')}</span>` : ''}
          </div>

          ${variantSelectorHtml}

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

        ${NSTD.sections.product.purchasePanel(item, qty, variant)}
      </div>
    `;
  };
})(window.NSTD);
