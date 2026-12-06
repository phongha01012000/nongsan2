// =============================================================================
// HOME SECTION — 3 QUALITY COMMITMENT GLASS CARDS
// =============================================================================

(function (NSTD) {
  const ITEMS = [
    { titleKey: 'q1Title', descKey: 'q1Desc', iconName: 'sun' },
    { titleKey: 'q2Title', descKey: 'q2Desc', iconName: 'shield' },
    { titleKey: 'q3Title', descKey: 'q3Desc', iconName: 'truck' }
  ];

  NSTD.sections.home.quality = function () {
    const { tx, icon } = NSTD;
    return `
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 mt-6 lg:mt-8">
        ${ITEMS.map((item, idx) => `
          <div class="glass-card glass-card-interactive rounded-2xl p-5 sm:p-6 flex items-start gap-4" data-reveal data-stagger="${idx + 1}">
            <div class="w-12 h-12 rounded-xl badge-leaf-green flex items-center justify-center shrink-0">
              ${icon(item.iconName, 'w-6 h-6', 1.9)}
            </div>
            <div>
              <h2 class="font-bold text-forest-deep text-base sm:text-lg mb-1 leading-snug">${tx(item.titleKey)}</h2>
              <p class="text-sm text-body-ink leading-relaxed">${tx(item.descKey)}</p>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  };
})(window.NSTD);
