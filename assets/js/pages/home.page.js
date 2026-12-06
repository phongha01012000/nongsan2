// =============================================================================
// HOME PAGE CONTROLLER — 9 Approved Sections (design/design.md Page Pattern #1)
// =============================================================================

window.HomePage = (function () {
  const S = NSTD.sections.home;

  const SECTION_MOUNTS = [
    ['home-hero', S.hero],
    ['home-categories', S.categories],
    ['home-featured', S.featured],
    ['home-regions', S.regions],
    ['home-story', S.story],
    ['home-process', () => S.process(true)],
    ['home-sustainability', S.sustainability],
    ['home-reviews', S.reviews],
    ['home-final-cta', S.finalCta]
  ];

  // Backward-compatible redirect if old query links (?tab= / ?q=) land on index.html
  function handleLegacyUrlParams() {
    const params = new URLSearchParams(window.location.search);
    if (params.get('tab') || params.get('q')) {
      window.location.replace('products.html?' + params.toString());
      return true;
    }
    if (params.get('section') === 'story') {
      setTimeout(() => {
        document.getElementById('cau-chuyen')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 140);
    }
    return false;
  }

  function renderHomePage() {
    document.title = NSTD.t('pageTitleHome');
    SECTION_MOUNTS.forEach(([id, render]) => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = render();
    });
    NSTD.observeReveals?.();
  }

  if (!handleLegacyUrlParams()) {
    NSTD.init({
      activePage: 'home',
      initialNav: 'home',
      onRender: renderHomePage
    });
  }

  return { renderHomePage };
})();
