// =============================================================================
// HOME SECTION 02 — AGRICULTURAL PRODUCT & SERVICE CATEGORIES
// =============================================================================

(function (NSTD) {
  NSTD.sections.home.categories = function () {
    const { tx, icon, ui } = NSTD;
    const cards = [
      {
        href: 'products.html?tab=nong-san',
        img: 'assets/images/products/cam-tay-nguyen.jpg',
        countKey: 'cat1Count',
        titleKey: 'cat1Title',
        descKey: 'cat1Desc'
      },
      {
        href: 'products.html?tab=do-uong-duoc-lieu',
        img: 'assets/images/products/cao-ich-mau.jpg',
        countKey: 'cat2Count',
        titleKey: 'cat2Title',
        descKey: 'cat2Desc'
      },
      {
        href: 'services.html',
        img: 'assets/images/services/giong-cay-trong.jpg',
        countKey: 'cat3Count',
        titleKey: 'cat3Title',
        descKey: 'cat3Desc'
      }
    ];

    return `
      <section class="nstd-section">
        <div class="nstd-container">
          ${ui.sectionHeader({
            eyebrow: tx('catSecEyebrow'),
            title: tx('catSecTitle'),
            description: tx('catSecDesc'),
            align: 'center'
          })}

          <div class="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
            ${cards.map((c, idx) => `
              <a href="${c.href}" class="group glass-card glass-card-interactive rounded-2xl overflow-hidden flex flex-col no-underline" data-reveal data-stagger="${idx + 1}">
                <div class="relative aspect-[3/2] overflow-hidden bg-cream-soft">
                  <img src="${c.img}" alt="${tx(c.titleKey)}" loading="lazy" onerror="NSTD.handleImgError(this)" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <span class="absolute top-3 left-3 px-3 py-1 rounded-full badge-leaf-green text-xs shadow-xs">${tx(c.countKey)}</span>
                </div>
                <div class="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 class="font-display font-bold text-xl sm:text-2xl text-forest-deep group-hover:text-forest-primary transition-colors mb-2">${tx(c.titleKey)}</h3>
                    <p class="text-sm text-body-ink leading-relaxed mb-4">${tx(c.descKey)}</p>
                  </div>
                  <span class="inline-flex items-center gap-1.5 text-sm font-bold text-forest-primary group-hover:translate-x-1 transition-transform">
                    <span>${tx('heroCtaExplore')}</span>
                    ${icon('arrow-right', 'w-4 h-4', 2.2)}
                  </span>
                </div>
              </a>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  };
})(window.NSTD);
