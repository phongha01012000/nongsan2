// =============================================================================
// OVERLAYS — FLOATING CONTACT NAVIGATION & BACK-TO-TOP (44x44+ touch targets)
// =============================================================================

(function (NSTD) {
  NSTD.ui.floatingActions = function () {
    const { tx, icon } = NSTD;
    const { hotlineRaw, hotlineDisplay, zaloUrl } = window.NSTD_DATA.SITE;
    return `
      <div class="fab-stack fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2.5">
        <button
          id="back-to-top-btn"
          type="button"
          onclick="window.scrollTo({ top: 0, behavior: 'smooth' })"
          aria-label="${tx('backToTop')}"
          title="${tx('backToTop')}"
          class="touch-target w-11 h-11 rounded-full glass-card flex items-center justify-center text-forest-deep hover:text-forest-primary opacity-0 pointer-events-none translate-y-3 transition-all duration-200"
        >
          ${icon('arrow-up', 'w-5 h-5', 2.2)}
        </button>

        <a href="${zaloUrl}" target="_blank" rel="noopener noreferrer" aria-label="${tx('chatZaloFloat')}" class="touch-target flex items-center gap-2 bg-[#0068FF] hover:bg-[#0055D4] text-white pl-3.5 pr-4 py-2.5 rounded-full shadow-lg transition-all hover:-translate-y-0.5 no-underline">
          <span class="w-6 h-6 rounded-full bg-white text-[#0068FF] font-extrabold text-[10px] flex items-center justify-center shrink-0">Zalo</span>
          <span class="fab-label text-xs sm:text-sm font-semibold hidden sm:inline">${tx('chatZaloFloat')}</span>
        </a>

        <a href="tel:${hotlineRaw}" aria-label="Hotline ${hotlineDisplay}" class="touch-target pulse-green flex items-center gap-2 bg-[#2D6A4F] hover:bg-[#1B4332] text-white pl-3.5 pr-4 py-2.5 rounded-full shadow-lg transition-all hover:-translate-y-0.5 no-underline">
          ${icon('phone', 'w-4 h-4 text-[#F4A261] shrink-0', 2.2)}
          <span class="price-mono text-xs sm:text-sm font-semibold">${hotlineDisplay}</span>
        </a>
      </div>
    `;
  };
})(window.NSTD);
