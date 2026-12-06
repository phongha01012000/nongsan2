// =============================================================================
// HOME SECTION 07 — SUSTAINABILITY (Living Soil, Natural Ripeness, Community)
// =============================================================================

(function (NSTD) {
  NSTD.sections.home.sustainability = function () {
    const { tx, icon, ui } = NSTD;
    const pillars = [
      { iconName: 'leaf', titleKey: 'sust1Title', descKey: 'sust1Desc' },
      { iconName: 'sun', titleKey: 'sust2Title', descKey: 'sust2Desc' },
      { iconName: 'shield', titleKey: 'sust3Title', descKey: 'sust3Desc' }
    ];

    const content = `
      ${ui.sectionHeader({
        eyebrow: tx('sustEyebrow'),
        title: tx('sustTitle'),
        description: tx('sustDesc'),
        align: 'center'
      })}

      <div class="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
        ${pillars.map((p, idx) => `
          <article class="glass-card glass-card-interactive rounded-2xl p-6 sm:p-7" data-reveal data-stagger="${idx + 1}">
            <div class="w-12 h-12 rounded-2xl badge-leaf-green flex items-center justify-center mb-4">
              ${icon(p.iconName, 'w-6 h-6', 1.9)}
            </div>
            <h3 class="font-display font-bold text-xl sm:text-2xl text-forest-deep mb-2">${tx(p.titleKey)}</h3>
            <p class="text-sm text-body-ink leading-relaxed">${tx(p.descKey)}</p>
          </article>
        `).join('')}
      </div>
    `;

    return ui.layeredSection({
      id: 'ben-vung',
      bgImage: window.NSTD_DATA.BACKGROUNDS.sustainability,
      scrimClass: 'scrim-editorial-glass',
      content
    });
  };
})(window.NSTD);
