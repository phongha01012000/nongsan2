// =============================================================================
// PRODUCT SECTION — DETAILS (description, service highlights, storage & usage)
// =============================================================================

(function (NSTD) {
  function infoCard(iconName, iconColor, title, body) {
    return `
      <div class="bg-cream-soft rounded-2xl p-5 border border-forest-primary/10">
        <div class="flex items-center gap-2 text-forest-deep font-bold text-sm mb-2">
          ${NSTD.icon(iconName, `w-4 h-4 ${iconColor}`)}
          <span>${title}</span>
        </div>
        <p class="text-sm text-body-ink/90 leading-relaxed">${NSTD.escapeHtml(body)}</p>
      </div>
    `;
  }

  NSTD.sections.product.details = function (item) {
    const { tx, escapeHtml, icon } = NSTD;
    const isService = item.type === 'service';

    const highlights = isService && item.highlights ? `
      <div class="bg-white rounded-2xl p-5 border border-forest-primary/10 shadow-xs">
        <h3 class="font-bold text-forest-deep text-sm uppercase tracking-wider mb-3">${tx('pdServiceHighlights')}</h3>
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

    return `
      <div class="mt-10 pt-8 border-t border-gray-100 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div class="lg:col-span-7 space-y-5">
          <div class="bg-cream rounded-2xl p-6 border border-forest-primary/10">
            <h2 class="font-serif font-bold text-xl text-forest-deep mb-3">${tx('pdDescTitle')}</h2>
            <p class="text-sm sm:text-base text-body-ink leading-relaxed">${escapeHtml(item.fullDesc)}</p>
          </div>
          ${highlights}
        </div>

        <div class="lg:col-span-5 space-y-4">
          ${infoCard('check-badge', 'text-forest-primary', tx(isService ? 'pdServiceImplTitle' : 'pdStorageTitle'), item.storage)}
          ${infoCard('book', 'text-cta-warm', tx(isService ? 'pdServiceFitTitle' : 'pdUsageTitle'), item.usage)}
        </div>
      </div>
    `;
  };
})(window.NSTD);
