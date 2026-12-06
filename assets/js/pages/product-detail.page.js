// =============================================================================
// PRODUCT DETAIL PAGE CONTROLLER — Gallery, Qty, JSON-LD Schema & Related Items
// =============================================================================

window.ProductDetailPage = (function () {
  const P = NSTD.sections.product;
  const urlParams = new URLSearchParams(window.location.search);
  const pdState = {
    id: urlParams.get('id') || urlParams.get('slug') || 'ca-phe-tay-nguyen',
    selectedVariantId: urlParams.get('variant') || null,
    qty: 1,
    activeImageIdx: 0
  };

  function selectGalleryImage(idx) {
    pdState.activeImageIdx = idx;
    const item = NSTD.getItemById(pdState.id);
    if (!item) return;
    const gallery = P.getGallery(item);
    const mainImg = document.getElementById('pd-main-photo');
    if (mainImg && gallery[idx]) {
      delete mainImg.dataset.fallbackApplied;
      mainImg.src = gallery[idx];
    }
    document.querySelectorAll('.pd-thumb-btn').forEach((btn, i) => {
      btn.className = P.thumbClass(i === idx);
    });
  }

  function selectVariant(variantId) {
    const item = NSTD.getItemById(pdState.id);
    if (!item || item.type === 'service') return;
    const variant = NSTD.resolveItemVariant(item, variantId);
    pdState.selectedVariantId = variant.id;

    const priceEl = document.getElementById('pd-price-live');
    const unitEl = document.getElementById('pd-unit-live');
    const totalEl = document.getElementById('pd-subtotal-live');
    if (priceEl) priceEl.textContent = NSTD.formatVND(variant.price);
    if (unitEl) unitEl.textContent = `/ ${variant.label}`;
    if (totalEl) totalEl.textContent = NSTD.formatVND(variant.price * pdState.qty);

    document.querySelectorAll('.pd-variant-btn').forEach(btn => {
      const active = btn.dataset.variantId === variant.id;
      btn.setAttribute('aria-checked', active ? 'true' : 'false');
      btn.className = P.variantChipClass(active);
      const checkEl = btn.querySelector('.pd-variant-check');
      if (checkEl) checkEl.classList.toggle('hidden', !active);
    });

    try {
      const nextUrl = new URL(window.location.href);
      nextUrl.searchParams.set('variant', variant.id);
      window.history.replaceState(null, '', nextUrl.toString());
    } catch (e) {}
  }

  function adjustQty(delta) {
    pdState.qty = Math.max(1, Math.min(50, pdState.qty + delta));
    const item = NSTD.getItemById(pdState.id);
    const variant = item ? NSTD.resolveItemVariant(item, pdState.selectedVariantId) : null;
    const qtyEl = document.getElementById('pd-qty-val');
    const totalEl = document.getElementById('pd-subtotal-live');
    if (qtyEl) qtyEl.textContent = pdState.qty;
    if (totalEl && variant) totalEl.textContent = NSTD.formatVND(variant.price * pdState.qty);
  }

  const getQty = () => pdState.qty;
  const getSelectedVariantId = () => pdState.selectedVariantId;

  function renderRelatedProducts(currentItem) {
    document.getElementById('pd-related-eyebrow').textContent = NSTD.t('pdRelatedEyebrow');
    document.getElementById('pd-related-title').textContent = NSTD.t('pdRelatedTitle');

    const others = (window.NSTD_DATA.CATALOG || [])
      .map(NSTD.getLocalizedItem)
      .filter(x => x.id !== currentItem.id);
    const sameCategory = others.filter(x => x.categories.some(c => currentItem.categories.includes(c)));
    const rest = others.filter(x => !sameCategory.includes(x));

    document.getElementById('pd-related-grid').innerHTML = [...sameCategory, ...rest]
      .slice(0, 4)
      .map((rel, idx) => NSTD.renderRelatedCard(rel, idx))
      .join('');
  }

  function renderProductDetail() {
    const item = NSTD.getItemById(pdState.id);
    const mainContainer = document.getElementById('pd-main-container');
    const relatedSection = document.getElementById('pd-related-section');

    document.getElementById('pd-breadcrumb-bar').innerHTML = P.breadcrumb(item);

    if (!item) {
      document.title = NSTD.t('pageTitleProduct');
      mainContainer.innerHTML = P.notFound();
      relatedSection.classList.add('hidden');
      return;
    }

    document.title = `${item.name} | ${NSTD.t('brandName')}`;
    NSTD.setMetaDescription?.(item.shortDesc);
    NSTD.updateProductSchema?.(item);
    relatedSection.classList.remove('hidden');
    if (pdState.activeImageIdx >= P.getGallery(item).length) pdState.activeImageIdx = 0;

    const activeVariant = item.type === 'service'
      ? null
      : NSTD.resolveItemVariant(item, pdState.selectedVariantId);
    if (activeVariant) pdState.selectedVariantId = activeVariant.id;

    mainContainer.innerHTML = `
      <div class="glass-card rounded-3xl p-5 sm:p-8 lg:p-10">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          ${P.gallery(item, pdState.activeImageIdx)}
          ${P.summary(item, pdState.qty, activeVariant)}
        </div>
        ${P.details(item)}
      </div>
    `;

    renderRelatedProducts(item);
    NSTD.observeReveals?.();
  }

  NSTD.init({ activePage: 'product', initialNav: 'catalog', onRender: renderProductDetail });

  return { selectGalleryImage, selectVariant, adjustQty, getQty, getSelectedVariantId };
})();
