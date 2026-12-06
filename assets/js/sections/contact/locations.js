// =============================================================================
// CONTACT SECTION — GROWING REGIONS, HOTLINE & EMAIL
// =============================================================================

(function (NSTD) {
  function hubCard(labelKey, addressKey) {
    return `
      <div class="p-4 rounded-2xl bg-cream border border-forest-primary/10 space-y-1">
        <span class="inline-block text-[11px] font-bold uppercase tracking-wider text-forest-primary">${NSTD.tx(labelKey)}</span>
        <p class="text-sm text-body-ink leading-relaxed">${NSTD.t(addressKey)}</p>
      </div>
    `;
  }

  NSTD.sections.contact.locations = function () {
    const { tx, icon } = NSTD;
    const { hotlineRaw, hotlineDisplay, email } = window.NSTD_DATA.SITE;
    return `
      <div class="lg:col-span-5 space-y-5">
        <div class="bg-white rounded-3xl p-6 sm:p-7 border border-forest-primary/12 shadow-card space-y-5">
          <h3 class="font-serif font-bold text-xl text-forest-deep">${tx('ctLocationsTitle')}</h3>
          ${hubCard('ctHubTN', 'footerAddrTN')}
          ${hubCard('ctHubNB', 'footerAddrNB')}

          <div class="pt-2 space-y-2.5 text-sm">
            <p class="flex items-center gap-2.5 text-forest-deep font-medium">
              ${icon('phone', 'w-4 h-4 text-forest-primary shrink-0')}
              <span>${tx('ctHotlineSwitchboard')} <a href="tel:${hotlineRaw}" class="font-bold text-forest-primary hover:underline">${hotlineDisplay}</a></span>
            </p>
            <p class="flex items-center gap-2.5 text-forest-deep font-medium">
              ${icon('mail', 'w-4 h-4 text-forest-primary shrink-0')}
              <span>Email: ${email}</span>
            </p>
            <p class="flex items-center gap-2.5 text-body-ink/85">
              ${icon('clock', 'w-4 h-4 text-forest-primary shrink-0')}
              <span>${tx('footerHours')}</span>
            </p>
          </div>
        </div>
      </div>
    `;
  };
})(window.NSTD);
