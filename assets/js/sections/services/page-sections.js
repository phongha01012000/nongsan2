// =============================================================================
// AGRICULTURAL SERVICES PAGE SECTIONS (design/design.md Page Pattern #4)
// Service Hero -> Services List -> 4-Step Process -> Benefits -> Tech Specs -> Reviews -> CTA
// =============================================================================

(function (NSTD) {
  const SRV = NSTD.sections.services;

  SRV.hero = function () {
    const { t, tx, icon, ui } = NSTD;
    const heroImg = window.NSTD_DATA.BACKGROUNDS.servicesHero;

    return `
      <section class="relative pt-5 pb-8 lg:pt-8 lg:pb-12">
        <div class="nstd-container">
          <div class="relative rounded-3xl overflow-hidden min-h-[420px] flex items-center px-6 py-10 sm:px-10 lg:px-14 isolate shadow-card-hover">
            <img src="${heroImg}" alt="Chuyên gia kỹ thuật nông nghiệp khảo sát vườn" fetchpriority="high" onerror="NSTD.handleImgError(this)" class="absolute inset-0 w-full h-full object-cover -z-20" />
            <div class="absolute inset-0 scrim-hero-dark -z-10" aria-hidden="true"></div>

            <div class="max-w-3xl space-y-4">
              ${ui.breadcrumb([
                { label: t('pdBreadcrumbHome'), href: 'index.html' },
                { label: t('navServices') }
              ], true)}
              <span class="inline-block px-3.5 py-1 rounded-full badge-leaf-green text-xs uppercase tracking-wider" data-reveal>${tx('srvHeroEyebrow')}</span>
              <h1 class="type-display-lg text-white" data-reveal data-stagger="1">${tx('srvHeroTitle')}</h1>
              <p class="text-white/90 text-base sm:text-lg leading-relaxed max-w-2xl" data-reveal data-stagger="2">${tx('srvHeroDesc')}</p>
              <div class="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5" data-reveal data-stagger="3">
                <button type="button" onclick="NSTD.openConsultModal('dv-tu-van-canh-tac', this)" class="touch-target inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl btn-cta-amber text-sm sm:text-base shadow-lg">
                  ${icon('calendar', 'w-4 h-4', 2.2)}
                  <span>${tx('btnBookConsult')}</span>
                </button>
                <a href="contact.html" class="touch-target inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl glass-on-hero hover:bg-white/20 text-white font-semibold text-sm sm:text-base transition-colors no-underline">
                  <span>${tx('pdCallExpert')}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  };

  SRV.benefitsAndSpecs = function () {
    const { tx, icon, ui } = NSTD;
    const benefits = [
      { iconName: 'leaf', titleKey: 'srvBen1Title', descKey: 'srvBen1Desc' },
      { iconName: 'user', titleKey: 'srvBen2Title', descKey: 'srvBen2Desc' },
      { iconName: 'shield', titleKey: 'srvBen3Title', descKey: 'srvBen3Desc' }
    ];

    const specs = [
      ['srvTech1Label', 'srvTech1Val'],
      ['srvTech2Label', 'srvTech2Val'],
      ['srvTech3Label', 'srvTech3Val']
    ];

    const content = `
      ${ui.sectionHeader({
        eyebrow: tx('srvBenefitEyebrow'),
        title: tx('srvBenefitTitle'),
        align: 'center'
      })}

      <div class="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 mb-10">
        ${benefits.map((b, idx) => `
          <div class="glass-card glass-card-interactive rounded-2xl p-6" data-reveal data-stagger="${idx + 1}">
            <div class="w-12 h-12 rounded-xl badge-leaf-green flex items-center justify-center mb-4">
              ${icon(b.iconName, 'w-6 h-6', 1.9)}
            </div>
            <h3 class="font-display font-bold text-xl sm:text-2xl text-forest-deep mb-2">${tx(b.titleKey)}</h3>
            <p class="text-sm text-body-ink leading-relaxed">${tx(b.descKey)}</p>
          </div>
        `).join('')}
      </div>

      <div class="glass-card rounded-3xl p-6 sm:p-8" data-reveal>
        <h3 class="font-display font-bold text-2xl text-forest-deep mb-4">${tx('srvTechTitle')}</h3>
        <dl class="divide-y divide-forest-primary/15 text-sm">
          ${specs.map(([lKey, vKey]) => `
            <div class="py-3.5 grid grid-cols-1 md:grid-cols-12 gap-2">
              <dt class="md:col-span-4 font-semibold text-forest-primary">${tx(lKey)}</dt>
              <dd class="md:col-span-8 text-forest-deep font-medium">${tx(vKey)}</dd>
            </div>
          `).join('')}
        </dl>
      </div>
    `;

    return ui.layeredSection({
      bgImage: window.NSTD_DATA.BACKGROUNDS.nurseryFeature,
      scrimClass: 'scrim-editorial-glass',
      content
    });
  };

  SRV.reviewsAndCta = function () {
    const { t, tx, escapeHtml, icon } = NSTD;
    const lang = NSTD.getState().lang;
    const reviews = (window.NSTD_DATA.REVIEWS || []).slice(0, 3);
    const pick = (obj) => escapeHtml(obj[lang] || obj.vi);

    return `
      <section class="nstd-section">
        <div class="nstd-container space-y-12">
          <div>
            <h2 class="type-headline-lg text-forest-deep text-center mb-8">${tx('reviewsTitle')}</h2>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              ${reviews.map((rev, idx) => `
                <article class="glass-card rounded-2xl p-6 flex flex-col justify-between" data-reveal data-stagger="${idx + 1}">
                  <div>
                    <div class="flex items-center gap-3 mb-3">
                      <div class="w-10 h-10 rounded-full bg-[#2D6A4F] text-white font-bold text-xs flex items-center justify-center">${escapeHtml(rev.initials)}</div>
                      <div>
                        <p class="font-bold text-sm text-forest-deep">${escapeHtml(rev.name)}</p>
                        <p class="text-xs text-forest-primary">${pick(rev.location)}</p>
                      </div>
                    </div>
                    <p class="text-sm text-body-ink leading-relaxed">“${pick(rev.comment)}”</p>
                  </div>
                </article>
              `).join('')}
            </div>
          </div>

          <div class="rounded-3xl bg-gradient-to-r from-[#1B4332] to-[#2D6A4F] text-white p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-card-hover" data-reveal>
            <div class="max-w-2xl space-y-2">
              <span class="inline-block px-3 py-1 rounded-full badge-leaf-green text-xs">${tx('serviceBannerTag')}</span>
              <h2 class="type-headline-lg text-white">${tx('serviceBannerTitle')}</h2>
              <p class="text-sm sm:text-base text-white/90">${tx('serviceBannerDesc')}</p>
            </div>
            <button type="button" onclick="NSTD.openConsultModal('dv-tu-van-canh-tac', this)" class="touch-target inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl btn-cta-amber text-sm sm:text-base shrink-0">
              ${icon('calendar', 'w-5 h-5', 2.2)}
              <span>${tx('btnBookConsult')}</span>
            </button>
          </div>
        </div>
      </section>
    `;
  };
})(window.NSTD);
