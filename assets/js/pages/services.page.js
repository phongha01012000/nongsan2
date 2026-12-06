// =============================================================================
// AGRICULTURAL SERVICES PAGE CONTROLLER (services.html)
// =============================================================================

window.ServicesPage = (function () {
  const SRV = NSTD.sections.services;

  function renderPage() {
    document.title = NSTD.t('pageTitleServices');
    const mount = document.getElementById('services-page-mount');
    if (!mount) return;
    mount.innerHTML = [
      SRV.hero(),
      SRV.estimator(),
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

  return {
    renderPage,
    setEstimatorCrop: (...args) => SRV.setEstimatorCrop(...args),
    setEstimatorArea: (...args) => SRV.setEstimatorArea(...args),
    setEstimatorUnit: (...args) => SRV.setEstimatorUnit(...args),
    setEstimatorGoal: (...args) => SRV.setEstimatorGoal(...args),
    bookWithEstimate: (...args) => SRV.bookWithEstimate(...args)
  };
})();
