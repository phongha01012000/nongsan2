// =============================================================================
// ABOUT & ORIGIN PAGE SECTIONS (design/design.md Page Pattern #5)
// Brand Story Hero -> Intro & Mission/Values -> 2 Regions -> Founders -> Traceability -> Sustainability -> Final CTA
// =============================================================================

(function (NSTD) {
  const ABT = NSTD.sections.about;

  ABT.hero = function () {
    const { t, tx, ui } = NSTD;
    const heroImg = window.NSTD_DATA.BACKGROUNDS.farmingStory;
    return `
      <section class="relative pt-5 pb-8 lg:pt-8 lg:pb-12">
        <div class="nstd-container">
          <div class="relative rounded-3xl overflow-hidden min-h-[400px] flex items-center px-6 py-10 sm:px-10 lg:px-14 isolate shadow-card-hover">
            <img src="${heroImg}" alt="Câu chuyện thương hiệu Nông Sản Tú Đức" fetchpriority="high" onerror="NSTD.handleImgError(this)" class="absolute inset-0 w-full h-full object-cover -z-20" />
            <div class="absolute inset-0 scrim-hero-dark -z-10" aria-hidden="true"></div>
            <div class="max-w-3xl space-y-4">
              ${ui.breadcrumb([
                { label: t('pdBreadcrumbHome'), href: 'index.html' },
                { label: t('navAbout') }
              ], true)}
              <span class="inline-block px-3.5 py-1 rounded-full badge-leaf-green text-xs uppercase tracking-wider" data-reveal>${tx('abtHeroEyebrow')}</span>
              <h1 class="type-display-lg text-white" data-reveal data-stagger="1">${tx('abtHeroTitle')}</h1>
              <p class="text-white/90 text-base sm:text-lg leading-relaxed max-w-2xl" data-reveal data-stagger="2">${tx('abtHeroDesc')}</p>
            </div>
          </div>
        </div>
      </section>
    `;
  };

  ABT.missionAndTraceability = function () {
    const { t, tx, icon, ui } = NSTD;
    const values = [
      { iconName: 'pin', titleKey: 'abtVal1Title', descKey: 'abtVal1Desc' },
      { iconName: 'shield', titleKey: 'abtVal2Title', descKey: 'abtVal2Desc' },
      { iconName: 'leaf', titleKey: 'abtVal3Title', descKey: 'abtVal3Desc' }
    ];

    return `
      <section class="nstd-section">
        <div class="nstd-container space-y-12">
          ${ui.sectionHeader({
            eyebrow: tx('abtMissionEyebrow'),
            title: tx('abtMissionTitle'),
            description: tx('storyP2'),
            align: 'center'
          })}

          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            ${values.map((v, idx) => `
              <article class="glass-card glass-card-interactive rounded-2xl p-6 sm:p-7" data-reveal data-stagger="${idx + 1}">
                <div class="w-12 h-12 rounded-xl badge-leaf-green flex items-center justify-center mb-4">
                  ${icon(v.iconName, 'w-6 h-6', 1.9)}
                </div>
                <h3 class="font-display font-bold text-xl sm:text-2xl text-forest-deep mb-2">${tx(v.titleKey)}</h3>
                <p class="text-sm text-body-ink leading-relaxed">${tx(v.descKey)}</p>
              </article>
            `).join('')}
          </div>

          <div class="glass-card rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center" data-reveal>
            <div class="lg:col-span-7 space-y-3">
              <span class="inline-block text-xs font-bold uppercase tracking-widest text-forest-primary">${tx('abtTraceEyebrow')}</span>
              <h2 class="type-headline-md text-forest-deep">${tx('abtTraceTitle')}</h2>
              <p class="text-sm sm:text-base text-body-ink leading-relaxed">${tx('abtTraceDesc')}</p>
            </div>
            <div class="lg:col-span-5 grid grid-cols-2 gap-3">
              <div class="glass-card-subtle rounded-2xl p-4">
                <span class="price-mono font-bold text-base sm:text-lg text-forest-primary block mb-1">TN-BMT / DM / KP / DL</span>
                <p class="text-xs text-body-ink font-medium">${tx('regTNTitle')} (${NSTD.getState().lang === 'en' ? 'Dak Lak, Dak Nong' : 'Đắk Lắk, Đắk Nông'})</p>
              </div>
              <div class="glass-card-subtle rounded-2xl p-4">
                <span class="price-mono font-bold text-base sm:text-lg text-forest-primary block mb-1">NB-CT / TG / DT</span>
                <p class="text-xs text-body-ink font-medium">${tx('regNBTitle')} (${NSTD.getState().lang === 'en' ? 'Can Tho, Tien Giang, Dong Thap' : 'Cần Thơ, Tiền Giang, Đồng Tháp'})</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  };
})(window.NSTD);
