// =============================================================================
// HOME SECTION — CATALOG (tabs, region filter, banners, grid shell, empty state)
// Filtering logic & card rendering live in pages/home.page.js
// =============================================================================

(function (NSTD) {
  const TABS = [
    { key: 'all', labelKey: 'tabAll' },
    { key: 'nong-san', labelKey: 'tabProduce' },
    { key: 'do-uong-duoc-lieu', labelKey: 'tabBeverage' },
    { key: 'dich-vu', labelKey: 'tabService' }
  ];

  const REGIONS = [
    { key: 'all', labelKey: 'regionAll' },
    { key: 'tay-nguyen', labelKey: 'regionTN' },
    { key: 'nam-bo', labelKey: 'regionNB' }
  ];

  const FOCUS = 'focus:outline-none focus-visible:ring-2 focus-visible:ring-leaf-fresh/40';

  // Class strings shared with the page controller (active / inactive states)
  NSTD.sections.home.catalogClasses = {
    tab: (active) => `main-tab-btn px-4 sm:px-5 py-2.5 rounded-xl text-sm ${active ? 'font-bold' : 'font-normal'} transition-all flex items-center gap-2 text-forest-deep hover:bg-cream-soft hover:text-forest-primary no-underline ${FOCUS}`,
    tabCount: (active) => `tab-count text-xs px-2 py-0.5 rounded-full bg-cream-soft text-forest-primary ${active ? 'font-bold' : 'font-normal'}`,
    region: (active) => `region-btn px-3.5 py-1.5 rounded-full text-xs sm:text-sm ${active ? 'font-bold' : 'font-normal'} transition-all text-forest-deep hover:bg-white hover:text-forest-primary no-underline ${FOCUS}`
  };

  function countFor(tabKey) {
    const catalog = window.NSTD_DATA.CATALOG || [];
    return tabKey === 'all' ? catalog.length : catalog.filter(i => i.categories.includes(tabKey)).length;
  }

  NSTD.sections.home.catalog = function () {
    const { tx, icon } = NSTD;
    const cls = NSTD.sections.home.catalogClasses;

    const tabs = TABS.map(tab => `
      <button type="button" role="tab" data-tab="${tab.key}" onclick="HomePage.setMainTab('${tab.key}')" class="${cls.tab(false)}">
        <span>${tx(tab.labelKey)}</span>
        <span class="${cls.tabCount(false)}">${countFor(tab.key)}</span>
      </button>
    `).join('');

    const regions = REGIONS.map(r => `
      <button type="button" role="tab" data-region="${r.key}" onclick="HomePage.setRegionFilter('${r.key}')" class="${cls.region(false)}"><span>${tx(r.labelKey)}</span></button>
    `).join('');

    return `
      <section id="san-pham" class="py-12 lg:py-16 scroll-mt-20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span class="inline-block text-xs font-bold uppercase tracking-widest text-forest-primary mb-2">${tx('catalogEyebrow')}</span>
              <h2 class="font-serif font-bold text-2xl sm:text-3xl lg:text-4xl text-forest-deep">${tx('catalogTitle')}</h2>
              <p class="text-sm sm:text-base text-body-ink/85 mt-2 max-w-2xl">${tx('catalogDesc')}</p>
            </div>
            <div id="catalog-result-meta" class="text-sm text-forest-primary font-medium shrink-0"></div>
          </div>

          <div class="bg-white p-1.5 rounded-2xl border border-forest-primary/12 shadow-sm mb-5 overflow-x-auto no-scrollbar">
            <div class="flex items-center gap-1.5 min-w-max" role="tablist">${tabs}</div>
          </div>

          <div id="region-filter-bar" class="hidden flex-wrap items-center justify-between gap-3 mb-6 bg-cream-soft/90 px-4 py-3 rounded-xl border border-forest-primary/10">
            <div class="flex flex-wrap items-center gap-2" role="tablist">
              <span class="text-xs font-bold uppercase tracking-wider text-forest-deep/80 mr-1">${tx('regionFilterLabel')}</span>
              ${regions}
            </div>
            <span class="text-xs text-forest-primary hidden sm:inline">${tx('regionHint')}</span>
          </div>

          <div id="search-active-banner" class="hidden mb-6 px-4 py-3 rounded-xl bg-leaf-mist/50 border border-leaf-fresh/40 flex items-center justify-between gap-3 text-sm">
            <p class="text-forest-deep">
              <span>${tx('searchActiveLabel')}</span> <strong id="search-keyword-label" class="text-forest-primary"></strong>
            </p>
            <button type="button" onclick="NSTD.clearSearch()" class="text-xs font-semibold text-forest-primary hover:underline shrink-0">${tx('clearFilter')}</button>
          </div>

          <div id="service-tab-banner" class="hidden mb-6 rounded-2xl bg-gradient-to-r from-forest-deep to-forest-primary text-white p-6 sm:p-8 shadow-soft">
            <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div class="max-w-2xl">
                <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-leaf-mist text-xs font-semibold mb-3">${tx('serviceBannerTag')}</span>
                <h3 class="font-serif font-bold text-xl sm:text-2xl mb-2">${tx('serviceBannerTitle')}</h3>
                <p class="text-sm sm:text-base text-white/85 leading-relaxed">${tx('serviceBannerDesc')}</p>
              </div>
              <button type="button" onclick="NSTD.openConsultModal('dv-tu-van-canh-tac')"
                class="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-cta-warm hover:bg-cta-hover text-forest-deep font-bold text-sm shadow-md transition-all shrink-0">
                ${icon('calendar', 'w-4 h-4', 2.2)}
                <span>${tx('serviceBannerBtn')}</span>
              </button>
            </div>
          </div>

          <div id="catalog-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"></div>

          <div id="catalog-empty" class="hidden text-center py-16 px-4 bg-white rounded-2xl border border-forest-primary/10">
            <div class="w-14 h-14 rounded-2xl bg-leaf-mist/60 text-forest-primary mx-auto flex items-center justify-center mb-4">
              ${icon('search', 'w-7 h-7', 1.8)}
            </div>
            <h3 class="font-bold text-lg text-forest-deep mb-1">${tx('emptyTitle')}</h3>
            <p class="text-sm text-body-ink/80 mb-5">${tx('emptyDesc')}</p>
            <button type="button" onclick="HomePage.resetFilters()" class="px-5 py-2.5 rounded-xl bg-forest-primary hover:bg-forest-deep text-white text-sm font-semibold transition-colors">${tx('emptyBtn')}</button>
          </div>

          <div id="alcohol-notice" class="mt-8 p-4 rounded-xl bg-amber-50/90 border border-amber-200/80 flex items-start gap-3 text-xs sm:text-sm text-amber-900">
            <span class="inline-flex items-center justify-center w-7 h-7 rounded-full bg-amber-500 text-white font-bold text-xs shrink-0 mt-0.5">18+</span>
            <p class="leading-relaxed">${NSTD.t('alcoholNotice')}</p>
          </div>
        </div>
      </section>
    `;
  };
})(window.NSTD);
