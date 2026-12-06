// =============================================================================
// HOME SECTION — AGRICULTURAL SERVICE PROCESS (4 steps)
// =============================================================================

(function (NSTD) {
  const STEPS = [
    { num: '01', titleKey: 'p1Title', descKey: 'p1Desc' },
    { num: '02', titleKey: 'p2Title', descKey: 'p2Desc' },
    { num: '03', titleKey: 'p3Title', descKey: 'p3Desc' },
    { num: '04', titleKey: 'p4Title', descKey: 'p4Desc' }
  ];

  NSTD.sections.home.process = function () {
    const { tx } = NSTD;
    return `
      <section class="py-14 lg:py-16 bg-cream">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center max-w-2xl mx-auto mb-10">
            <span class="inline-block text-xs font-bold uppercase tracking-widest text-forest-primary mb-2">${tx('procEyebrow')}</span>
            <h2 class="font-serif font-bold text-2xl sm:text-3xl text-forest-deep">${tx('procTitle')}</h2>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            ${STEPS.map(step => `
              <div class="bg-white rounded-2xl p-6 border border-forest-primary/10 shadow-card">
                <span class="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-forest-primary text-white font-bold text-sm mb-4">${step.num}</span>
                <h3 class="font-bold text-forest-deep mb-1.5">${tx(step.titleKey)}</h3>
                <p class="text-sm text-body-ink/85 leading-relaxed">${tx(step.descKey)}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  };
})(window.NSTD);
