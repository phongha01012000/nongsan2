// =============================================================================
// CATALOG PAGE CONTROLLER — Filtering, Region Chips, Sorting & Load-More
// =============================================================================

window.CatalogPage = (function () {
  const S = NSTD.sections.home;
  const PAGE_SIZE = 9;
  const catState = {
    activeTab: 'all',
    activeRegion: 'all',
    sortBy: 'featured',
    searchQuery: '',
    visibleLimit: PAGE_SIZE
  };

  function getFilteredAndSorted() {
    const q = NSTD.normalizeVietnamese(catState.searchQuery);
    const catalog = window.NSTD_DATA.CATALOG || [];

    const filtered = catalog.map(NSTD.getLocalizedItem).filter(item => {
      if (catState.activeTab !== 'all' && !item.categories.includes(catState.activeTab)) return false;
      if (catState.activeRegion !== 'all' && item.region !== 'all' && item.region !== catState.activeRegion) return false;
      if (catState.activeRegion !== 'all' && item.type === 'service') return false;
      if (q) {
        const raw = catalog.find(c => c.id === item.id);
        const haystack = NSTD.normalizeVietnamese(
          `${raw.vi.name} ${raw.en.name} ${raw.vi.regionLabel} ${raw.en.regionLabel} ${raw.vi.badge} ${raw.vi.shortDesc} ${raw.en.shortDesc} ${raw.lotCode || ''}`
        );
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    return filtered.sort((a, b) => {
      if (catState.sortBy === 'price-asc') return (a.price || 0) - (b.price || 0);
      if (catState.sortBy === 'price-desc') return (b.price || 0) - (a.price || 0);
      if (catState.sortBy === 'name-asc') return a.name.localeCompare(b.name, 'vi');
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    });
  }

  function syncUrlParams() {
    try {
      const url = new URL(window.location.href);
      if (catState.activeTab !== 'all') url.searchParams.set('tab', catState.activeTab);
      else url.searchParams.delete('tab');

      if (catState.activeRegion !== 'all') url.searchParams.set('region', catState.activeRegion);
      else url.searchParams.delete('region');

      if (catState.sortBy !== 'featured') url.searchParams.set('sort', catState.sortBy);
      else url.searchParams.delete('sort');

      const q = catState.searchQuery.trim();
      if (q) url.searchParams.set('q', q);
      else url.searchParams.delete('q');

      window.history.replaceState(null, '', url.toString());
    } catch (e) {}
  }

  function setMainTab(tab) {
    catState.activeTab = tab;
    catState.visibleLimit = PAGE_SIZE;
    if (tab === 'dich-vu') catState.activeRegion = 'all';
    syncUrlParams();
    renderCatalogGrid();
  }

  function setRegionFilter(region) {
    catState.activeRegion = region;
    catState.visibleLimit = PAGE_SIZE;
    syncUrlParams();
    renderCatalogGrid();
  }

  function setSort(sortKey) {
    catState.sortBy = sortKey;
    syncUrlParams();
    renderCatalogGrid();
  }

  function onInlineSearch(val) {
    catState.searchQuery = val;
    catState.visibleLimit = PAGE_SIZE;
    ['desktop-search', 'mobile-search'].forEach(id => {
      const el = document.getElementById(id);
      if (el && el.value !== val) el.value = val;
    });
    document.getElementById('desktop-search-clear')?.classList.toggle('hidden', !val);
    document.getElementById('mobile-search-clear')?.classList.toggle('hidden', !val);
    syncUrlParams();
    renderCatalogGrid();
  }

  function handleHeaderSearch(val) {
    catState.searchQuery = val;
    catState.visibleLimit = PAGE_SIZE;
    const inline = document.getElementById('catalog-inline-search');
    if (inline && inline.value !== val) inline.value = val;
    syncUrlParams();
    renderCatalogGrid();
  }

  function loadMore() {
    catState.visibleLimit += PAGE_SIZE;
    renderCatalogGrid();
  }

  function resetFilters() {
    catState.activeTab = 'all';
    catState.activeRegion = 'all';
    catState.sortBy = 'featured';
    catState.searchQuery = '';
    catState.visibleLimit = PAGE_SIZE;
    const inline = document.getElementById('catalog-inline-search');
    if (inline) inline.value = '';
    const sortSel = document.getElementById('catalog-sort');
    if (sortSel) sortSel.value = 'featured';
    NSTD.clearSearch();
    syncUrlParams();
    renderCatalogGrid();
  }

  function renderCatalogGrid() {
    const cls = S.catalogClasses;

    document.querySelectorAll('.main-tab-btn').forEach(btn => {
      const active = btn.dataset.tab === catState.activeTab;
      btn.className = cls.tab(active);
      const countEl = btn.querySelector('.tab-count');
      if (countEl) countEl.className = cls.tabCount(active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    const hideRegions = catState.activeTab === 'dich-vu';
    document.getElementById('region-filter-bar')?.classList.toggle('hidden', hideRegions);

    document.querySelectorAll('.region-btn').forEach(btn => {
      const active = btn.dataset.region === catState.activeRegion;
      btn.className = cls.region(active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    document.getElementById('service-tab-banner')?.classList.toggle('hidden', catState.activeTab !== 'dich-vu');

    const keyword = catState.searchQuery.trim();
    document.getElementById('search-active-banner')?.classList.toggle('hidden', !keyword);
    if (keyword) {
      const kwEl = document.getElementById('search-keyword-label');
      if (kwEl) kwEl.textContent = `"${keyword}"`;
    }

    const allMatched = getFilteredAndSorted();
    const visible = allMatched.slice(0, catState.visibleLimit);
    const remain = Math.max(0, allMatched.length - visible.length);

    const metaEl = document.getElementById('catalog-result-meta');
    if (metaEl) metaEl.textContent = NSTD.t('catalogShowing', visible.length, allMatched.length);

    document.getElementById('alcohol-notice')?.classList.toggle('hidden', !allMatched.some(i => i.ageRestricted));

    const grid = document.getElementById('catalog-grid');
    const emptyEl = document.getElementById('catalog-empty');
    const moreWrap = document.getElementById('catalog-load-more-wrap');
    const moreBtn = document.getElementById('catalog-load-more-btn');
    if (!grid || !emptyEl) return;

    grid.className = (catState.activeTab === 'dich-vu' && visible.length <= 2)
      ? 'grid grid-cols-1 lg:grid-cols-2 gap-6'
      : 'nstd-product-grid';

    emptyEl.classList.toggle('hidden', allMatched.length > 0);
    grid.innerHTML = visible.map((item, idx) => NSTD.renderCatalogCard(item, idx)).join('');

    if (moreWrap && moreBtn) {
      moreWrap.classList.toggle('hidden', remain === 0);
      if (remain > 0) moreBtn.textContent = NSTD.t('loadMoreBtn', remain);
    }
  }

  function parseUrlParams() {
    const params = new URLSearchParams(window.location.search);
    const tab = params.get('tab');
    const region = params.get('region');
    const sort = params.get('sort');
    const q = params.get('q');
    if (tab && ['all', 'nong-san', 'do-uong-duoc-lieu', 'dich-vu'].includes(tab)) catState.activeTab = tab;
    if (region && ['all', 'tay-nguyen', 'nam-bo'].includes(region)) catState.activeRegion = region;
    if (sort && ['featured', 'price-asc', 'price-desc', 'name-asc'].includes(sort)) catState.sortBy = sort;
    if (q) catState.searchQuery = q;
  }

  function renderPage() {
    document.title = NSTD.t('pageTitleCatalog');
    const heroMount = document.getElementById('catalog-hero-mount');
    const mainMount = document.getElementById('catalog-main-mount');
    if (heroMount) heroMount.innerHTML = S.catalogHero();
    if (mainMount) mainMount.innerHTML = S.catalog();

    const sortSel = document.getElementById('catalog-sort');
    if (sortSel) sortSel.value = catState.sortBy;

    if (catState.searchQuery) {
      ['catalog-inline-search', 'desktop-search', 'mobile-search'].forEach(id => {
        const input = document.getElementById(id);
        if (input) input.value = catState.searchQuery;
      });
      document.getElementById('desktop-search-clear')?.classList.remove('hidden');
      document.getElementById('mobile-search-clear')?.classList.remove('hidden');
    }

    renderCatalogGrid();
    NSTD.observeReveals?.();
  }

  parseUrlParams();
  NSTD.init({
    activePage: 'catalog',
    initialNav: 'catalog',
    onSearch: handleHeaderSearch,
    onRender: renderPage
  });

  return { setMainTab, setRegionFilter, setSort, onInlineSearch, loadMore, resetFilters };
})();
