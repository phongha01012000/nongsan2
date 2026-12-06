// =============================================================================
// CONTACT SECTION — ACCESSIBLE FAQ ACCORDION
// =============================================================================

(function (NSTD) {
  NSTD.sections.contact.faq = function () {
    const { tx, icon, ui } = NSTD;
    const items = [
      ['faq1Q', 'faq1A'],
      ['faq2Q', 'faq2A'],
      ['faq3Q', 'faq3A']
    ];

    return `
      <section class="nstd-section">
        <div class="nstd-container max-w-4xl">
          ${ui.sectionHeader({
            eyebrow: tx('ctFaqEyebrow'),
            title: tx('ctFaqTitle'),
            align: 'center'
          })}

          <div class="space-y-3.5">
            ${items.map(([qKey, aKey], idx) => `
              <details class="group glass-card rounded-2xl p-5 sm:p-6" ${idx === 0 ? 'open' : ''} data-reveal data-stagger="${idx + 1}">
                <summary class="touch-target list-none cursor-pointer flex items-center justify-between gap-4 font-bold text-base sm:text-lg text-forest-deep">
                  <span>${tx(qKey)}</span>
                  <span class="w-8 h-8 rounded-full glass-pill flex items-center justify-center shrink-0 group-open:rotate-180 transition-transform">
                    ${icon('chevron-down', 'w-4 h-4 text-forest-primary')}
                  </span>
                </summary>
                <p class="mt-3 pt-3 border-t border-forest-primary/12 text-sm sm:text-base text-body-ink leading-relaxed">${tx(aKey)}</p>
              </details>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  };
})(window.NSTD);
