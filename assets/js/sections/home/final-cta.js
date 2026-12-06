// =============================================================================
// HOME SECTION 09 — FINAL CALL-TO-ACTION PANEL (Landscape + Frosted Hero Glass)
// =============================================================================

(function (NSTD) {
  NSTD.sections.home.finalCta = function () {
    const { tx, icon } = NSTD;
    const { zaloUrl } = window.NSTD_DATA.SITE;
    const ctaImg = window.NSTD_DATA.BACKGROUNDS.finalCta;

    return `
      <section class="nstd-section">
        <div class="nstd-container">
          <div class="relative rounded-3xl overflow-hidden p-6 sm:p-10 lg:p-14 text-center shadow-card-hover isolate" data-reveal>
            <img src="${ctaImg}" alt="" aria-hidden="true" loading="lazy" onerror="NSTD.handleImgError(this)" class="absolute inset-0 w-full h-full object-cover -z-20" />
            <div class="absolute inset-0 scrim-hero-bottom -z-10" aria-hidden="true"></div>

            <div class="max-w-2xl mx-auto glass-on-hero rounded-3xl p-6 sm:p-10 space-y-4">
              <span class="inline-block px-3.5 py-1 rounded-full badge-leaf-green text-xs uppercase tracking-wider">${tx('ctaFinalEyebrow')}</span>
              <h2 class="type-headline-lg text-white">${tx('ctaFinalTitle')}</h2>
              <p class="text-sm sm:text-base text-white/90 leading-relaxed">${tx('ctaFinalDesc')}</p>
              <div class="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5">
                <a href="san-pham.html" class="touch-target inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl btn-cta-amber text-sm sm:text-base no-underline">
                  <span>${tx('ctaFinalPrimary')}</span>
                  ${icon('arrow-right', 'w-4 h-4', 2.3)}
                </a>
                <a href="${zaloUrl}" target="_blank" rel="noopener noreferrer" class="touch-target inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/35 text-white font-semibold text-sm sm:text-base transition-colors no-underline">
                  <span>${tx('ctaFinalSecondary')}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  };
})(window.NSTD);
