// =============================================================================
// LAYOUT — LANGUAGE SWITCHER (VI | EN)
// =============================================================================

(function (NSTD) {
  NSTD.ui.languageSwitcher = function () {
    const lang = NSTD.getState().lang;
    const btn = (code) => `
      <button
        type="button" id="lang-btn-${code}" onclick="NSTD.setLanguage('${code}')"
        aria-pressed="${lang === code ? 'true' : 'false'}"
        class="px-2 sm:px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-bold transition-all ${lang === code ? 'bg-forest-primary text-white shadow-xs' : 'text-forest-deep/75 hover:text-forest-primary'}"
      >${code.toUpperCase()}</button>
    `;
    return `
      <div class="inline-flex items-center rounded-full bg-cream-soft border border-forest-primary/20 p-0.5 shrink-0" role="group" aria-label="Language switcher">
        ${btn('vi')}${btn('en')}
      </div>
    `;
  };
})(window.NSTD);
