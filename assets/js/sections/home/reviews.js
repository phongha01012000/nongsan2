// =============================================================================
// HOME SECTION 08 — VERIFIED CUSTOMER TESTIMONIALS (Minimal Neutral Background)
// =============================================================================

(function (NSTD) {
  function reviewCard(rev, lang, idx) {
    const { t, escapeHtml, icon } = NSTD;
    const pick = (obj) => escapeHtml(obj[lang] || obj.vi);
    return `
      <article class="glass-card glass-card-interactive rounded-2xl p-6 flex flex-col justify-between" data-reveal data-stagger="${(idx % 3) + 1}">
        <div>
          <div class="flex items-start justify-between gap-3 mb-4">
            <div class="flex items-center gap-3">
              <div class="w-11 h-11 rounded-full bg-[#2D6A4F] text-white font-bold text-sm flex items-center justify-center shrink-0">${escapeHtml(rev.initials)}</div>
              <div>
                <h3 class="font-bold text-forest-deep text-sm sm:text-base leading-tight">${escapeHtml(rev.name)}</h3>
                <div class="flex items-center gap-1.5 text-xs text-forest-primary mt-0.5">
                  ${icon('check-circle', 'w-3.5 h-3.5 text-leaf-fresh shrink-0')}
                  <span>${t('reviewsVerified')} • ${pick(rev.location)}</span>
                </div>
              </div>
            </div>
            <span class="text-[11px] text-body-ink opacity-70 shrink-0">${pick(rev.date)}</span>
          </div>

          <div class="flex items-center gap-0.5 mb-3 text-[#D97706]" aria-label="${rev.rating}/5 stars">
            ${icon('star', 'w-4 h-4').repeat(rev.rating)}
          </div>

          <p class="text-sm text-body-ink leading-relaxed mb-5">“${pick(rev.comment)}”</p>
        </div>

        <div class="pt-3.5 border-t border-forest-primary/12 flex items-center justify-between gap-2 text-xs">
          <span class="text-body-ink opacity-75 shrink-0">${t('reviewsBoughtLabel')}</span>
          <a href="product-detail.html?id=${encodeURIComponent(rev.productId)}" class="font-semibold text-forest-primary hover:text-forest-deep truncate no-underline">${pick(rev.productName)}</a>
        </div>
      </article>
    `;
  }

  NSTD.sections.home.reviews = function () {
    const { tx, icon, ui } = NSTD;
    const lang = NSTD.getState().lang;
    const reviews = window.NSTD_DATA.REVIEWS || [];

    const ratingBadge = `
      <div class="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full glass-card">
        <div class="flex items-center text-[#D97706]">${icon('star', 'w-4 h-4').repeat(5)}</div>
        <span class="price-mono text-xs sm:text-sm font-bold text-forest-deep">${tx('reviewsRatingMeta')}</span>
      </div>
    `;

    return `
      <section id="danh-gia" class="nstd-section">
        <div class="nstd-container">
          ${ui.sectionHeader({
            eyebrow: tx('reviewsEyebrow'),
            title: tx('reviewsTitle'),
            description: tx('reviewsDesc'),
            actionHtml: ratingBadge
          })}

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            ${reviews.map((rev, idx) => reviewCard(rev, lang, idx)).join('')}
          </div>
        </div>
      </section>
    `;
  };
})(window.NSTD);
