// =============================================================================
// CONTACT / ABOUT SECTION — CO-FOUNDER PROFILE GLASS CARDS
// =============================================================================

(function (NSTD) {
  function founderCard(f, lang, showQuickFormBtn = true, idx = 0) {
    const { t, tx, escapeHtml, icon } = NSTD;
    const loc = f[lang] || f.vi;
    const targetKey = f.targetKey || (f.id === 'vu-nhat-tu' ? 'tu' : 'duc');

    return `
      <article class="glass-card rounded-3xl overflow-hidden flex flex-col" data-reveal data-stagger="${idx + 1}">
        <div class="p-6 sm:p-7 bg-gradient-to-br from-[#1B4332] via-[#2D6A4F] to-[#3B8263] text-white">
          <div class="flex flex-col sm:flex-row items-center sm:items-start gap-5">
            <img
              src="${escapeHtml(f.photo)}"
              alt="${escapeHtml(f.name)} — ${escapeHtml(loc.role)}"
              loading="lazy"
              onerror="NSTD.handleImgError(this)"
              class="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl object-cover object-top border-2 border-white/40 shadow-lg shrink-0 bg-cream-soft"
            />
            <div class="text-center sm:text-left">
              <div class="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-2">
                <span class="price-mono px-3 py-1 rounded-full bg-white/15 border border-white/25 text-[#D8F3DC] text-xs font-semibold">${tx('ctBornLabel')} ${f.birthYear}</span>
                <span class="px-3 py-1 rounded-full btn-cta-amber text-xs">${escapeHtml(loc.experience)}</span>
              </div>
              <h3 class="font-display font-bold text-2xl sm:text-3xl leading-tight text-white">${escapeHtml(f.name)}</h3>
              <p class="text-[#D8F3DC] font-semibold text-sm mt-1">${escapeHtml(loc.role)}</p>
              <p class="text-white/85 text-xs mt-1">${escapeHtml(loc.regionTag)}</p>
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

          <blockquote class="glass-card-subtle border-l-4 border-[#52B788] rounded-r-2xl p-4">
            <p class="text-[11px] font-bold uppercase tracking-wider text-forest-primary mb-1">${tx('ctPhilosophyLabel')}</p>
            <p class="font-display italic text-base text-forest-deep leading-relaxed">${escapeHtml(loc.philosophy)}</p>
          </blockquote>

          <div class="mt-auto pt-3 border-t border-forest-primary/15 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a href="tel:${escapeHtml(f.phoneRaw)}" class="touch-target inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl btn-cta-amber text-xs sm:text-sm shadow-xs no-underline">
              ${icon('phone', 'w-4 h-4', 2.2)}
              <span class="price-mono">${escapeHtml(f.phoneDisplay)}</span>
            </a>
            <a href="${escapeHtml(f.zaloUrl)}" target="_blank" rel="noopener noreferrer" class="touch-target inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#0068FF] hover:bg-[#0055D4] text-white font-semibold text-xs sm:text-sm shadow-xs transition-colors no-underline">
              <span class="w-5 h-5 rounded-full bg-white text-[#0068FF] font-extrabold text-[10px] flex items-center justify-center">Z</span>
              <span>${tx('ctZaloDirect')}</span>
            </a>
          </div>
          ${showQuickFormBtn ? `
            <button type="button" onclick="ContactPage.selectFounderForForm('${escapeHtml(targetKey)}')" class="touch-target w-full py-2 rounded-xl glass-pill text-xs font-semibold text-forest-primary hover:text-forest-deep text-center">
              ${escapeHtml(t('ctSendQuickToFounder', f.name))}
            </button>
          ` : ''}
        </div>
      </article>
    `;
  }

  NSTD.sections.contact.founders = function (showQuickFormBtn = true) {
    const { tx, ui } = NSTD;
    const lang = NSTD.getState().lang;
    const founders = window.NSTD_DATA.FOUNDERS || [];
    return `
      <section class="nstd-section">
        <div class="nstd-container">
          ${ui.sectionHeader({
            eyebrow: tx('ctFoundersEyebrow'),
            title: tx('ctFoundersTitle')
          })}
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-7 lg:gap-8">
            ${founders.map((f, idx) => founderCard(f, lang, showQuickFormBtn, idx)).join('')}
          </div>
        </div>
      </section>
    `;
  };
})(window.NSTD);
