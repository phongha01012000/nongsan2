// =============================================================================
// LAYOUT — THEME TOGGLE (Light Cream Canvas <-> Dark Smoked Forest Glass)
// =============================================================================

(function (NSTD) {
  NSTD.ui.themeToggle = function () {
    const isDark = NSTD.getState().theme === 'dark';
    const label = NSTD.tx(isDark ? 'themeToggleLight' : 'themeToggleDark');
    return `
      <button
        type="button"
        onclick="NSTD.toggleTheme()"
        aria-label="${label}"
        title="${label}"
        class="touch-target inline-flex items-center justify-center w-11 h-11 rounded-full glass-pill text-forest-deep hover:text-forest-primary transition-colors shrink-0"
      >
        ${NSTD.icon(isDark ? 'sun' : 'moon', 'w-5 h-5', 1.9)}
      </button>
    `;
  };
})(window.NSTD);
