// =============================================================================
// CONTACT SECTION — PAGE HERO
// =============================================================================

(function (NSTD) {
  NSTD.sections.contact.hero = function () {
    const { tx } = NSTD;
    return `
      <section class="py-10 lg:py-14 bg-gradient-to-b from-cream-soft to-cream border-b border-forest-primary/10">
        <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-leaf-mist/70 text-forest-primary text-xs font-bold uppercase tracking-wider mb-3">${tx('ctEyebrow')}</span>
          <h1 class="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-forest-deep mb-4">${tx('ctTitle')}</h1>
          <p class="text-sm sm:text-base lg:text-lg text-body-ink/85 leading-relaxed">${tx('ctSubtitle')}</p>
        </div>
      </section>
    `;
  };
})(window.NSTD);
