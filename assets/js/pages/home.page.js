// =============================================================================
// HOME PAGE CONTROLLER — state, filtering, search & section composition
// (markup lives in sections/home/*, cards in components/cards/product-card.js)
// =============================================================================

window.HomePage = (function () {
  const S = NSTD.sections.home;
  const homeState = { activeTab: 'all', activeRegion: 'all', searchQuery: '' };

  const SECTION_MOUNTS = [
    ['home-hero', S.hero],
    ['home-catalog', S.catalog],
    ['home-story', S.story],
    ['home-process', S.process],
    ['home-reviews', S.reviews]
  ];

  function getFilteredItems() {
    const q = NSTD.normalizeVietnamese(homeState.searchQuery);
    const catalog = window.NSTD_DATA.CATALOG || [];

    return catalog.map(NSTD.getLocalizedItem).filter(item => {
      if (homeState.activeTab !== 'all' && !item.categories.includes(homeState.activeTab)) return false;
      if (homeState.activeTab === 'nong-san' && homeState.activeRegion !== 'all' && item.region !== homeState.activeRegion) return false;
      if (q) {
        const raw = catalog.find(c => c.id === item.id);
        const haystack = NSTD.normalizeVietnamese(
          `${raw.vi.name} ${raw.en.name} ${raw.vi.regionLabel} ${raw.en.regionLabel} ${raw.vi.badge} ${raw.vi.shortDesc} ${raw.en.shortDesc}`
        );
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }

  function setMainTab(tab) {
    homeState.activeTab = tab;
    if (tab !== 'nong-san') homeState.activeRegion = 'all';
    NSTD.setActiveNav(tab === 'dich-vu' ? 'dich-vu' : 'catalog');
    renderCatalog();
  }

  function setRegionFilter(region) {
    homeState.activeRegion = region;
    renderCatalog();
  }

  function navigateHomeTab(tab, region = 'all', scrollToSection = false) {
    homeState.activeTab = tab;
    homeState.activeRegion = tab === 'nong-san' ? region : 'all';
    NSTD.setActiveNav(tab === 'dich-vu' ? 'dich-vu' : 'catalog');
    renderCatalog();
    if (scrollToSection) {
      document.getElementById('san-pham')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function handleHomeSearch(val) {
    homeState.searchQuery = val;
    if (val.trim()) {
      const section = document.getElementById('san-pham');
      if (section) {
        const rect = section.getBoundingClientRect();
        if (rect.top > window.innerHeight * 0.75 || rect.bottom < 0) {
          section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    }
    renderCatalog();
  }

  function resetFilters() {
    homeState.activeTab = 'all';
    homeState.activeRegion = 'all';
    NSTD.clearSearch();
  }

  // Updates the (already mounted) catalog section to reflect current state
  function renderCatalog() {
    const cls = S.catalogClasses;

    document.querySelectorAll('.main-tab-btn').forEach(btn => {
      const active = btn.dataset.tab === homeState.activeTab;
      btn.className = cls.tab(active);
      const countEl = btn.querySelector('.tab-count');
      if (countEl) countEl.className = cls.tabCount(active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    const isProduce = homeState.activeTab === 'nong-san';
    const regionBar = document.getElementById('region-filter-bar');
    regionBar?.classList.toggle('hidden', !isProduce);
    regionBar?.classList.toggle('flex', isProduce);

    document.querySelectorAll('.region-btn').forEach(btn => {
      const active = btn.dataset.region === homeState.activeRegion;
      btn.className = cls.region(active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    document.getElementById('service-tab-banner')?.classList.toggle('hidden', homeState.activeTab !== 'dich-vu');

    const searchBanner = document.getElementById('search-active-banner');
    const keyword = homeState.searchQuery.trim();
    searchBanner?.classList.toggle('hidden', !keyword);
    if (keyword) document.getElementById('search-keyword-label').textContent = `"${keyword}"`;

    const items = getFilteredItems();
    const grid = document.getElementById('catalog-grid');
    const emptyEl = document.getElementById('catalog-empty');
    document.getElementById('catalog-result-meta').textContent = NSTD.t('catalogShowing', items.length);
    document.getElementById('alcohol-notice')?.classList.toggle('hidden', !items.some(i => i.ageRestricted));
    if (!grid || !emptyEl) return;

    grid.className = (homeState.activeTab === 'dich-vu' && items.length <= 2)
      ? 'grid grid-cols-1 lg:grid-cols-2 gap-6'
      : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6';

    emptyEl.classList.toggle('hidden', items.length > 0);
    grid.innerHTML = items.map((item, idx) => NSTD.renderCatalogCard(item, idx)).join('');
  }

  // Reads ?tab= ?region= ?q= ?section= from the URL. Returns the initial nav key.
  function parseInitialUrlParams() {
    const params = new URLSearchParams(window.location.search);
    const tab = params.get('tab');
    const region = params.get('region');
    const q = params.get('q');
    const section = params.get('section');
    let initialNav = 'catalog';

    if (tab && ['all', 'nong-san', 'do-uong-duoc-lieu', 'dich-vu'].includes(tab)) {
      homeState.activeTab = tab;
      if (tab === 'dich-vu') initialNav = 'dich-vu';
    }
    if (region && ['all', 'tay-nguyen', 'nam-bo'].includes(region)) homeState.activeRegion = region;
    if (q) homeState.searchQuery = q;
    if (section === 'story') initialNav = 'story';

    const scrollTo = (id) => setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
    if (tab || q) scrollTo('san-pham');
    else if (section === 'story') scrollTo('cau-chuyen');

    return initialNav;
  }

  function renderHomePage() {
    document.title = NSTD.t('pageTitleHome');
    SECTION_MOUNTS.forEach(([id, render]) => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = render();
    });
    renderCatalog();

    if (homeState.searchQuery) {
      ['desktop-search', 'mobile-search'].forEach(id => {
        const input = document.getElementById(id);
        if (input) input.value = homeState.searchQuery;
      });
      document.getElementById('desktop-search-clear')?.classList.remove('hidden');
      document.getElementById('mobile-search-clear')?.classList.remove('hidden');
    }
  }

  // Hook used by shared navigation (header) to filter in place on the home page
  window.navigateHomeTab = navigateHomeTab;

  const initialNav = parseInitialUrlParams();
  NSTD.init({
    activePage: 'home',
    initialNav,
    onSearch: handleHomeSearch,
    onRender: renderHomePage
  });

  return { setMainTab, setRegionFilter, resetFilters, navigateHomeTab };
})();
