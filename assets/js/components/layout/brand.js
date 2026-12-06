// =============================================================================
// LAYOUT — BRAND LOGO (header)
// =============================================================================

(function (NSTD) {
  NSTD.ui.brand = function () {
    const { tx, icon } = NSTD;
    return `
      <a href="index.html" class="flex items-center gap-2.5 group shrink-0 touch-target py-1 no-underline">
        <div class="w-10 h-10 rounded-xl bg-forest-primary text-white flex items-center justify-center shadow-xs group-hover:bg-forest-deep transition-colors shrink-0">
          ${icon('leaf', 'w-5 h-5 sm:w-6 sm:h-6', 1.9)}
        </div>
        <div class="leading-tight">
          <span class="block font-display font-bold text-lg sm:text-xl text-forest-deep tracking-tight">${tx('brandName')}</span>
          <span class="hidden sm:block text-[11px] font-semibold text-forest-primary tracking-wider uppercase">${tx('brandSub')}</span>
        </div>
      </a>
    `;
  };
})(window.NSTD);
