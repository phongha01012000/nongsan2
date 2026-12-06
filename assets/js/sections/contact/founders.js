// =============================================================================
// CONTACT SECTION — CO-FOUNDER PROFILE CARDS
// =============================================================================

(function (NSTD) {
  function founderCard(f, lang) {
    const { t, tx, escapeHtml, icon } = NSTD;
    const loc = f[lang] || f.vi;
    const targetKey = f.targetKey || (f.id === 'vu-nhat-tu' ? 'tu' : 'duc');

    return `
      <article class="bg-white rounded-3xl border border-forest-primary/12 shadow-soft overflow-hidden flex flex-col">
        <div class="p-6 sm:p-7 bg-gradient-to-br from-forest-deep via-forest-primary to-[#3B8263] text-white">
          <div class="flex flex-col sm:flex-row items-center sm:items-start gap-5">
            <img
              src="${escapeHtml(f.photo)}"
              alt="${escapeHtml(f.name)} — ${escapeHtml(loc.role)}"
              onerror="NSTD.handleImgError(this)"
              class="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl object-cover object-top border-4 border-white/30 shadow-lg shrink-0 bg-cream-soft"
            />
            <div class="text-center sm:text-left">
              <div class="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-2">
                <span class="px-3 py-1 rounded-full bg-white/15 border border-white/25 text-leaf-mist text-xs font-semibold">${tx('ctBornLabel')} ${f.birthYear}</span>
                <span class="px-3 py-1 rounded-full bg-cta-warm/95 text-forest-deep text-xs font-bold">${escapeHtml(loc.experience)}</span>
              </div>
              <h3 class="font-serif font-bold text-2xl sm:text-3xl leading-tight">${escapeHtml(f.name)}</h3>
              <p class="text-leaf-mist font-semibold text-sm mt-1">${escapeHtml(loc.role)}</p>
              <p class="text-white/80 text-xs mt-1">${escapeHtml(loc.regionTag)}</p>
            </div>
          </div>
        </div>

        <div class="p-6 sm:p-7 flex-1 flex flex-col space-y-5">
          <p class="text-sm sm:text-base text-body-ink leading-relaxed">${escapeHtml(loc.bio)}</p>

          <div>
            <h4 class="text-xs font-bold uppercase tracking-wider text-forest-primary mb-2.5">${tx('ctSpecialtyLabel')}</h4>
            <ul class="space-y-2">
              ${loc.specialties.map(s => `
                <li class="flex items-start gap-2.5 text-sm text-forest-deep">
                  ${icon('check-circle', 'w-4 h-4 text-leaf-fresh shrink-0 mt-0.5')}
                  <span>${escapeHtml(s)}</span>
                </li>
              `).join('')}
            </ul>
          </div>

          <blockquote class="bg-cream-soft border-l-4 border-leaf-fresh rounded-r-2xl p-4">
            <p class="text-[11px] font-bold uppercase tracking-wider text-forest-primary mb-1">${tx('ctPhilosophyLabel')}</p>
            <p class="font-serif italic text-sm text-forest-deep leading-relaxed">${escapeHtml(loc.philosophy)}</p>
          </blockquote>

          <div class="mt-auto pt-3 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a href="tel:${escapeHtml(f.phoneRaw)}" class="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-cta-warm hover:bg-cta-hover text-forest-deep font-bold text-sm shadow-xs transition-colors">
              ${icon('phone', 'w-4 h-4', 2.2)}
              <span>${tx('ctCallDirect')}: ${escapeHtml(f.phoneDisplay)}</span>
            </a>
            <a href="${escapeHtml(f.zaloUrl)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#0068FF] hover:bg-[#0055D4] text-white font-semibold text-sm shadow-xs transition-colors">
              <span class="w-5 h-5 rounded-full bg-white text-[#0068FF] font-extrabold text-[10px] flex items-center justify-center">Z</span>
              <span>${tx('ctZaloDirect')}</span>
            </a>
          </div>
          <button type="button" onclick="ContactPage.selectFounderForForm('${escapeHtml(targetKey)}')" class="w-full py-2 text-xs font-semibold text-forest-primary hover:text-forest-deep hover:underline text-center">
            ${escapeHtml(t('ctSendQuickToFounder', f.name))}
          </button>
        </div>
      </article>
    `;
  }

  NSTD.sections.contact.founders = function () {
    const { tx } = NSTD;
    const lang = NSTD.getState().lang;
    const founders = window.NSTD_DATA.FOUNDERS || [];
    return `
      <section class="py-12 lg:py-16">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="mb-9">
            <span class="inline-block text-xs font-bold uppercase tracking-widest text-forest-primary mb-2">${tx('ctFoundersEyebrow')}</span>
            <h2 class="font-serif font-bold text-2xl sm:text-3xl lg:text-4xl text-forest-deep">${tx('ctFoundersTitle')}</h2>
          </div>
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
            ${founders.map(f => founderCard(f, lang)).join('')}
          </div>
        </div>
      </section>
    `;
  };
})(window.NSTD);
