// =============================================================================
// HOME SECTION 04 — REGIONAL AGRICULTURE (Tây Nguyên Basalt vs Nam Bộ Alluvial)
// Never swap regional imagery (design/design.md)
// =============================================================================

(function (NSTD) {
  NSTD.sections.home.regions = function () {
    const { tx, icon, ui } = NSTD;
    const BG = window.NSTD_DATA.BACKGROUNDS;

    const regions = [
      {
        img: BG.regionTayNguyen,
        alt: 'Đồi cà phê đất đỏ bazan sương sớm vùng Tây Nguyên',
        tagKey: 'regTNTag',
        titleKey: 'regTNTitle',
        descKey: 'regTNDesc',
        itemsKey: 'regTNItems',
        ctaKey: 'regTNCta',
        href: 'san-pham.html?tab=nong-san&region=tay-nguyen'
      },
      {
        img: BG.regionNamBo,
        alt: 'Miệt vườn cây ăn trái nhiệt đới phù sa Nam Bộ',
        tagKey: 'regNBTag',
        titleKey: 'regNBTitle',
        descKey: 'regNBDesc',
        itemsKey: 'regNBItems',
        ctaKey: 'regNBCta',
        href: 'san-pham.html?tab=nong-san&region=nam-bo'
      }
    ];

    return `
      <section class="nstd-section">
        <div class="nstd-container">
          ${ui.sectionHeader({
            eyebrow: tx('regSecEyebrow'),
            title: tx('regSecTitle'),
            description: tx('regSecDesc'),
            align: 'center'
          })}

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            ${regions.map((r, idx) => `
              <article class="relative rounded-3xl overflow-hidden min-h-[420px] flex flex-col justify-end p-6 sm:p-8 shadow-card-hover isolate group" data-reveal data-stagger="${idx + 1}">
                <img src="${r.img}" alt="${r.alt}" loading="lazy" onerror="NSTD.handleImgError(this)" class="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 -z-20" />
                <div class="absolute inset-0 scrim-hero-bottom -z-10" aria-hidden="true"></div>

                <div class="glass-on-hero rounded-2xl p-5 sm:p-6 space-y-3">
                  <span class="inline-block px-3 py-1 rounded-full badge-leaf-green text-xs">${tx(r.tagKey)}</span>
                  <h3 class="font-display font-bold text-2xl sm:text-3xl text-white leading-tight">${tx(r.titleKey)}</h3>
                  <p class="text-sm text-white/90 leading-relaxed">${tx(r.descKey)}</p>
                  <p class="price-mono text-xs text-[#D8F3DC] pt-1">${tx(r.itemsKey)}</p>
                  <div class="pt-2">
                    <a href="${r.href}" class="touch-target inline-flex items-center gap-2 px-5 py-2.5 rounded-xl btn-cta-amber text-xs sm:text-sm no-underline">
                      <span>${tx(r.ctaKey)}</span>
                      ${icon('arrow-right', 'w-4 h-4', 2.3)}
                    </a>
                  </div>
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  };
})(window.NSTD);
