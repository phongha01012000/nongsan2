// =============================================================================
// PRODUCT SECTION — DESCRIPTION, SPECIFICATIONS, TRACEABILITY & STORAGE
// =============================================================================

(function (NSTD) {
  function infoCard(iconName, title, body) {
    return `
      <div class="glass-card-subtle rounded-2xl p-5">
        <div class="flex items-center gap-2 text-forest-deep font-bold text-sm mb-2">
          ${NSTD.icon(iconName, 'w-4 h-4 text-forest-primary')}
          <span>${title}</span>
        </div>
        <p class="text-sm text-body-ink leading-relaxed">${NSTD.escapeHtml(body)}</p>
      </div>
    `;
  }

  NSTD.sections.product.details = function (item) {
    const { tx, escapeHtml, icon } = NSTD;
    const isService = item.type === 'service';

    const highlights = isService && item.highlights ? `
      <div class="glass-card-subtle rounded-2xl p-5">
        <h3 class="font-bold text-forest-deep text-xs uppercase tracking-wider mb-3">${tx('pdServiceHighlights')}</h3>
        <ul class="space-y-2">
          ${item.highlights.map(h => `
            <li class="flex items-start gap-2.5 text-sm text-body-ink">
              ${icon('check-circle', 'w-4 h-4 text-leaf-fresh shrink-0 mt-0.5')}
              <span>${escapeHtml(h)}</span>
            </li>
          `).join('')}
        </ul>
      </div>
    ` : '';

    const traceabilityTable = `
      <div class="glass-card-subtle rounded-2xl p-5 sm:p-6 space-y-3">
        <h2 class="font-display font-bold text-xl text-forest-deep">${tx('pdSpecTitle')}</h2>
        <dl class="divide-y divide-forest-primary/12 text-sm">
          <div class="py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1">
            <dt class="text-body-ink opacity-80">${tx('pdSpecOrigin')}</dt>
            <dd class="font-semibold text-forest-deep sm:text-right">${escapeHtml(item.originDetail)}</dd>
          </div>
          ${item.packaging ? `
            <div class="py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1">
              <dt class="text-body-ink opacity-80">${tx('pdSpecPack')}</dt>
              <dd class="font-semibold text-forest-deep sm:text-right">${escapeHtml(item.packaging)}</dd>
            </div>
          ` : ''}
          ${item.harvestSeason ? `
            <div class="py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1">
              <dt class="text-body-ink opacity-80">${tx('pdSpecSeason')}</dt>
              <dd class="font-semibold text-forest-deep sm:text-right">${escapeHtml(item.harvestSeason)}</dd>
            </div>
          ` : ''}
          <div class="py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1">
            <dt class="text-body-ink opacity-80">${tx('pdLotLabel')}</dt>
            <dd class="price-mono font-bold text-forest-primary sm:text-right">${escapeHtml(item.lotCode || item.id)}</dd>
          </div>
        </dl>
        <p class="text-xs text-forest-primary pt-1 flex items-start gap-1.5">
          ${icon('shield', 'w-4 h-4 shrink-0 mt-0.5')}
          <span>${tx('pdTraceNote')}</span>
        </p>
      </div>
    `;

    return `
      <div class="mt-10 pt-8 border-t border-forest-primary/15 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div class="lg:col-span-7 space-y-5">
          <div class="glass-card-subtle rounded-2xl p-6">
            <h2 class="font-display font-bold text-2xl text-forest-deep mb-3">${tx('pdDescTitle')}</h2>
            <p class="text-sm sm:text-base text-body-ink leading-relaxed">${escapeHtml(item.fullDesc)}</p>
          </div>
          ${highlights}
          ${traceabilityTable}
        </div>

        <div class="lg:col-span-5 space-y-4">
          ${infoCard('check-badge', tx(isService ? 'pdServiceImplTitle' : 'pdStorageTitle'), item.storage)}
          ${infoCard('book', tx(isService ? 'pdServiceFitTitle' : 'pdUsageTitle'), item.usage)}
        </div>
      </div>
    `;
  };
})(window.NSTD);
