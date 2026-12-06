// =============================================================================
// ABOUT & TRACEABILITY PAGE CONTROLLER (about.html)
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
      ABT.traceabilityAndCalendar(),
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

  return {
    renderPage,
    updateTraceLookup: (...args) => ABT.updateTraceLookup(...args),
    selectCalendarMonth: (...args) => ABT.selectCalendarMonth(...args),
    selectCalendarRegion: (...args) => ABT.selectCalendarRegion(...args)
  };
})();
