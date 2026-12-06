// =============================================================================
// NÔNG SẢN TÚ ĐỨC — SCRIPT LOADER (single manifest of load order for all 7 pages)
// Pages: home | catalog | product | services | about | contact | checkout
// =============================================================================

(function () {
  // Prevent flash of wrong theme before scripts load
  try {
    if (localStorage.getItem('nstd_theme_v1') === 'dark') {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}

  const current = document.currentScript;
  const page = current && current.dataset.page;
  const BASE = 'assets/js/';

  const DATA_COMMON = [
    'data/site.js',
    'data/backgrounds.js',
    'data/i18n.js',
    'data/catalog.js'
  ];

  const CORE = [
    'core/utils.js',
    'core/storage.js',
    'core/motion.js',
    'core/seo.js',
    'core/app.js'
  ];

  const SHELL = [
    'components/icons.js',
    'components/section-shell.js',
    // layout (01 Navigation)
    'components/layout/brand.js',
    'components/layout/topbar.js',
    'components/layout/navigation.js',
    'components/layout/search-box.js',
    'components/layout/language-switcher.js',
    'components/layout/theme-toggle.js',
    'components/layout/user-menu.js',
    'components/layout/cart-button.js',
    'components/layout/mobile-menu.js',
    'components/layout/header.js',
    'components/layout/footer.js',
    // overlays (06 Form & Feedback + 04 E-commerce Drawers)
    'components/overlays/toast.js',
    'components/overlays/floating-actions.js',
    'components/overlays/auth-modal.js',
    'components/overlays/consult-modal.js',
    'components/overlays/cart-drawer.js',
    'components/overlays/order-modal.js',
    'components/overlays/overlays.js'
  ];

  const PAGES = {
    home: [
      ...DATA_COMMON, 'data/founders.js', 'data/reviews.js',
      ...CORE, ...SHELL,
      'components/cards/product-card.js',
      'sections/home/quality.js',
      'sections/home/hero.js',
      'sections/home/categories.js',
      'sections/home/featured.js',
      'sections/home/regions.js',
      'sections/home/story.js',
      'sections/home/process.js',
      'sections/home/sustainability.js',
      'sections/home/reviews.js',
      'sections/home/final-cta.js',
      'pages/home.page.js'
    ],
    catalog: [
      ...DATA_COMMON,
      ...CORE, ...SHELL,
      'components/cards/product-card.js',
      'sections/home/catalog.js',
      'pages/catalog.page.js'
    ],
    product: [
      ...DATA_COMMON,
      ...CORE, ...SHELL,
      'components/cards/product-card.js',
      'sections/product/breadcrumb.js',
      'sections/product/not-found.js',
      'sections/product/gallery.js',
      'sections/product/purchase-panel.js',
      'sections/product/summary.js',
      'sections/product/details.js',
      'pages/product-detail.page.js'
    ],
    services: [
      ...DATA_COMMON, 'data/founders.js', 'data/reviews.js',
      ...CORE, ...SHELL,
      'components/cards/product-card.js',
      'sections/home/process.js',
      'sections/services/page-sections.js',
      'sections/services/estimator.js',
      'pages/services.page.js'
    ],
    about: [
      ...DATA_COMMON, 'data/founders.js',
      ...CORE, ...SHELL,
      'sections/contact/founders.js',
      'sections/home/regions.js',
      'sections/home/sustainability.js',
      'sections/home/final-cta.js',
      'sections/about/page-sections.js',
      'sections/about/traceability-calendar.js',
      'pages/about.page.js'
    ],
    contact: [
      ...DATA_COMMON, 'data/founders.js',
      ...CORE, ...SHELL,
      'sections/contact/hero.js',
      'sections/contact/founders.js',
      'sections/contact/form.js',
      'sections/contact/locations.js',
      'sections/contact/inquiry.js',
      'sections/contact/faq.js',
      'pages/contact.page.js'
    ],
    checkout: [
      ...DATA_COMMON,
      ...CORE, ...SHELL,
      'sections/checkout/page-sections.js',
      'pages/checkout.page.js'
    ]
  };

  const files = PAGES[page];
  if (!files) {
    console.error('[NSTD loader] Unknown data-page: "' + page + '"');
    return;
  }

  const ASSET_VERSION = 'v1.0.1-3';
  files.forEach(function (file) {
    const el = document.createElement('script');
    el.src = BASE + file + '?v=' + ASSET_VERSION;
    el.async = false;
    el.onerror = function () { console.error('[NSTD loader] Failed to load ' + file); };
    document.body.appendChild(el);
  });
})();
