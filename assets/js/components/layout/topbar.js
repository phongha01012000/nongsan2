// =============================================================================
// LAYOUT — TOP ANNOUNCEMENT BAR
// =============================================================================

(function (NSTD) {
  NSTD.ui.topBar = function () {
    const { t, tx, icon } = NSTD;
    const { hotlineRaw, hotlineDisplay } = window.NSTD_DATA.SITE;
    return `
      <div class="nstd-container flex flex-wrap items-center justify-between gap-2 text-xs">
        <p class="flex items-center gap-2 font-medium text-[#E8F0EA]">
          <span class="inline-block w-2 h-2 rounded-full bg-leaf-fresh shrink-0"></span>
          <span>${t('topBanner')}</span>
        </p>
        <div class="hidden md:flex items-center gap-5 text-[#E8F0EA]/90">
          <a href="tel:${hotlineRaw}" class="hover:text-cta-warm transition-colors flex items-center gap-1.5 min-h-[44px] no-underline">
            ${icon('phone', 'w-3.5 h-3.5 text-leaf-fresh')}
            <span>${tx('hotlineLabel')}: <strong class="price-mono text-white">${hotlineDisplay}</strong></span>
          </a>
          <span class="text-white/25" aria-hidden="true">|</span>
          <span>${tx('topLocations')}</span>
        </div>
      </div>
    `;
  };
})(window.NSTD);
