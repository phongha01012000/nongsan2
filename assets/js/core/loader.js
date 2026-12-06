// =============================================================================
// NÔNG SẢN TÚ ĐỨC — SCRIPT LOADER (single manifest of load order for all pages)
// Usage (end of <body>):  <script src="assets/js/core/loader.js" data-page="home"></script>
// Pages: home | product | contact
// Scripts are injected with async=false so execution order == list order.
// =============================================================================

(function () {
  const current = document.currentScript;
  const page = current && current.dataset.page;
  const BASE = 'assets/js/';

  const CORE = ['core/utils.js', 'core/storage.js', 'core/app.js'];

  const SHELL = [
    'components/icons.js',
    // layout
    'components/layout/brand.js',
    'components/layout/topbar.js',
    'components/layout/navigation.js',
    'components/layout/search-box.js',
    'components/layout/language-switcher.js',
    'components/layout/user-menu.js',
    'components/layout/cart-button.js',
    'components/layout/mobile-menu.js',
    'components/layout/header.js',
    'components/layout/footer.js',
    // overlays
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
      'data/site.js', 'data/i18n.js', 'data/catalog.js', 'data/reviews.js',
      ...CORE, ...SHELL,
      'components/cards/product-card.js',
      'sections/home/quality.js',
      'sections/home/hero.js',
      'sections/home/catalog.js',
      'sections/home/story.js',
      'sections/home/process.js',
      'sections/home/reviews.js',
      'pages/home.page.js'
    ],
    product: [
      'data/site.js', 'data/i18n.js', 'data/catalog.js',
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
    contact: [
      'data/site.js', 'data/i18n.js', 'data/catalog.js', 'data/founders.js',
      ...CORE, ...SHELL,
      'sections/contact/hero.js',
      'sections/contact/founders.js',
      'sections/contact/form.js',
      'sections/contact/locations.js',
      'sections/contact/inquiry.js',
      'pages/contact.page.js'
    ]
  };

  const files = PAGES[page];
  if (!files) {
    console.error('[NSTD loader] Unknown data-page: "' + page + '"');
    return;
  }

  files.forEach(function (file) {
    const el = document.createElement('script');
    el.src = BASE + file;
    el.async = false;
    el.onerror = function () { console.error('[NSTD loader] Failed to load ' + file); };
    document.body.appendChild(el);
  });
})();
