// =============================================================================
// HOME SECTION — HERO BANNER (+ quality commitments)
// =============================================================================

(function (NSTD) {
  NSTD.sections.home.hero = function () {
    const { t, tx, icon } = NSTD;

    const trust = ['heroTrust1', 'heroTrust2', 'heroTrust3'].map(key => `
      <span class="flex items-center gap-1.5">
        ${icon('check-circle', 'w-4 h-4 text-leaf-fresh')}
        <span>${tx(key)}</span>
      </span>
    `).join('');

    return `
      <section class="relative overflow-hidden bg-cream pt-6 pb-14 lg:pt-10 lg:pb-20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="relative rounded-3xl overflow-hidden shadow-soft border border-forest-primary/10 min-h-[470px] lg:min-h-[540px] flex items-center">
            <img
              src="assets/images/banners/hero-farm.jpg"
              alt="Tinh hoa nông sản Tây Nguyên và Nam Bộ tươi sạch tại Nông Sản Tú Đức"
              class="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div class="absolute inset-0" style="background: linear-gradient(100deg, rgba(16, 42, 31, 0.91) 0%, rgba(27, 67, 50, 0.78) 58%, rgba(27, 67, 50, 0.34) 100%);"></div>

            <div class="relative z-10 w-full px-6 py-12 sm:px-10 lg:px-14 max-w-3xl">
              <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest-deep/80 backdrop-blur-md border border-white/30 text-leaf-mist text-xs sm:text-sm font-medium mb-5 shadow-sm">
                <span class="w-2 h-2 rounded-full bg-leaf-fresh shrink-0"></span>
                <span>${tx('heroBadge')}</span>
              </div>

              <h1 class="font-serif font-bold text-3xl sm:text-4xl lg:text-[46px] text-white leading-[1.2] tracking-tight mb-4">${t('heroTitle')}</h1>
              <p class="text-white/90 text-base sm:text-lg leading-relaxed max-w-2xl mb-8">${tx('heroSubtitle')}</p>

              <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <button type="button" onclick="HomePage.navigateHomeTab('nong-san', 'all', true)"
                  class="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-cta-warm hover:bg-cta-hover text-forest-deep font-bold text-sm sm:text-base shadow-lg shadow-black/15 transition-all hover:-translate-y-0.5">
                  <span>${tx('heroCtaExplore')}</span>
                  ${icon('arrow-right', 'w-4 h-4', 2.4)}
                </button>
                <button type="button" onclick="NSTD.openConsultModal('dv-chon-giong')"
                  class="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/40 text-white font-semibold text-sm sm:text-base transition-all hover:-translate-y-0.5">
                  ${icon('calendar', 'w-4 h-4 text-leaf-mist')}
                  <span>${tx('heroCtaConsult')}</span>
                </button>
              </div>

              <div class="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-white/85">
                ${trust}
              </div>
            </div>
          </div>

          ${NSTD.sections.home.quality()}
        </div>
      </section>
    `;
  };
})(window.NSTD);
