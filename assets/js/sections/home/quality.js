// =============================================================================
// HOME SECTION — 3 QUALITY COMMITMENT CARDS
// =============================================================================

(function (NSTD) {
  const ITEMS = [
    {
      titleKey: 'q1Title', descKey: 'q1Desc',
      iconPath: 'M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z'
    },
    {
      titleKey: 'q2Title', descKey: 'q2Desc',
      iconPath: 'M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z'
    },
    {
      titleKey: 'q3Title', descKey: 'q3Desc',
      iconPath: 'M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12'
    }
  ];

  NSTD.sections.home.quality = function () {
    const { tx } = NSTD;
    return `
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 mt-6">
        ${ITEMS.map(item => `
          <div class="bg-white rounded-2xl p-5 sm:p-6 border border-forest-primary/10 shadow-card flex items-start gap-4 hover:border-leaf-fresh/60 transition-colors">
            <div class="w-12 h-12 rounded-xl bg-leaf-mist/70 text-forest-primary flex items-center justify-center shrink-0">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="${item.iconPath}"/></svg>
            </div>
            <div>
              <h2 class="font-bold text-forest-deep text-base mb-1">${tx(item.titleKey)}</h2>
              <p class="text-sm text-body-ink/85 leading-relaxed">${tx(item.descKey)}</p>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  };
})(window.NSTD);
