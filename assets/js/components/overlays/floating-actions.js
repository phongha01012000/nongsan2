// =============================================================================
// OVERLAYS — FLOATING ZALO & HOTLINE BUTTONS
// =============================================================================

(function (NSTD) {
  NSTD.ui.floatingActions = function () {
    const { tx, icon } = NSTD;
    const { hotlineRaw, hotlineDisplay, zaloUrl } = window.NSTD_DATA.SITE;
    return `
      <div class="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2.5">
        <a href="${zaloUrl}" target="_blank" rel="noopener noreferrer" aria-label="Chat Zalo Nông Sản Tú Đức" class="flex items-center gap-2 bg-[#0068FF] hover:bg-[#0055D4] text-white pl-3.5 pr-4 py-2.5 rounded-full shadow-lg shadow-[#0068FF]/30 transition-all hover:-translate-y-0.5">
          <span class="w-6 h-6 rounded-full bg-white text-[#0068FF] font-extrabold text-[11px] flex items-center justify-center shrink-0">Zalo</span>
          <span class="text-xs sm:text-sm font-semibold">${tx('chatZaloFloat')}</span>
        </a>
        <a href="tel:${hotlineRaw}" aria-label="Hotline ${hotlineDisplay}" class="pulse-green flex items-center gap-2 bg-forest-primary hover:bg-forest-deep text-white pl-3.5 pr-4 py-2.5 rounded-full shadow-lg transition-all hover:-translate-y-0.5">
          ${icon('phone', 'w-4 h-4 text-cta-warm shrink-0', 2.2)}
          <span class="text-xs sm:text-sm font-semibold">${hotlineDisplay}</span>
        </a>
      </div>
    `;
  };
})(window.NSTD);
