// =============================================================================
// LAYOUT — BRAND LOGO (header)
// =============================================================================

(function (NSTD) {
  NSTD.ui.brand = function () {
    const { t, icon } = NSTD;
    return `
      <a href="index.html" class="flex items-center gap-2.5 group shrink-0">
        <div class="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-forest-primary text-white flex items-center justify-center shadow-sm group-hover:bg-forest-deep transition-colors">
          ${icon('leaf', 'w-5 h-5 sm:w-6 sm:h-6', 1.9)}
        </div>
        <div class="leading-tight">
          <span class="block font-serif font-bold text-base sm:text-xl text-forest-deep tracking-tight">${t('brandName')}</span>
          <span class="hidden sm:block text-[11px] font-medium text-forest-primary tracking-wide uppercase">${t('brandSub')}</span>
        </div>
      </a>
    `;
  };
})(window.NSTD);
