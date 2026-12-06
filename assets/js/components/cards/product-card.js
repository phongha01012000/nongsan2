// =============================================================================
// NÔNG SẢN TÚ ĐỨC — REUSABLE GLASSMORPHISM PRODUCT & SERVICE CARD COMPONENT
// Supports 2-column mobile (360px+), crisp unblurred photos, tabular-nums VND
// =============================================================================

window.NSTD = window.NSTD || {};

(function (NSTD) {
  function renderCatalogCard(item, index = 0) {
    const { t, tx, escapeHtml, formatVND, icon } = NSTD;
    const delay = Math.min(index * 45, 225);
    const detailUrl = `product-detail.html?id=${encodeURIComponent(item.id)}`;

    if (item.type === 'service') {
      const highlightsHtml = (item.highlights || [])
        .map(h => `
          <li class="flex items-start gap-2 text-xs sm:text-sm text-body-ink">
            ${icon('check-circle', 'w-4 h-4 text-leaf-fresh shrink-0 mt-0.5')}
            <span>${escapeHtml(h)}</span>
          </li>
        `)
        .join('');

      return `
        <article style="animation-delay:${delay}ms" class="card-enter col-span-2 md:col-span-1 group glass-card glass-card-interactive rounded-2xl overflow-hidden flex flex-col">
          <a href="${detailUrl}" class="block relative aspect-[3/2] overflow-hidden bg-cream-soft">
            <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" loading="lazy" onerror="NSTD.handleImgError(this)" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <div class="absolute top-3 left-3 flex flex-wrap gap-1.5">
              <span class="px-3 py-1 rounded-full bg-[#1B4332]/90 text-white text-xs font-semibold">${escapeHtml(item.badge)}</span>
            </div>
            <span class="absolute bottom-3 right-3 px-2.5 py-1 rounded-full badge-leaf-green text-xs shadow-xs">${tx('serviceTagChip')}</span>
          </a>

          <div class="p-4 sm:p-5 flex-1 flex flex-col">
            <div class="flex items-center justify-between gap-2 text-xs text-forest-primary font-semibold mb-1.5">
              <span class="inline-flex items-center gap-1">${icon('pin', 'w-3.5 h-3.5')}${escapeHtml(item.regionLabel)}</span>
              <span class="price-mono text-[11px] opacity-80">${escapeHtml(item.lotCode || '')}</span>
            </div>
            <h3 class="font-display font-bold text-lg sm:text-xl text-forest-deep group-hover:text-forest-primary transition-colors mb-2 leading-snug">
              <a href="${detailUrl}" class="no-underline">${escapeHtml(item.name)}</a>
            </h3>
            <p class="text-xs sm:text-sm text-body-ink leading-relaxed mb-4">${escapeHtml(item.shortDesc)}</p>

            <ul class="space-y-1.5 mb-5 pt-3 border-t border-forest-primary/12">${highlightsHtml}</ul>

            <div class="mt-auto pt-3 border-t border-forest-primary/12 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span class="block text-[11px] uppercase tracking-wider text-body-ink opacity-75 font-semibold">${tx('servicePriceTag')}</span>
                <span class="price-mono font-bold text-base text-forest-primary">${escapeHtml(item.priceLabel)}</span>
              </div>
              <button
                type="button"
                onclick="NSTD.openConsultModal('${escapeHtml(item.id)}', this)"
                class="touch-target px-4 py-2.5 rounded-xl btn-cta-amber text-xs sm:text-sm shadow-xs shrink-0"
              >
                ${tx('btnBookConsult')}
              </button>
            </div>
          </div>
        </article>
      `;
    }

    const defaultVariant = NSTD.getDefaultVariant ? NSTD.getDefaultVariant(item) : { id: 'default', price: item.price, label: item.unit };
    const variantCount = Array.isArray(item.variants) ? item.variants.length : 0;

    return `
      <article style="animation-delay:${delay}ms" class="card-enter group glass-card glass-card-interactive rounded-2xl overflow-hidden flex flex-col">
        <a href="${detailUrl}" class="block relative aspect-square overflow-hidden bg-cream-soft">
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" loading="lazy" onerror="NSTD.handleImgError(this)" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          <div class="absolute top-2.5 left-2.5 right-2.5 flex flex-wrap items-start justify-between gap-1.5 pointer-events-none">
            <span class="px-2.5 py-1 rounded-full bg-[#2D6A4F]/92 text-white text-[11px] font-semibold shadow-xs">${escapeHtml(item.badge)}</span>
            ${item.ageRestricted
              ? `<span class="px-2 py-0.5 rounded-full bg-[#B45309] text-white text-[11px] font-bold shadow-xs">18+</span>`
              : ''}
          </div>
          ${item.lotCode ? `
            <span class="hidden sm:inline-block absolute bottom-2.5 left-2.5 px-2 py-0.5 rounded-md bg-[#1B4332]/80 text-[#E8F0EA] price-mono text-[11px]">
              ${escapeHtml(item.lotCode)}
            </span>
          ` : ''}
          ${variantCount > 1 ? `
            <span class="hidden sm:inline-block absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-full glass-pill text-[11px] font-semibold text-forest-deep shadow-xs">
              ${tx('pdVariantCount', variantCount)}
            </span>
          ` : ''}
        </a>

        <div class="p-3 sm:p-5 flex-1 flex flex-col">
          <div class="flex items-center justify-between gap-1.5 text-[11px] sm:text-xs text-forest-primary font-semibold mb-1">
            <span class="inline-flex items-center gap-1 truncate">
              ${icon('pin', 'w-3.5 h-3.5 shrink-0')}
              <span class="truncate">${escapeHtml(item.regionLabel)}</span>
            </span>
            <span class="inline-flex items-center gap-0.5 text-warning-aa shrink-0">
              ${icon('star', 'w-3.5 h-3.5 text-[#D97706]')}
              <span class="price-mono text-[11px]">${item.rating || '4.9'}</span>
            </span>
          </div>

          <h3 class="font-display font-bold text-base sm:text-lg text-forest-deep group-hover:text-forest-primary transition-colors leading-snug mb-1.5 line-clamp-2">
            <a href="${detailUrl}" class="no-underline">${escapeHtml(item.name)}</a>
          </h3>

          <p class="hidden sm:block text-sm text-body-ink line-clamp-2 leading-relaxed mb-3">${escapeHtml(item.shortDesc)}</p>

          ${item.ageRestricted ? `
            <p class="text-[11px] font-semibold warning-surface rounded-lg px-2 py-1 mb-2.5 leading-snug">
              ${tx('ageCardWarn')}
            </p>
          ` : ''}

          <div class="mt-auto pt-2.5 sm:pt-3 border-t border-forest-primary/12 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div class="min-w-0">
              <span class="price-mono font-bold text-base sm:text-lg text-forest-deep block leading-tight">${formatVND(defaultVariant.price)}</span>
              <span class="text-[11px] sm:text-xs text-body-ink opacity-80 block truncate">/ ${escapeHtml(defaultVariant.label)}</span>
            </div>

            <button
              type="button"
              onclick="NSTD.addToCart('${escapeHtml(item.id)}', 1, false, '${escapeHtml(defaultVariant.id)}')"
              class="touch-target w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl btn-cta-amber text-xs sm:text-sm shadow-xs active:scale-[0.98] shrink-0"
            >
              ${icon('plus', 'w-4 h-4', 2.3)}
              <span>${tx('btnAddToCart')}</span>
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function renderRelatedCard(rel, idx = 0) {
    return renderCatalogCard(rel, idx);
  }

  Object.assign(NSTD, {
    renderCatalogCard,
    renderRelatedCard
  });
})(window.NSTD);
