// =============================================================================
// HOME SECTION — FARM STORY
// =============================================================================

(function (NSTD) {
  const STATS = [
    { value: '45+', labelKey: 'storyStat1' },
    { value: '100%', labelKey: 'storyStat2' },
    { value: '24h', labelKey: 'storyStat3' }
  ];

  NSTD.sections.home.story = function () {
    const { t, tx } = NSTD;

    const stats = STATS.map(s => `
      <div class="bg-white rounded-2xl p-4 border border-forest-primary/10 text-center">
        <p class="font-serif font-bold text-2xl text-forest-primary">${s.value}</p>
        <p class="text-xs text-body-ink/80 mt-1">${tx(s.labelKey)}</p>
      </div>
    `).join('');

    return `
      <section id="cau-chuyen" class="py-14 lg:py-20 bg-cream-soft border-y border-forest-primary/10 scroll-mt-20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div class="lg:col-span-6 relative">
              <div class="rounded-3xl overflow-hidden shadow-soft border border-forest-primary/10 bg-white">
                <img
                  src="https://images.pexels.com/photos/6877065/pexels-photo-6877065.jpeg?auto=compress&cs=tinysrgb&w=1000"
                  alt="Nông dân thu hoạch nông sản sạch tại nông trại liên kết Nông Sản Tú Đức"
                  onerror="NSTD.handleImgError(this)"
                  class="w-full h-[320px] sm:h-[420px] object-cover"
                />
              </div>
              <div class="sm:absolute sm:-bottom-5 sm:right-6 mt-4 sm:mt-0 bg-white rounded-2xl p-4 shadow-card-hover border border-forest-primary/10 flex items-center gap-3.5 max-w-xs">
                <div class="w-11 h-11 rounded-xl bg-forest-primary text-white flex items-center justify-center font-serif font-bold text-lg shrink-0">2+</div>
                <div>
                  <p class="font-bold text-forest-deep text-sm">${tx('storyBadgeTitle')}</p>
                  <p class="text-xs text-body-ink/80">${tx('storyBadgeSub')}</p>
                </div>
              </div>
            </div>

            <div class="lg:col-span-6">
              <span class="inline-block text-xs font-bold uppercase tracking-widest text-forest-primary mb-2">${tx('storyEyebrow')}</span>
              <h2 class="font-serif font-bold text-2xl sm:text-3xl lg:text-4xl text-forest-deep leading-snug mb-4">${tx('storyTitle')}</h2>
              <p class="text-body-ink leading-relaxed mb-4">${t('storyP1')}</p>
              <p class="text-body-ink leading-relaxed mb-6">${tx('storyP2')}</p>

              <div class="grid grid-cols-3 gap-3 sm:gap-4 mb-7">${stats}</div>

              <div class="flex flex-wrap items-center gap-3">
                <a href="contact.html" class="px-6 py-3 rounded-xl bg-cta-warm hover:bg-cta-hover text-forest-deep font-bold text-sm transition-colors shadow-sm">${tx('storyCtaFounders')}</a>
                <button type="button" onclick="HomePage.navigateHomeTab('nong-san', 'all', true)"
                  class="px-6 py-3 rounded-xl bg-white hover:bg-leaf-mist/50 border border-forest-primary/20 text-forest-deep font-semibold text-sm transition-colors">${tx('storyCtaExplore')}</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  };
})(window.NSTD);
