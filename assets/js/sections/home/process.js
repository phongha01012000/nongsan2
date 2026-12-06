// =============================================================================
// HOME SECTION 06 — AGRICULTURAL SERVICES & 4-STEP PROCESS
// =============================================================================

(function (NSTD) {
  const STEPS = [
    { num: '01', titleKey: 'p1Title', descKey: 'p1Desc' },
    { num: '02', titleKey: 'p2Title', descKey: 'p2Desc' },
    { num: '03', titleKey: 'p3Title', descKey: 'p3Desc' },
    { num: '04', titleKey: 'p4Title', descKey: 'p4Desc' }
  ];

  NSTD.sections.home.process = function (includeServiceCards = true) {
    const { tx, icon, ui } = NSTD;
    const services = (window.NSTD_DATA.CATALOG || [])
      .filter(i => i.type === 'service')
      .map(NSTD.getLocalizedItem);

    const actionHtml = includeServiceCards ? `
      <button type="button" onclick="NSTD.openConsultModal('dv-tu-van-canh-tac', this)" class="touch-target inline-flex items-center gap-2 px-5 py-2.5 rounded-full btn-cta-amber text-sm shadow-xs">
        ${icon('calendar', 'w-4 h-4', 2.2)}
        <span>${tx('btnBookConsult')}</span>
      </button>
    ` : '';

    const cardsBlock = includeServiceCards ? `
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
        ${services.map((srv, idx) => NSTD.renderCatalogCard(srv, idx)).join('')}
      </div>
    ` : '';

    const content = `
      ${ui.sectionHeader({
        eyebrow: tx('procEyebrow'),
        title: tx('procTitle'),
        description: tx('serviceBannerDesc'),
        actionHtml
      })}
      ${cardsBlock}
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
        ${STEPS.map((step, idx) => `
          <div class="glass-card rounded-2xl p-5 sm:p-6" data-reveal data-stagger="${idx + 1}">
            <span class="price-mono inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#2D6A4F] text-white font-bold text-sm mb-4">${step.num}</span>
            <h3 class="font-bold text-forest-deep text-base sm:text-lg mb-1.5">${tx(step.titleKey)}</h3>
            <p class="text-sm text-body-ink leading-relaxed">${tx(step.descKey)}</p>
          </div>
        `).join('')}
      </div>
    `;

    return ui.layeredSection({
      id: 'dich-vu-nong-nghiep',
      bgImage: window.NSTD_DATA.BACKGROUNDS.servicesHero,
      scrimClass: 'scrim-light-glass',
      content
    });
  };
})(window.NSTD);
