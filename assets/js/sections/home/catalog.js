// =============================================================================
// CATALOG SECTION — HERO, BREADCRUMB, TABS, REGION CHIPS, SORT, GRID & LOAD MORE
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

  NSTD.sections.home.catalogClasses = {
    tab: (active) => `main-tab-btn touch-target px-4 sm:px-5 py-2.5 rounded-full text-sm transition-all flex items-center gap-2 text-forest-deep ${active ? 'glass-nav-active font-bold' : 'font-normal hover:bg-forest-primary/10 hover:text-forest-primary'}`,
    tabCount: (active) => `tab-count price-mono text-xs px-2 py-0.5 rounded-full ${active ? 'bg-[#2D6A4F] text-white font-bold' : 'glass-pill text-forest-primary font-medium'}`,
    region: (active) => `region-btn touch-target px-4 py-2 rounded-full text-xs sm:text-sm transition-all text-forest-deep ${active ? 'glass-nav-active font-bold' : 'glass-pill font-normal hover:text-forest-primary'}`
  };

  function countFor(tabKey) {
    const catalog = window.NSTD_DATA.CATALOG || [];
    return tabKey === 'all' ? catalog.length : catalog.filter(i => i.categories.includes(tabKey)).length;
  }

  NSTD.sections.home.catalogHero = function () {
    const { tx, ui } = NSTD;
    const heroImg = window.NSTD_DATA.BACKGROUNDS.regionTayNguyen;
    return `
      <section class="relative pt-5 pb-4 lg:pt-7 lg:pb-6">
        <div class="nstd-container">
          <div class="relative rounded-3xl overflow-hidden px-6 py-9 sm:px-10 sm:py-12 isolate shadow-soft">
            <img src="${heroImg}" alt="" aria-hidden="true" fetchpriority="high" onerror="NSTD.handleImgError(this)" class="absolute inset-0 w-full h-full object-cover -z-20" />
            <div class="absolute inset-0 scrim-hero-dark -z-10" aria-hidden="true"></div>
            <div class="max-w-3xl space-y-3">
              ${ui.breadcrumb([
                { label: NSTD.t('pdBreadcrumbHome'), href: 'index.html' },
                { label: NSTD.t('pdBreadcrumbCatalog') }
              ], true)}
              <span class="inline-block px-3 py-1 rounded-full badge-leaf-green text-xs uppercase tracking-wider">${tx('catalogEyebrow')}</span>
              <h1 class="type-display-lg text-white">${tx('catalogTitle')}</h1>
              <p class="text-sm sm:text-base text-white/90 max-w-2xl leading-relaxed">${tx('catalogDesc')}</p>
            </div>
          </div>
        </div>
      </section>
    `;
  };

  NSTD.sections.home.catalog = function () {
    const { tx, icon } = NSTD;
    const cls = NSTD.sections.home.catalogClasses;

    const tabs = TABS.map(tab => `
      <button type="button" role="tab" data-tab="${tab.key}" onclick="CatalogPage.setMainTab('${tab.key}')" class="${cls.tab(false)}">
        <span>${tx(tab.labelKey)}</span>
        <span class="${cls.tabCount(false)}">${countFor(tab.key)}</span>
      </button>
    `).join('');

    const regions = REGIONS.map(r => `
      <button type="button" role="tab" data-region="${r.key}" onclick="CatalogPage.setRegionFilter('${r.key}')" class="${cls.region(false)}"><span>${tx(r.labelKey)}</span></button>
    `).join('');

    return `
      <section id="san-pham" class="py-8 lg:py-12">
        <div class="nstd-container">
          <!-- Category Tabs + Sort & Inline Search Bar -->
          <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-5">
            <div class="glass-card p-1.5 rounded-full overflow-x-auto no-scrollbar">
              <div class="flex items-center gap-1 min-w-max" role="tablist">${tabs}</div>
            </div>

            <div class="flex flex-wrap sm:flex-nowrap items-center gap-3">
              <div class="relative flex-1 sm:w-56">
                <label for="catalog-inline-search" class="sr-only">${tx('searchPlaceholder')}</label>
                <input id="catalog-inline-search" type="search" placeholder="${tx('searchPlaceholder')}" oninput="CatalogPage.onInlineSearch(this.value)" class="nstd-input pl-9 pr-4 rounded-full text-xs sm:text-sm" />
                ${icon('search', 'w-4 h-4 text-forest-primary absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none')}
              </div>

              <div class="flex items-center gap-2 shrink-0">
                <label for="catalog-sort" class="text-xs font-semibold text-forest-deep whitespace-nowrap">${tx('sortLabel')}</label>
                <select id="catalog-sort" onchange="CatalogPage.setSort(this.value)" class="nstd-input py-2 px-3 rounded-full text-xs sm:text-sm w-auto">
                  <option value="featured">${tx('sortFeatured')}</option>
                  <option value="price-asc">${tx('sortPriceAsc')}</option>
                  <option value="price-desc">${tx('sortPriceDesc')}</option>
                  <option value="name-asc">${tx('sortNameAsc')}</option>
                </select>
              </div>
            </div>
          </div>

          <!-- Region Chips & Result Counter -->
          <div class="flex flex-wrap items-center justify-between gap-3 mb-6 glass-card-subtle px-4 py-3 rounded-2xl">
            <div id="region-filter-bar" class="flex flex-wrap items-center gap-2" role="tablist">
              <span class="text-xs font-bold uppercase tracking-wider text-forest-deep mr-1">${tx('regionFilterLabel')}</span>
              ${regions}
            </div>
            <div id="catalog-result-meta" class="price-mono text-xs sm:text-sm text-forest-primary font-semibold ml-auto"></div>
          </div>

          <div id="search-active-banner" class="hidden mb-6 px-4 py-3 rounded-2xl glass-card flex items-center justify-between gap-3 text-sm">
            <p class="text-forest-deep">
              <span>${tx('searchActiveLabel')}</span> <strong id="search-keyword-label" class="text-forest-primary"></strong>
            </p>
            <button type="button" onclick="CatalogPage.resetFilters()" class="touch-target px-3 py-1.5 rounded-xl glass-pill text-xs font-bold text-forest-primary shrink-0">${tx('clearFilter')}</button>
          </div>

          <div id="service-tab-banner" class="hidden mb-6 rounded-2xl bg-gradient-to-r from-[#1B4332] to-[#2D6A4F] text-white p-6 sm:p-8 shadow-soft">
            <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div class="max-w-2xl">
                <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full badge-leaf-green text-xs mb-3">${tx('serviceBannerTag')}</span>
                <h2 class="font-display font-bold text-2xl sm:text-3xl mb-2">${tx('serviceBannerTitle')}</h2>
                <p class="text-sm sm:text-base text-white/90 leading-relaxed">${tx('serviceBannerDesc')}</p>
              </div>
              <button type="button" onclick="NSTD.openConsultModal('dv-tu-van-canh-tac', this)"
                class="touch-target inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl btn-cta-amber text-sm shadow-md shrink-0">
                ${icon('calendar', 'w-4 h-4', 2.2)}
                <span>${tx('serviceBannerBtn')}</span>
              </button>
            </div>
          </div>

          <div id="catalog-grid" class="nstd-product-grid"></div>

          <div id="catalog-load-more-wrap" class="hidden mt-8 text-center">
            <button id="catalog-load-more-btn" type="button" onclick="CatalogPage.loadMore()" class="touch-target px-7 py-3 rounded-full glass-card text-forest-deep hover:text-forest-primary font-bold text-sm transition-colors"></button>
          </div>

          <div id="catalog-empty" class="hidden text-center py-16 px-4 glass-card rounded-3xl">
            <div class="w-14 h-14 rounded-2xl badge-leaf-green mx-auto flex items-center justify-center mb-4">
              ${icon('search', 'w-7 h-7', 1.9)}
            </div>
            <h2 class="font-display font-bold text-2xl text-forest-deep mb-1">${tx('emptyTitle')}</h2>
            <p class="text-sm text-body-ink mb-5">${tx('emptyDesc')}</p>
            <button type="button" onclick="CatalogPage.resetFilters()" class="touch-target px-6 py-3 rounded-xl bg-[#2D6A4F] hover:bg-[#1B4332] text-white text-sm font-semibold transition-colors">${tx('emptyBtn')}</button>
          </div>

          <div id="alcohol-notice" class="mt-8 p-4 rounded-2xl warning-surface flex items-start gap-3 text-xs sm:text-sm">
            <span class="inline-flex items-center justify-center px-2.5 py-1 rounded-full bg-[#B45309] text-white font-bold text-xs shrink-0 mt-0.5">18+</span>
            <p class="leading-relaxed">${NSTD.t('alcoholNotice')}</p>
          </div>
        </div>
      </section>
    `;
  };
})(window.NSTD);
