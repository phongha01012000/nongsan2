// =============================================================================
// HOME SECTION 05 — FARMING STORY (4-Layer Documentary Photography + Glass)
// =============================================================================

(function (NSTD) {
  const STATS = [
    { value: '45+', labelKey: 'storyStat1' },
    { value: '100%', labelKey: 'storyStat2' },
    { value: '24h', labelKey: 'storyStat3' }
  ];

  NSTD.sections.home.story = function () {
    const { t, tx, ui } = NSTD;
    const storyImg = window.NSTD_DATA.BACKGROUNDS.farmingStory;

    const stats = STATS.map(s => `
      <div class="glass-card rounded-2xl p-3.5 sm:p-4 text-center">
        <p class="price-mono font-bold text-xl sm:text-2xl text-forest-primary">${s.value}</p>
        <p class="text-xs text-body-ink mt-1">${tx(s.labelKey)}</p>
      </div>
    `).join('');

    const content = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div class="lg:col-span-6 relative" data-reveal>
          <div class="rounded-3xl overflow-hidden shadow-card-hover aspect-[3/2]">
            <img
              src="${storyImg}"
              alt="Nông dân Việt Nam chăm sóc và thu hoạch nông sản sạch tại vườn liên kết"
              loading="lazy"
              onerror="NSTD.handleImgError(this)"
              class="w-full h-full object-cover"
            />
          </div>
          <div class="sm:absolute sm:-bottom-5 sm:right-6 mt-4 sm:mt-0 glass-modal rounded-2xl p-4 flex items-center gap-3.5 max-w-xs">
            <div class="w-11 h-11 rounded-xl bg-[#2D6A4F] text-white flex items-center justify-center price-mono font-bold text-base shrink-0">2+</div>
            <div>
              <p class="font-bold text-forest-deep text-sm">${tx('storyBadgeTitle')}</p>
              <p class="text-xs text-body-ink">${tx('storyBadgeSub')}</p>
            </div>
          </div>
        </div>

        <div class="lg:col-span-6" data-reveal data-stagger="1">
          <span class="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full glass-pill text-xs font-semibold uppercase tracking-wider text-forest-primary mb-3">
            <span class="w-1.5 h-1.5 rounded-full bg-leaf-fresh"></span>
            <span>${tx('storyEyebrow')}</span>
          </span>
          <h2 class="type-headline-lg text-forest-deep mb-4">${tx('storyTitle')}</h2>
          <p class="text-body-ink leading-relaxed mb-3.5">${t('storyP1')}</p>
          <p class="text-body-ink leading-relaxed mb-6">${tx('storyP2')}</p>

          <div class="grid grid-cols-3 gap-3 sm:gap-4 mb-7">${stats}</div>

          <div class="flex flex-wrap items-center gap-3">
            <a href="ve-chung-toi.html" class="touch-target inline-flex items-center px-6 py-3 rounded-xl btn-cta-amber text-sm shadow-xs no-underline">${tx('storyCtaFounders')}</a>
            <a href="san-pham.html" class="touch-target inline-flex items-center px-6 py-3 rounded-xl glass-card text-forest-deep hover:text-forest-primary font-semibold text-sm transition-colors no-underline">${tx('storyCtaExplore')}</a>
          </div>
        </div>
      </div>
    `;

    return ui.layeredSection({
      id: 'cau-chuyen',
      bgImage: storyImg,
      scrimClass: 'scrim-editorial-glass',
      content
    });
  };
})(window.NSTD);
