// =============================================================================
// NÔNG SẢN TÚ ĐỨC — REUSABLE PRODUCT & SERVICE CARD COMPONENT
// =============================================================================

window.NSTD = window.NSTD || {};

(function (NSTD) {
  function renderCatalogCard(item, index = 0) {
    const { t, escapeHtml, formatVND } = NSTD;
    const delay = Math.min(index * 35, 210);
    const detailUrl = `product-detail.html?id=${encodeURIComponent(item.id)}`;

    if (item.type === 'service') {
      const highlightsHtml = (item.highlights || [])
        .map(h => `
          <li class="flex items-start gap-2 text-xs sm:text-sm text-body-ink">
            <svg class="w-4 h-4 text-leaf-fresh shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clip-rule="evenodd"/></svg>
            <span>${escapeHtml(h)}</span>
          </li>
        `)
        .join('');

      return `
        <article style="animation-delay:${delay}ms" class="card-enter group bg-white rounded-2xl border border-forest-primary/12 shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden flex flex-col">
          <a href="${detailUrl}" class="block relative aspect-[4/3] overflow-hidden bg-cream-soft">
            <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" loading="lazy" onerror="NSTD.handleImgError(this)" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <div class="absolute top-3 left-3 flex flex-wrap gap-1.5">
              <span class="px-3 py-1 rounded-full bg-forest-deep/90 text-white text-xs font-semibold">${escapeHtml(item.badge)}</span>
            </div>
            <span class="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-white/95 text-forest-deep text-xs font-semibold shadow-xs">${t('serviceTagChip')}</span>
          </a>

          <div class="p-5 flex-1 flex flex-col">
            <div class="flex items-center justify-between gap-2 text-xs text-forest-primary font-medium mb-1.5">
              <span>${escapeHtml(item.regionLabel)}</span>
              <span>${escapeHtml(item.unit)}</span>
            </div>
            <h3 class="font-serif font-bold text-lg text-forest-deep group-hover:text-forest-primary transition-colors mb-2">
              <a href="${detailUrl}">${escapeHtml(item.name)}</a>
            </h3>
            <p class="text-sm text-body-ink/85 leading-relaxed mb-4">${escapeHtml(item.shortDesc)}</p>

            <ul class="space-y-1.5 mb-5 pt-3 border-t border-gray-100">${highlightsHtml}</ul>

            <div class="mt-auto pt-3 border-t border-gray-100 flex items-center justify-between gap-3">
              <div>
                <span class="block text-[11px] uppercase tracking-wider text-gray-400 font-semibold">${t('servicePriceTag')}</span>
                <span class="font-bold text-base text-forest-primary">${escapeHtml(item.priceLabel)}</span>
              </div>
              <button
                type="button"
                onclick="NSTD.openConsultModal('${escapeHtml(item.id)}')"
                class="px-4 py-2.5 rounded-xl bg-cta-warm hover:bg-cta-hover text-forest-deep font-bold text-sm shadow-xs transition-colors shrink-0"
              >
                ${t('btnBookConsult')}
              </button>
            </div>
          </div>
        </article>
      `;
    }

    return `
      <article style="animation-delay:${delay}ms" class="card-enter group bg-white rounded-2xl border border-forest-primary/10 shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden flex flex-col">
        <a href="${detailUrl}" class="block relative aspect-[4/3] overflow-hidden bg-cream-soft">
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" loading="lazy" onerror="NSTD.handleImgError(this)" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          <div class="absolute top-3 left-3 flex flex-wrap gap-1.5">
            <span class="px-2.5 py-1 rounded-full bg-forest-primary/90 text-white text-[11px] font-semibold shadow-xs">${escapeHtml(item.badge)}</span>
          </div>
          ${item.ageRestricted ? `<span class="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-amber-500 text-white text-[11px] font-extrabold shadow-sm">18+</span>` : ''}
          <div class="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-end p-3">
            <span class="text-white text-xs font-semibold">${t('btnViewDetail')}</span>
          </div>
        </a>

        <div class="p-5 flex-1 flex flex-col">
          <div class="flex items-center justify-between gap-2 text-xs text-forest-primary font-medium mb-1">
            <span class="inline-flex items-center gap-1">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"/></svg>
              ${escapeHtml(item.regionLabel)}
            </span>
            <span class="text-gray-400">${escapeHtml(item.unit)}</span>
          </div>

          <h3 class="font-bold text-base sm:text-lg text-forest-deep group-hover:text-forest-primary transition-colors leading-snug mb-1.5">
            <a href="${detailUrl}">${escapeHtml(item.name)}</a>
          </h3>

          <p class="text-sm text-body-ink/80 line-clamp-2 leading-relaxed mb-3">${escapeHtml(item.shortDesc)}</p>

          ${item.ageRestricted ? `
            <p class="text-[11px] font-medium text-amber-800 bg-amber-50 border border-amber-200/80 rounded-lg px-2.5 py-1 mb-3">
              ${t('ageCardWarn')}
            </p>
          ` : ''}

          <div class="mt-auto pt-3 border-t border-gray-100 flex items-center justify-between gap-3">
            <div>
              <span class="font-extrabold text-lg text-forest-deep">${formatVND(item.price)}</span>
              <span class="text-xs text-gray-400 block">/ ${escapeHtml(item.unit)}</span>
            </div>

            <button
              type="button"
              onclick="NSTD.addToCart('${escapeHtml(item.id)}', 1)"
              class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-cta-warm hover:bg-cta-hover text-forest-deep font-bold text-xs sm:text-sm shadow-xs transition-all active:scale-95 shrink-0"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15"/></svg>
              <span>${t('btnAddToCart')}</span>
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function renderRelatedCard(rel) {
    const { t, escapeHtml, formatVND } = NSTD;
    const url = `product-detail.html?id=${encodeURIComponent(rel.id)}`;

    return `
      <article class="group bg-white rounded-2xl border border-forest-primary/10 shadow-card hover:shadow-card-hover transition-all overflow-hidden flex flex-col">
        <a href="${url}" class="block relative aspect-[4/3] overflow-hidden bg-cream-soft">
          <img src="${escapeHtml(rel.image)}" alt="${escapeHtml(rel.name)}" loading="lazy" onerror="NSTD.handleImgError(this)" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-forest-primary/90 text-white text-[11px] font-semibold">${escapeHtml(rel.badge)}</span>
          ${rel.ageRestricted ? `<span class="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-amber-500 text-white text-[11px] font-extrabold">18+</span>` : ''}
        </a>
        <div class="p-5 flex-1 flex flex-col">
          <div class="flex items-center justify-between text-xs text-forest-primary font-medium mb-1">
            <span>${escapeHtml(rel.regionLabel)}</span>
            <span class="text-gray-400">${escapeHtml(rel.unit)}</span>
          </div>
          <h3 class="font-bold text-base text-forest-deep group-hover:text-forest-primary transition-colors mb-1.5">
            <a href="${url}">${escapeHtml(rel.name)}</a>
          </h3>
          <p class="text-sm text-body-ink/80 line-clamp-2 mb-4">${escapeHtml(rel.shortDesc)}</p>
          <div class="mt-auto pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
            <span class="font-extrabold text-base text-forest-deep">
              ${rel.type === 'service' ? escapeHtml(rel.priceLabel) : formatVND(rel.price)}
            </span>
            <a href="${url}" class="text-xs font-bold text-forest-primary hover:text-forest-deep">${t('btnViewDetail')}</a>
          </div>
        </div>
      </article>
    `;
  }

  Object.assign(NSTD, {
    renderCatalogCard,
    renderRelatedCard
  });
})(window.NSTD);
