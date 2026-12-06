// =============================================================================
// ABOUT & TRACEABILITY PAGE CONTROLLER (ve-chung-toi.html)
// =============================================================================

window.AboutPage = (function () {
  const ABT = NSTD.sections.about;

  function renderPage() {
    document.title = NSTD.t('pageTitleAbout');
    const mount = document.getElementById('about-page-mount');
    if (!mount) return;
    mount.innerHTML = [
      ABT.hero(),
      ABT.missionAndTraceability(),
      NSTD.sections.home.regions(),
      NSTD.sections.contact.founders(false),
      NSTD.sections.home.sustainability(),
      NSTD.sections.home.finalCta()
    ].join('');
    NSTD.observeReveals?.();
  }

  NSTD.init({
    activePage: 'about',
    initialNav: 'about',
    onRender: renderPage
  });

  return { renderPage };
})();
