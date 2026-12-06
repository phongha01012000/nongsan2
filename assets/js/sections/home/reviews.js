// =============================================================================
// HOME SECTION — CUSTOMER REVIEWS
// =============================================================================

(function (NSTD) {
  function reviewCard(rev, lang) {
    const { t, escapeHtml, icon } = NSTD;
    const pick = (obj) => escapeHtml(obj[lang] || obj.vi);
    return `
      <article class="bg-white rounded-2xl p-6 border border-forest-primary/10 shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between">
        <div>
          <div class="flex items-start justify-between gap-3 mb-4">
            <div class="flex items-center gap-3">
              <div class="w-11 h-11 rounded-full ${rev.avatarBg} font-bold text-sm flex items-center justify-center shrink-0 shadow-xs">${escapeHtml(rev.initials)}</div>
              <div>
                <h3 class="font-bold text-forest-deep text-sm sm:text-base leading-tight">${escapeHtml(rev.name)}</h3>
                <div class="flex items-center gap-1.5 text-xs text-forest-primary mt-0.5">
                  ${icon('check-circle', 'w-3.5 h-3.5 text-leaf-fresh shrink-0')}
                  <span>${t('reviewsVerified')} • ${pick(rev.location)}</span>
                </div>
              </div>
            </div>
            <span class="text-[11px] text-gray-400 shrink-0">${pick(rev.date)}</span>
          </div>

          <div class="flex items-center gap-0.5 mb-3 text-amber-400" aria-label="${rev.rating}/5 stars">
            ${icon('star', 'w-4 h-4').repeat(rev.rating)}
          </div>

          <p class="text-sm text-body-ink leading-relaxed mb-5">“${pick(rev.comment)}”</p>
        </div>

        <div class="pt-3.5 border-t border-gray-100 flex items-center justify-between gap-2 text-xs">
          <span class="text-gray-400 shrink-0">${t('reviewsBoughtLabel')}</span>
          <a href="product-detail.html?id=${encodeURIComponent(rev.productId)}" class="font-semibold text-forest-primary hover:text-forest-deep hover:underline truncate">${pick(rev.productName)}</a>
        </div>
      </article>
    `;
  }

  NSTD.sections.home.reviews = function () {
    const { tx, icon } = NSTD;
    const lang = NSTD.getState().lang;
    const reviews = window.NSTD_DATA.REVIEWS || [];

    return `
      <section id="danh-gia" class="py-14 lg:py-20 bg-cream-soft border-t border-forest-primary/10">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div class="max-w-2xl">
              <span class="inline-block text-xs font-bold uppercase tracking-widest text-forest-primary mb-2">${tx('reviewsEyebrow')}</span>
              <h2 class="font-serif font-bold text-2xl sm:text-3xl lg:text-4xl text-forest-deep">${tx('reviewsTitle')}</h2>
              <p class="text-sm sm:text-base text-body-ink/85 mt-2">${tx('reviewsDesc')}</p>
            </div>
            <div class="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white border border-forest-primary/12 shadow-xs shrink-0">
              <div class="flex items-center text-amber-400">${icon('star', 'w-4 h-4').repeat(5)}</div>
              <span class="text-xs sm:text-sm font-bold text-forest-deep">${tx('reviewsRatingMeta')}</span>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            ${reviews.map(rev => reviewCard(rev, lang)).join('')}
          </div>
        </div>
      </section>
    `;
  };
})(window.NSTD);
