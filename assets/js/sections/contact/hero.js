// =============================================================================
// CONTACT SECTION — 4-LAYER PAGE HERO + BREADCRUMB
// =============================================================================

(function (NSTD) {
  NSTD.sections.contact.hero = function () {
    const { t, tx, ui } = NSTD;
    const heroImg = window.NSTD_DATA.BACKGROUNDS.regionNamBo;
    return `
      <section class="relative pt-5 pb-6 lg:pt-8 lg:pb-10">
        <div class="nstd-container">
          <div class="relative rounded-3xl overflow-hidden px-6 py-10 sm:px-10 sm:py-12 isolate shadow-soft text-center">
            <img src="${heroImg}" alt="" aria-hidden="true" fetchpriority="high" onerror="NSTD.handleImgError(this)" class="absolute inset-0 w-full h-full object-cover -z-20" />
            <div class="absolute inset-0 scrim-hero-dark -z-10" aria-hidden="true"></div>
            <div class="max-w-3xl mx-auto space-y-3">
              <div class="flex justify-center">
                ${ui.breadcrumb([
                  { label: t('pdBreadcrumbHome'), href: 'index.html' },
                  { label: t('navContact') }
                ], true)}
              </div>
              <span class="inline-block px-3.5 py-1 rounded-full badge-leaf-green text-xs uppercase tracking-wider" data-reveal>${tx('ctEyebrow')}</span>
              <h1 class="type-display-lg text-white" data-reveal data-stagger="1">${tx('ctTitle')}</h1>
              <p class="text-sm sm:text-base lg:text-lg text-white/90 leading-relaxed" data-reveal data-stagger="2">${tx('ctSubtitle')}</p>
            </div>
          </div>
        </div>
      </section>
    `;
  };
})(window.NSTD);
