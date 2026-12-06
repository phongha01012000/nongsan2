// =============================================================================
// LAYOUT — TOP ANNOUNCEMENT BAR
// =============================================================================

(function (NSTD) {
  NSTD.ui.topBar = function () {
    const { t, icon } = NSTD;
    const { hotlineRaw, hotlineDisplay } = window.NSTD_DATA.SITE;
    return `
      <div class="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <p class="flex items-center gap-2 font-medium">
          <span class="inline-block w-2 h-2 rounded-full bg-leaf-fresh shrink-0"></span>
          <span>${t('topBanner')}</span>
        </p>
        <div class="hidden md:flex items-center gap-5 text-white/90">
          <a href="tel:${hotlineRaw}" class="hover:text-cta-warm transition-colors flex items-center gap-1.5">
            ${icon('phone', 'w-3.5 h-3.5')}
            <span>${t('hotlineLabel')}: <strong>${hotlineDisplay}</strong></span>
          </a>
          <span class="text-white/30">|</span>
          <span>${t('topLocations')}</span>
        </div>
      </div>
    `;
  };
})(window.NSTD);
