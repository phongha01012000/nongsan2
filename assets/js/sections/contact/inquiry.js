// =============================================================================
// CONTACT SECTION — 4-LAYER INQUIRY BLOCK (Form + Locations)
// =============================================================================

(function (NSTD) {
  NSTD.sections.contact.inquiry = function () {
    const S = NSTD.sections.contact;
    const content = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        ${S.form()}
        ${S.locations()}
      </div>
    `;

    return NSTD.ui.layeredSection({
      bgImage: window.NSTD_DATA.BACKGROUNDS.sustainability,
      scrimClass: 'scrim-light-glass',
      content
    });
  };
})(window.NSTD);
