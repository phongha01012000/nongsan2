// =============================================================================
// LAYOUT — FOOTER
// =============================================================================

(function (NSTD) {
  function renderFooter() {
    const mount = document.getElementById('shared-footer-mount');
    if (!mount) return;
    const { t, tx, icon } = NSTD;
    const { hotlineRaw, hotlineDisplay, email, zaloUrl } = window.NSTD_DATA.SITE;

    const quickLinks = [
      ['index.html?tab=nong-san&region=tay-nguyen', 'footerLinkTN', 'hover:text-leaf-fresh'],
      ['index.html?tab=nong-san&region=nam-bo', 'footerLinkNB', 'hover:text-leaf-fresh'],
      ['index.html?tab=do-uong-duoc-lieu', 'footerLinkBev', 'hover:text-leaf-fresh'],
      ['index.html?tab=dich-vu', 'footerLinkSrv', 'hover:text-leaf-fresh'],
      ['contact.html', 'footerLinkFounders', 'hover:text-cta-warm font-medium']
    ].map(([href, key, cls]) => `<li><a href="${href}" class="${cls} transition-colors">${tx(key)}</a></li>`).join('');

    const contactRow = (iconName, content, alignTop = false) => `
      <li class="flex ${alignTop ? 'items-start' : 'items-center'} gap-2.5">
        ${icon(iconName, `w-4 h-4 text-leaf-fresh shrink-0${alignTop ? ' mt-0.5' : ''}`)}
        <span>${content}</span>
      </li>
    `;

    mount.innerHTML = `
      <footer class="bg-forest-deep text-white pt-14 pb-24 sm:pb-12">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-white/15">
            <div class="lg:col-span-5">
              <div class="flex items-center gap-2.5 mb-4">
                <div class="w-10 h-10 rounded-xl bg-leaf-fresh text-forest-deep flex items-center justify-center">
                  ${icon('leaf', 'w-6 h-6')}
                </div>
                <div>
                  <p class="font-serif font-bold text-xl leading-none">${tx('brandName')}</p>
                  <p class="text-xs text-leaf-mist mt-1">${tx('brandSub')}</p>
                </div>
              </div>
              <p class="text-sm text-white/80 leading-relaxed max-w-md mb-5">${tx('footerDesc')}</p>
              <div class="flex flex-wrap items-center gap-2.5">
                <a href="tel:${hotlineRaw}" class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-sm font-medium transition-colors">
                  <span>Hotline: ${hotlineDisplay}</span>
                </a>
                <a href="${zaloUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0068FF] hover:bg-[#0055D4] text-sm font-semibold transition-colors">
                  <span>${tx('chatZaloFloat')}</span>
                </a>
              </div>
            </div>

            <div class="lg:col-span-3">
              <h3 class="font-bold text-white text-sm uppercase tracking-wider mb-4">${tx('footerQuickTitle')}</h3>
              <ul class="space-y-2.5 text-sm text-white/80">${quickLinks}</ul>
            </div>

            <div class="lg:col-span-4">
              <h3 class="font-bold text-white text-sm uppercase tracking-wider mb-4">${tx('footerContactTitle')}</h3>
              <ul class="space-y-3 text-sm text-white/80">
                ${contactRow('pin', t('footerAddrTN'), true)}
                ${contactRow('pin', t('footerAddrNB'), true)}
                ${contactRow('mail', email)}
                ${contactRow('clock', tx('footerHours'))}
              </ul>
            </div>
          </div>

          <div class="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/65">
            <p>${tx('footerCopy')}</p>
            <p>${tx('footerAge')}</p>
          </div>
        </div>
      </footer>
    `;
  }

  NSTD.renderFooter = renderFooter;
})(window.NSTD);
