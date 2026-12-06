// =============================================================================
// HOME SECTION 01 — IMMERSIVE HERO (Central Highlands Morning Landscape + Glass)
// =============================================================================

(function (NSTD) {
  NSTD.sections.home.hero = function () {
    const { t, tx, icon } = NSTD;
    const heroImg = window.NSTD_DATA.BACKGROUNDS.heroHome;

    const trust = ['heroTrust1', 'heroTrust2', 'heroTrust3'].map(key => `
      <span class="inline-flex items-center gap-1.5">
        ${icon('check-circle', 'w-4 h-4 text-[#52B788] shrink-0')}
        <span>${tx(key)}</span>
      </span>
    `).join('');

    return `
      <section class="relative pt-5 pb-10 lg:pt-8 lg:pb-14">
        <div class="nstd-container">
          <div class="relative rounded-3xl overflow-hidden shadow-card-hover min-h-[480px] lg:min-h-[560px] flex items-center isolate">
            <img
              src="${heroImg}"
              alt="Cảnh quan nông trại cao nguyên ban mai của Nông Sản Tú Đức"
              fetchpriority="high"
              class="absolute inset-0 w-full h-full object-cover object-center -z-20"
            />
            <div class="absolute inset-0 scrim-hero-dark -z-10" aria-hidden="true"></div>

            <div class="relative z-10 w-full px-5 py-10 sm:px-10 lg:px-14 max-w-3xl">
              <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-on-hero text-xs sm:text-sm font-semibold mb-5" data-reveal>
                <span class="w-2 h-2 rounded-full bg-[#52B788] shrink-0"></span>
                <span>${tx('heroBadge')}</span>
              </div>

              <h1 class="type-display-lg text-white mb-4" data-reveal data-stagger="1">${t('heroTitle')}</h1>
              <p class="text-white/90 text-base sm:text-lg leading-relaxed max-w-2xl mb-8" data-reveal data-stagger="2">${tx('heroSubtitle')}</p>

              <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5" data-reveal data-stagger="3">
                <a href="san-pham.html"
                  class="touch-target inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl btn-cta-amber text-sm sm:text-base shadow-lg hover:-translate-y-0.5 no-underline">
                  <span>${tx('heroCtaExplore')}</span>
                  ${icon('arrow-right', 'w-4 h-4', 2.4)}
                </a>
                <button type="button" onclick="NSTD.openConsultModal('dv-chon-giong', this)"
                  class="touch-target inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl glass-on-hero hover:bg-white/20 text-white font-semibold text-sm sm:text-base transition-all hover:-translate-y-0.5">
                  ${icon('calendar', 'w-4 h-4 text-[#D8F3DC]')}
                  <span>${tx('heroCtaConsult')}</span>
                </button>
              </div>

              <div class="mt-8 pt-6 border-t border-white/20 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-white/90" data-reveal data-stagger="4">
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
