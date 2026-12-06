// =============================================================================
// CONTACT SECTION — ACCESSIBLE GLASS INQUIRY FORM (Inline Field Validation)
// =============================================================================

(function (NSTD) {
  const REQ = '<span class="text-error-red">*</span>';

  NSTD.sections.contact.form = function () {
    const { tx, icon } = NSTD;
    return `
      <div class="lg:col-span-7 glass-card rounded-3xl p-6 sm:p-8" data-reveal>
        <span class="inline-block text-xs font-bold uppercase tracking-widest text-forest-primary mb-1.5">${tx('ctFormEyebrow')}</span>
        <h2 class="type-headline-md text-forest-deep mb-1.5">${tx('ctFormTitle')}</h2>
        <p class="text-sm text-body-ink mb-6">${tx('ctFormSub')}</p>

        <form id="contact-form" onsubmit="ContactPage.submitContactForm(event)" novalidate class="space-y-4">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label for="contact-name" class="block text-sm font-semibold text-forest-deep mb-1.5">${tx('authFullName')} ${REQ}</label>
              <input id="contact-name" type="text" placeholder="${tx('authFullNamePh')}" class="nstd-input" oninput="NSTD.clearFieldError('contact-name')" />
            </div>
            <div>
              <label for="contact-phone" class="block text-sm font-semibold text-forest-deep mb-1.5">${tx('consultPhone')} ${REQ}</label>
              <input id="contact-phone" type="tel" placeholder="${tx('authPhonePh')}" class="nstd-input" oninput="NSTD.clearFieldError('contact-phone')" />
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label for="contact-email" class="block text-sm font-semibold text-forest-deep mb-1.5">${tx('authEmail')}</label>
              <input id="contact-email" type="email" placeholder="${tx('authEmailPh')}" class="nstd-input" />
            </div>
            <div>
              <label for="contact-target" class="block text-sm font-semibold text-forest-deep mb-1.5">${tx('ctFormTarget')}</label>
              <select id="contact-target" class="nstd-input">
                <option value="tu">${tx('ctFormTargetTu')}</option>
                <option value="duc">${tx('ctFormTargetDuc')}</option>
                <option value="all">${tx('ctFormTargetAll')}</option>
              </select>
            </div>
          </div>

          <div>
            <label for="contact-message" class="block text-sm font-semibold text-forest-deep mb-1.5">${tx('ctFormMessage')} ${REQ}</label>
            <textarea id="contact-message" rows="4" placeholder="${tx('ctFormMessagePh')}" class="nstd-input resize-none" oninput="NSTD.clearFieldError('contact-message')"></textarea>
          </div>

          <button type="submit" class="touch-target w-full sm:w-auto px-8 py-3.5 rounded-xl btn-cta-amber text-sm sm:text-base shadow-xs">${tx('ctFormSubmit')}</button>
        </form>

        <div id="contact-success" class="hidden mt-5 p-5 rounded-2xl glass-card-subtle border border-[#52B788]/50 space-y-3">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-full bg-[#2D6A4F] text-white flex items-center justify-center shrink-0">
              ${icon('tick', 'w-5 h-5', 2.4)}
            </div>
            <div>
              <h3 class="font-bold text-forest-deep text-base">${tx('ctFormSuccessTitle')}</h3>
              <p class="text-xs sm:text-sm text-body-ink">${tx('ctFormSuccessDesc')}</p>
            </div>
          </div>
          <div id="contact-success-summary" class="glass-pill rounded-xl p-4 text-xs sm:text-sm text-forest-deep space-y-1"></div>
        </div>
      </div>
    `;
  };
})(window.NSTD);
