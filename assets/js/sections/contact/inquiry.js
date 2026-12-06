// =============================================================================
// CONTACT SECTION — INQUIRY BLOCK (composes form + locations in a 12-col grid)
// =============================================================================

(function (NSTD) {
  NSTD.sections.contact.inquiry = function () {
    const S = NSTD.sections.contact;
    return `
      <section class="py-12 lg:py-16 bg-cream-soft border-t border-forest-primary/10">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            ${S.form()}
            ${S.locations()}
          </div>
        </div>
      </section>
    `;
  };
})(window.NSTD);
