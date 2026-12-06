// =============================================================================
// AGRICULTURAL SERVICES PAGE CONTROLLER (dich-vu.html)
// =============================================================================

window.ServicesPage = (function () {
  const SRV = NSTD.sections.services;

  function renderPage() {
    document.title = NSTD.t('pageTitleServices');
    const mount = document.getElementById('services-page-mount');
    if (!mount) return;
    mount.innerHTML = [
      SRV.hero(),
      NSTD.sections.home.process(true),
      SRV.benefitsAndSpecs(),
      SRV.reviewsAndCta()
    ].join('');
    NSTD.observeReveals?.();
  }

  NSTD.init({
    activePage: 'services',
    initialNav: 'services',
    onRender: renderPage
  });

  return { renderPage };
})();
