// =============================================================================
// CONTACT SECTION — QUICK INQUIRY FORM
// =============================================================================

(function (NSTD) {
  const INPUT = 'w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-forest-primary focus:ring-2 focus:ring-leaf-fresh/25 focus:outline-none text-sm';
  const REQ = '<span class="text-red-500">*</span>';

  NSTD.sections.contact.form = function () {
    const { tx, icon } = NSTD;
    return `
      <div class="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-forest-primary/12 shadow-soft">
        <span class="inline-block text-xs font-bold uppercase tracking-widest text-forest-primary mb-1.5">${tx('ctFormEyebrow')}</span>
        <h2 class="font-serif font-bold text-2xl text-forest-deep mb-1.5">${tx('ctFormTitle')}</h2>
        <p class="text-sm text-body-ink/80 mb-6">${tx('ctFormSub')}</p>

        <form id="contact-form" onsubmit="ContactPage.submitContactForm(event)" class="space-y-4">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label for="contact-name" class="block text-sm font-semibold text-forest-deep mb-1.5">${tx('authFullName')} ${REQ}</label>
              <input id="contact-name" type="text" required placeholder="${tx('authFullNamePh')}" class="${INPUT}" />
            </div>
            <div>
              <label for="contact-phone" class="block text-sm font-semibold text-forest-deep mb-1.5">${tx('consultPhone')} ${REQ}</label>
              <input id="contact-phone" type="tel" required placeholder="${tx('authPhonePh')}" class="${INPUT}" />
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label for="contact-email" class="block text-sm font-semibold text-forest-deep mb-1.5">${tx('authEmail')}</label>
              <input id="contact-email" type="email" placeholder="${tx('authEmailPh')}" class="${INPUT}" />
            </div>
            <div>
              <label for="contact-target" class="block text-sm font-semibold text-forest-deep mb-1.5">${tx('ctFormTarget')}</label>
              <select id="contact-target" class="${INPUT} bg-white">
                <option value="tu">${tx('ctFormTargetTu')}</option>
                <option value="duc">${tx('ctFormTargetDuc')}</option>
                <option value="all">${tx('ctFormTargetAll')}</option>
              </select>
            </div>
          </div>

          <div>
            <label for="contact-message" class="block text-sm font-semibold text-forest-deep mb-1.5">${tx('ctFormMessage')} ${REQ}</label>
            <textarea id="contact-message" rows="4" required placeholder="${tx('ctFormMessagePh')}" class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-forest-primary focus:ring-2 focus:ring-leaf-fresh/25 focus:outline-none text-sm resize-none"></textarea>
          </div>

          <button type="submit" class="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-cta-warm hover:bg-cta-hover text-forest-deep font-bold text-sm sm:text-base shadow-sm transition-colors">${tx('ctFormSubmit')}</button>
        </form>

        <div id="contact-success" class="hidden mt-4 p-5 rounded-2xl bg-leaf-mist/50 border border-leaf-fresh/50 space-y-3">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-full bg-forest-primary text-white flex items-center justify-center shrink-0">
              ${icon('tick', 'w-5 h-5', 2.4)}
            </div>
            <div>
              <h3 class="font-bold text-forest-deep text-base">${tx('ctFormSuccessTitle')}</h3>
              <p class="text-xs sm:text-sm text-body-ink/85">${tx('ctFormSuccessDesc')}</p>
            </div>
          </div>
          <div id="contact-success-summary" class="bg-white rounded-xl p-4 text-xs sm:text-sm text-forest-deep space-y-1 border border-forest-primary/10"></div>
        </div>
      </div>
    `;
  };
})(window.NSTD);
