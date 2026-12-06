// =============================================================================
// LAYOUT — LANGUAGE SWITCHER (VI | EN)
// =============================================================================

(function (NSTD) {
  NSTD.ui.languageSwitcher = function () {
    const lang = NSTD.getState().lang;
    const btn = (code) => {
      const active = lang === code;
      return `
        <button
          type="button" id="lang-btn-${code}" onclick="NSTD.setLanguage('${code}')"
          aria-pressed="${active ? 'true' : 'false'}"
          class="min-w-[44px] min-h-[44px] px-2.5 rounded-full text-xs transition-all ${active ? 'bg-forest-primary text-white font-bold shadow-xs' : 'text-forest-deep font-medium hover:text-forest-primary'}"
        >${code.toUpperCase()}</button>
      `;
    };
    return `
      <div class="hidden sm:inline-flex items-center rounded-full glass-pill p-1 shrink-0 min-h-[44px]" role="group" aria-label="Language switcher">
        ${btn('vi')}${btn('en')}
      </div>
    `;
  };

  NSTD.ui.languageSwitcherMobile = function () {
    const lang = NSTD.getState().lang;
    const btn = (code, label) => {
      const active = lang === code;
      return `
        <button type="button" onclick="NSTD.setLanguage('${code}')" aria-pressed="${active ? 'true' : 'false'}"
          class="touch-target px-3 py-2 rounded-xl text-xs transition-all ${active ? 'bg-forest-primary text-white font-bold' : 'glass-card-subtle text-forest-deep font-medium'}">${label}</button>
      `;
    };
    return `<div class="grid grid-cols-2 gap-2">${btn('vi', 'Tiếng Việt (VI)')}${btn('en', 'English (EN)')}</div>`;
  };
})(window.NSTD);
