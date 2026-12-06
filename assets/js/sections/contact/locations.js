// =============================================================================
// CONTACT SECTION — GROWING REGIONS, DIRECT CHANNELS & WORKING HOURS
// =============================================================================

(function (NSTD) {
  function hubCard(labelKey, addressKey) {
    return `
      <div class="p-4 rounded-2xl glass-card-subtle space-y-1">
        <span class="inline-block text-[11px] font-bold uppercase tracking-wider text-forest-primary">${NSTD.tx(labelKey)}</span>
        <p class="text-sm text-body-ink leading-relaxed">${NSTD.t(addressKey)}</p>
      </div>
    `;
  }

  NSTD.sections.contact.locations = function () {
    const { tx, icon } = NSTD;
    const { hotlineRaw, hotlineDisplay, email, zaloUrl } = window.NSTD_DATA.SITE;
    return `
      <div class="lg:col-span-5 space-y-5" data-reveal data-stagger="1">
        <div class="glass-card rounded-3xl p-6 sm:p-7 space-y-5">
          <h3 class="font-display font-bold text-2xl text-forest-deep">${tx('ctLocationsTitle')}</h3>
          ${hubCard('ctHubTN', 'footerAddrTN')}
          ${hubCard('ctHubNB', 'footerAddrNB')}

          <div class="pt-2 space-y-3 text-sm">
            <p class="flex items-center gap-2.5 text-forest-deep font-medium">
              ${icon('phone', 'w-4 h-4 text-forest-primary shrink-0')}
              <span>${tx('ctHotlineSwitchboard')} <a href="tel:${hotlineRaw}" class="price-mono font-bold text-forest-primary hover:underline">${hotlineDisplay}</a></span>
            </p>
            <p class="flex items-center gap-2.5 text-forest-deep font-medium">
              ${icon('mail', 'w-4 h-4 text-forest-primary shrink-0')}
              <span>Email: <a href="mailto:${email}" class="hover:underline">${email}</a></span>
            </p>
            <p class="flex items-center gap-2.5 text-body-ink">
              ${icon('clock', 'w-4 h-4 text-forest-primary shrink-0')}
              <span>${tx('footerHours')}</span>
            </p>
          </div>

          <a href="${zaloUrl}" target="_blank" rel="noopener noreferrer" class="touch-target w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-[#0068FF] hover:bg-[#0055D4] text-white font-semibold text-sm transition-colors no-underline">
            <span>${tx('chatZaloFloat')}</span>
          </a>
        </div>
      </div>
    `;
  };
})(window.NSTD);
