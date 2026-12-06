// =============================================================================
// LAYOUT — DEEP FOREST FOOTER (#1B4332)
// =============================================================================

(function (NSTD) {
  function renderFooter() {
    const mount = document.getElementById('shared-footer-mount');
    if (!mount) return;
    const { t, tx, escapeHtml, icon } = NSTD;
    const { version, hotlineRaw, hotlineDisplay, email, zaloUrl, developer } = window.NSTD_DATA.SITE;

    const regionLinks = [
      ['products.html?tab=nong-san&region=tay-nguyen', 'footerLinkTN'],
      ['products.html?tab=nong-san&region=nam-bo', 'footerLinkNB'],
      ['products.html?tab=do-uong-duoc-lieu', 'footerLinkBev'],
      ['services.html', 'footerLinkSrv']
    ].map(([href, key]) => `<li><a href="${href}" class="hover:text-[#95D4B3] transition-colors inline-block py-1 no-underline">${tx(key)}</a></li>`).join('');

    const pageLinks = [
      ['about.html', 'footerLinkAbout'],
      ['cart.html', 'footerLinkCheckout'],
      ['contact.html', 'footerLinkFounders']
    ].map(([href, key]) => `<li><a href="${href}" class="hover:text-[#F4A261] transition-colors inline-block py-1 no-underline">${tx(key)}</a></li>`).join('');

    const contactRow = (iconName, content, alignTop = false) => `
      <li class="flex ${alignTop ? 'items-start' : 'items-center'} gap-2.5">
        ${icon(iconName, `w-4 h-4 text-[#52B788] shrink-0${alignTop ? ' mt-1' : ''}`)}
        <span>${content}</span>
      </li>
    `;

    mount.innerHTML = `
      <footer class="bg-[#1B4332] text-[#F9FBF9] pt-14 pb-24 sm:pb-12 border-t border-white/10">
        <div class="nstd-container">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-white/15">
            <div class="lg:col-span-4">
              <div class="flex items-center gap-3 mb-4">
                <div class="w-11 h-11 rounded-xl badge-leaf-green flex items-center justify-center shrink-0">
                  ${icon('leaf', 'w-6 h-6')}
                </div>
                <div>
                  <p class="font-display font-bold text-2xl leading-none text-white">${tx('brandName')}</p>
                  <p class="text-xs text-[#D8F3DC] mt-1 tracking-wider uppercase">${tx('brandSub')}</p>
                </div>
              </div>
              <p class="text-sm text-white/80 leading-relaxed mb-5">${tx('footerDesc')}</p>
              <div class="flex flex-wrap items-center gap-2.5">
                <a href="tel:${hotlineRaw}" class="touch-target inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition-colors no-underline">
                  ${icon('phone', 'w-4 h-4 text-[#F4A261]')}
                  <span class="price-mono">${hotlineDisplay}</span>
                </a>
                <a href="${zaloUrl}" target="_blank" rel="noopener noreferrer" class="touch-target inline-flex items-center gap-2 px-4 py-2.5 rounded-xl btn-cta-amber text-sm transition-colors no-underline">
                  <span>${tx('chatZaloFloat')}</span>
                </a>
              </div>
            </div>

            <div class="lg:col-span-2">
              <h3 class="font-semibold text-white text-xs uppercase tracking-widest mb-3.5">${tx('footerQuickTitle')}</h3>
              <ul class="space-y-1.5 text-sm text-white/80">${regionLinks}</ul>
            </div>

            <div class="lg:col-span-2">
              <h3 class="font-semibold text-white text-xs uppercase tracking-widest mb-3.5">${tx('footerPageLinksTitle')}</h3>
              <ul class="space-y-1.5 text-sm text-white/80">${pageLinks}</ul>
            </div>

            <div class="lg:col-span-4">
              <h3 class="font-semibold text-white text-xs uppercase tracking-widest mb-3.5">${tx('footerContactTitle')}</h3>
              <ul class="space-y-3 text-sm text-white/80">
                ${contactRow('pin', t('footerAddrTN'), true)}
                ${contactRow('pin', t('footerAddrNB'), true)}
                ${contactRow('mail', `<a href="mailto:${email}" class="hover:underline text-white/90">${email}</a>`)}
                ${contactRow('clock', tx('footerHours'))}
              </ul>
            </div>
          </div>

          <div class="pt-6 sm:pr-20 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/70">
            <p>${tx('footerCopy')}</p>
            <p class="px-3 py-1 rounded-full bg-white/10 text-[#FFE8D6] font-medium">${tx('footerAge')}</p>
          </div>

          ${developer ? `
            <div class="mt-5 pt-4 sm:pr-20 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/65">
              <div class="flex flex-col items-center sm:items-start gap-1">
                <span>
                  ${tx('footerDevBy')}
                  ${developer.portfolioUrl
                    ? `<a href="${escapeHtml(developer.portfolioUrl)}" target="_blank" rel="noopener noreferrer" class="font-semibold text-white/95 hover:text-[#95D4B3] transition-colors no-underline">${escapeHtml(developer.name)}</a>`
                    : `<strong class="font-semibold text-white/95">${escapeHtml(developer.name)}</strong>`}
                </span>
                ${version ? `<span class="price-mono text-[11px] text-[#D8F3DC]/80">version ${escapeHtml(version)}</span>` : ''}
              </div>
              <div class="flex flex-wrap items-center justify-center sm:justify-end gap-2">
                <span class="text-white/65">${tx('footerDevCta')}</span>
                <a href="tel:${escapeHtml(developer.phoneRaw)}" class="touch-target min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-white/90 transition-colors no-underline">
                  ${icon('phone', 'w-3.5 h-3.5 text-[#52B788]')}
                  <span class="price-mono font-medium">${escapeHtml(developer.phoneDisplay)}</span>
                </a>
                <a href="${escapeHtml(developer.zaloUrl)}" target="_blank" rel="noopener noreferrer" class="touch-target min-h-[36px] inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/10 hover:bg-[#0068FF] text-white/90 hover:text-white font-semibold transition-colors no-underline">
                  <span>${tx('footerDevZalo')}</span>
                </a>
              </div>
            </div>
          ` : ''}
        </div>
      </footer>
    `;
  }

  NSTD.renderFooter = renderFooter;
})(window.NSTD);
