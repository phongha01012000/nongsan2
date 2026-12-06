// =============================================================================
// NÔNG SẢN TÚ ĐỨC — ELEVATED GLASS CART DRAWER & QUICK CHECKOUT COMPONENT
// Explicit labels, inline validation, tabular-nums VND, link to cart.html
// =============================================================================

window.NSTD = window.NSTD || {};

(function (NSTD) {
  function getCartDrawerTemplate() {
    const state = NSTD.getState();
    const { t, tx, escapeHtml, icon } = NSTD;
    const prefName = state.currentUser?.name || '';
    const prefPhone = state.currentUser?.phone || '';

    return `
      <div id="cart-backdrop" class="fixed inset-0 z-50 hidden bg-[#111814]/60 backdrop-blur-xs transition-opacity" onclick="NSTD.closeCart()"></div>
      <aside id="cart-drawer" role="dialog" aria-modal="true" aria-hidden="true" inert aria-label="${escapeHtml(t('cartLabel'))}" class="fixed top-0 right-0 z-50 h-full w-full max-w-md glass-drawer transform translate-x-full invisible transition-transform duration-300 ease-out flex flex-col">
        <div class="px-5 py-4 border-b border-forest-primary/15 flex items-center justify-between">
          <div class="flex items-center gap-2.5">
            <div class="w-10 h-10 rounded-xl bg-[#2D6A4F] text-white flex items-center justify-center shrink-0">
              ${icon('cart', 'w-5 h-5')}
            </div>
            <div>
              <h3 class="font-display font-bold text-xl text-forest-deep leading-tight">${tx('cartTitle')}</h3>
              <p id="cart-drawer-subtitle" class="text-xs text-forest-primary font-semibold"></p>
            </div>
          </div>
          <button type="button" onclick="NSTD.closeCart()" aria-label="${escapeHtml(t('ariaCloseCart'))}" class="touch-target w-11 h-11 rounded-full glass-pill text-forest-deep hover:text-forest-primary flex items-center justify-center transition-colors">
            ${icon('close', 'w-5 h-5', 2.2)}
          </button>
        </div>

        <div id="shipping-progress-wrap" class="hidden px-5 py-2.5 bg-[#D8F3DC]/65 dark:bg-[#1B4332]/70 border-b border-forest-primary/15">
          <p id="shipping-progress-text" class="text-xs text-forest-deep font-medium mb-1.5"></p>
          <div class="w-full h-1.5 bg-white/80 dark:bg-white/15 rounded-full overflow-hidden">
            <div id="shipping-progress-bar" class="h-full bg-[#52B788] rounded-full transition-all duration-300" style="width: 0%"></div>
          </div>
        </div>

        <div id="cart-items-container" class="flex-1 overflow-y-auto px-5 py-4 space-y-3"></div>

        <div id="cart-footer" class="hidden border-t border-forest-primary/15 px-5 py-4 space-y-3">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div>
              <label for="order-name" class="block text-xs font-semibold text-forest-deep mb-1">${tx('cartRecNameLabel')} <span class="text-error-red">*</span></label>
              <input id="order-name" type="text" value="${escapeHtml(prefName)}" placeholder="${escapeHtml(t('cartRecNamePh'))}" class="nstd-input py-2 text-xs" oninput="NSTD.clearFieldError('order-name')" />
            </div>
            <div>
              <label for="order-phone" class="block text-xs font-semibold text-forest-deep mb-1">${tx('cartRecPhoneLabel')} <span class="text-error-red">*</span></label>
              <input id="order-phone" type="tel" value="${escapeHtml(prefPhone)}" placeholder="${escapeHtml(t('cartRecPhonePh'))}" class="nstd-input py-2 text-xs" oninput="NSTD.clearFieldError('order-phone')" />
            </div>
          </div>
          <div>
            <label for="order-address" class="block text-xs font-semibold text-forest-deep mb-1">${tx('cartRecAddrLabel')} <span class="text-error-red">*</span></label>
            <input id="order-address" type="text" placeholder="${escapeHtml(t('cartRecAddrPh'))}" class="nstd-input py-2 text-xs" oninput="NSTD.clearFieldError('order-address')" />
          </div>

          <div class="space-y-1 pt-1 text-sm">
            <div class="flex justify-between text-body-ink"><span>${tx('cartSubtotal')}</span><span id="cart-subtotal" class="price-mono font-semibold">0đ</span></div>
            <div class="flex justify-between text-body-ink"><span>${tx('cartShipping')}</span><span id="cart-shipping" class="price-mono font-semibold">30.000đ</span></div>
            <div class="flex justify-between font-bold text-base text-forest-deep pt-1.5 border-t border-forest-primary/15">
              <span>${tx('cartTotal')}</span>
              <span id="cart-total" class="price-mono text-forest-primary text-lg">0đ</span>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
            <button type="button" onclick="NSTD.placeQuickOrder()" class="touch-target py-2.5 px-4 rounded-xl btn-cta-amber text-sm shadow-xs">${tx('cartQuickOrder')}</button>
            <button type="button" onclick="NSTD.exportOrderToZalo()" class="touch-target py-2.5 px-4 rounded-xl bg-[#0068FF] hover:bg-[#0055D4] text-white font-semibold text-sm shadow-xs transition-colors">${tx('cartExportZalo')}</button>
          </div>
          <a href="cart.html" class="touch-target w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-xl glass-card-subtle text-xs font-semibold text-forest-primary hover:text-forest-deep no-underline">
            <span>${tx('cartViewFullBtn')}</span>
            ${icon('arrow-right', 'w-3.5 h-3.5')}
          </a>
        </div>
      </aside>
    `;
  }

  function isSameCartEntry(entry, id, targetVariantId, defaultVariantId) {
    if (entry.id !== id) return false;
    const entryVariant = entry.variantId || defaultVariantId;
    return entryVariant === targetVariantId;
  }

  function getCartSummary() {
    const state = NSTD.getState();
    const { FREE_SHIP_THRESHOLD, STANDARD_SHIP_FEE } = NSTD.CONSTANTS;

    const lines = state.cart
      .map(entry => {
        const item = NSTD.getItemById(entry.id);
        if (!item || item.type !== 'product') return null;
        const variant = NSTD.resolveItemVariant(item, entry.variantId);
        return {
          ...item,
          variantId: variant.id,
          variantLabel: variant.label,
          price: variant.price,
          unit: variant.label,
          qty: entry.qty,
          lineTotal: variant.price * entry.qty
        };
      })
      .filter(Boolean);

    const totalCount = lines.reduce((sum, l) => sum + l.qty, 0);
    const subtotal = lines.reduce((sum, l) => sum + l.lineTotal, 0);
    const shipping = subtotal === 0 || subtotal >= FREE_SHIP_THRESHOLD ? 0 : STANDARD_SHIP_FEE;
    const total = subtotal + shipping;
    const hasAlcohol = lines.some(l => l.ageRestricted);
    return { lines, totalCount, subtotal, shipping, total, hasAlcohol };
  }

  function addToCart(id, qty = 1, openDrawerAfter = false, variantId = null) {
    const product = NSTD.getItemById(id);
    if (!product || product.type !== 'product') return;

    const state = NSTD.getState();
    const defaultVariant = NSTD.getDefaultVariant(product);
    const variant = NSTD.resolveItemVariant(product, variantId);
    const safeQty = Math.max(1, Math.min(99, Math.floor(Number(qty) || 1)));
    const existing = state.cart.find(item => isSameCartEntry(item, id, variant.id, defaultVariant.id));
    if (existing) {
      existing.variantId = variant.id;
      existing.qty = Math.min(99, existing.qty + safeQty);
    } else {
      state.cart.push({ id, variantId: variant.id, qty: safeQty });
    }

    NSTD.storage.saveCart(state.cart);
    renderCart(true);
    window.CheckoutPage?.render?.();
    const toastName = product.variants?.length > 1 ? `${product.name} (${variant.label})` : product.name;
    NSTD.showToast?.(NSTD.t('cartAddedToast', toastName, safeQty));

    if (openDrawerAfter) {
      window.location.href = 'cart.html';
    }
  }

  function updateCartQty(id, delta, variantId = null) {
    const state = NSTD.getState();
    const product = NSTD.getItemById(id);
    const defaultVariantId = product ? NSTD.getDefaultVariant(product).id : 'default';
    const targetVariantId = variantId || defaultVariantId;
    const entry = state.cart.find(item => isSameCartEntry(item, id, targetVariantId, defaultVariantId));
    if (!entry) return;
    entry.qty = Math.min(99, entry.qty + delta);
    if (entry.qty <= 0) {
      state.cart = state.cart.filter(item => !isSameCartEntry(item, id, targetVariantId, defaultVariantId));
    }
    NSTD.storage.saveCart(state.cart);
    renderCart(false);
    window.CheckoutPage?.render?.();
  }

  function removeFromCart(id, variantId = null) {
    const state = NSTD.getState();
    const product = NSTD.getItemById(id);
    const defaultVariantId = product ? NSTD.getDefaultVariant(product).id : 'default';
    const targetVariantId = variantId || defaultVariantId;
    state.cart = state.cart.filter(item => !isSameCartEntry(item, id, targetVariantId, defaultVariantId));
    NSTD.storage.saveCart(state.cart);
    renderCart(false);
    window.CheckoutPage?.render?.();
  }

  function renderCart(animateBadge = false) {
    const { lines, totalCount, subtotal, shipping, total } = getCartSummary();
    const { t, tx, escapeHtml, formatVND, icon } = NSTD;
    const { FREE_SHIP_THRESHOLD } = NSTD.CONSTANTS;

    const badge = document.getElementById('cart-count-badge');
    if (badge) {
      badge.textContent = totalCount;
      if (animateBadge) {
        badge.classList.remove('animate-pop');
        void badge.offsetWidth;
        badge.classList.add('animate-pop');
      }
    }

    const subtitle = document.getElementById('cart-drawer-subtitle');
    if (subtitle) subtitle.textContent = t('cartItemsCount', totalCount);

    const container = document.getElementById('cart-items-container');
    const footer = document.getElementById('cart-footer');
    const progressWrap = document.getElementById('shipping-progress-wrap');
    if (!container || !footer || !progressWrap) return;

    if (lines.length === 0) {
      footer.classList.add('hidden');
      progressWrap.classList.add('hidden');
      container.innerHTML = `
        <div class="h-full flex flex-col items-center justify-center text-center py-12 px-4">
          <div class="w-16 h-16 rounded-2xl glass-card-subtle text-forest-primary flex items-center justify-center mb-4">
            ${icon('cart', 'w-8 h-8', 1.7)}
          </div>
          <h4 class="font-bold text-forest-deep text-base mb-1">${tx('cartEmptyTitle')}</h4>
          <p class="text-sm text-body-ink mb-5">${tx('cartEmptyDesc')}</p>
          <a href="products.html" onclick="NSTD.closeCart()" class="touch-target inline-flex items-center px-5 py-2.5 rounded-xl bg-[#2D6A4F] hover:bg-[#1B4332] text-white text-sm font-semibold transition-colors no-underline">${tx('cartExploreBtn')}</a>
        </div>
      `;
      return;
    }

    footer.classList.remove('hidden');
    progressWrap.classList.remove('hidden');

    const progressPct = Math.min(100, Math.round((subtotal / FREE_SHIP_THRESHOLD) * 100));
    const progressText = document.getElementById('shipping-progress-text');
    const progressBar = document.getElementById('shipping-progress-bar');
    if (progressText && progressBar) {
      progressBar.style.width = `${progressPct}%`;
      progressText.innerHTML = subtotal >= FREE_SHIP_THRESHOLD
        ? t('cartFreeShipAchieved')
        : t('cartFreeShipRemain', formatVND(FREE_SHIP_THRESHOLD - subtotal));
    }

    container.innerHTML = lines.map(line => {
      const detailHref = `product-detail.html?id=${encodeURIComponent(line.id)}&variant=${encodeURIComponent(line.variantId)}`;
      const safeId = escapeHtml(line.id);
      const safeVarId = escapeHtml(line.variantId);
      return `
      <div class="flex gap-3 p-3 rounded-2xl glass-card-subtle">
        <a href="${detailHref}" class="w-16 h-16 rounded-xl overflow-hidden bg-cream-soft shrink-0">
          <img src="${escapeHtml(line.image)}" alt="${escapeHtml(line.name)}" onerror="NSTD.handleImgError(this)" class="w-full h-full object-cover" />
        </a>
        <div class="flex-1 min-w-0">
          <div class="flex items-start justify-between gap-2">
            <a href="${detailHref}" class="font-semibold text-sm text-forest-deep hover:text-forest-primary line-clamp-2 leading-snug no-underline">${escapeHtml(line.name)}</a>
            <button type="button" onclick="NSTD.removeFromCart('${safeId}', '${safeVarId}')" aria-label="${escapeHtml(t('ariaRemove'))}" class="touch-target min-w-[44px] min-h-[44px] flex items-center justify-center text-gray-400 hover:text-error-red shrink-0">
              ${icon('trash', 'w-4 h-4')}
            </button>
          </div>
          <p class="text-xs text-body-ink opacity-85 mt-0.5 flex flex-wrap items-center gap-1.5">
            <span class="inline-block px-2 py-0.5 rounded-full glass-pill text-[11px] font-semibold text-forest-deep">${escapeHtml(line.variantLabel)}</span>
            <span class="price-mono">${formatVND(line.price)}</span>
          </p>
          <div class="flex items-center justify-between mt-2">
            <div class="inline-flex items-center rounded-xl glass-pill p-0.5">
              <button type="button" onclick="NSTD.updateCartQty('${safeId}', -1, '${safeVarId}')" aria-label="${tx('ariaQtyDec')}" class="touch-target w-11 h-11 rounded-lg hover:bg-forest-primary/10 text-forest-deep font-bold text-sm flex items-center justify-center">−</button>
              <span class="price-mono px-2.5 text-xs font-bold text-forest-deep">${line.qty}</span>
              <button type="button" onclick="NSTD.updateCartQty('${safeId}', 1, '${safeVarId}')" aria-label="${tx('ariaQtyInc')}" class="touch-target w-11 h-11 rounded-lg hover:bg-forest-primary/10 text-forest-deep font-bold text-sm flex items-center justify-center">+</button>
            </div>
            <span class="price-mono font-bold text-sm text-forest-primary">${formatVND(line.lineTotal)}</span>
          </div>
        </div>
      </div>
      `;
    }).join('');

    document.getElementById('cart-subtotal').textContent = formatVND(subtotal);
    document.getElementById('cart-shipping').textContent = shipping === 0 ? t('cartFree') : formatVND(shipping);
    document.getElementById('cart-total').textContent = formatVND(total);
  }

  function openCart(triggerEl = null) {
    NSTD.rememberFocusTrigger?.(triggerEl);
    const backdrop = document.getElementById('cart-backdrop');
    const drawer = document.getElementById('cart-drawer');
    if (!backdrop || !drawer) return;
    NSTD.syncUserFields?.();
    renderCart(false);
    backdrop.classList.remove('hidden');
    clearTimeout(drawer._hideTimer);
    drawer.classList.remove('invisible');
    drawer.removeAttribute('inert');
    drawer.setAttribute('aria-hidden', 'false');
    requestAnimationFrame(() => drawer.classList.remove('translate-x-full'));
    NSTD.syncBodyScrollLock?.();
  }

  function closeCart() {
    const backdrop = document.getElementById('cart-backdrop');
    const drawer = document.getElementById('cart-drawer');
    if (!backdrop || !drawer || backdrop.classList.contains('hidden')) return;
    drawer.classList.add('translate-x-full');
    drawer.setAttribute('aria-hidden', 'true');
    drawer.setAttribute('inert', '');
    drawer._hideTimer = setTimeout(() => drawer.classList.add('invisible'), 320);
    backdrop.classList.add('hidden');
    NSTD.syncBodyScrollLock?.();
    NSTD.restoreTriggerFocus?.();
  }

  function buildOrderExportString(code, name, phone, address, paymentLabel = 'COD', note = '') {
    const { lines, subtotal, shipping, total } = getCartSummary();
    const { t, formatVND } = NSTD;

    const itemsStr = lines
      .map((l, idx) => `${idx + 1}. ${l.name} × ${l.qty} (${l.unit}) = ${formatVND(l.lineTotal)}`)
      .join('\n');

    return (
      `[${t('orderExportHeader')}]\n` +
      `• ${t('orderIdLabel')}: #${code}\n` +
      `• ${t('orderRecipientLabel')}: ${name || t('orderNotEnteredName')}\n` +
      `• ${t('orderPhoneLabel')}: ${phone || t('orderNotEnteredPhone')}\n` +
      `• ${t('orderAddressLabel')}: ${address || t('orderConfirmViaZalo')}\n` +
      `• ${t('orderPaymentLabel')}: ${paymentLabel}\n` +
      (note ? `• Ghi chú: ${note}\n` : '') +
      `------------------------\n` +
      `${itemsStr}\n` +
      `------------------------\n` +
      `${t('cartSubtotal')}: ${formatVND(subtotal)}\n` +
      `${t('cartShipping')}: ${shipping === 0 ? t('cartFree') : formatVND(shipping)}\n` +
      `${t('cartTotal')}: ${formatVND(total)}`
    );
  }

  function validateQuickRecipient() {
    const { t } = NSTD;
    const footer = document.getElementById('cart-footer');
    NSTD.clearFormErrors(footer);
    const name = document.getElementById('order-name')?.value.trim() || '';
    const phone = document.getElementById('order-phone')?.value.trim() || '';
    const address = document.getElementById('order-address')?.value.trim() || '';

    let hasErr = false;
    if (!name) { NSTD.setFieldError('order-name', t('errNameRequired')); hasErr = true; }
    if (!NSTD.isValidPhone(phone)) { NSTD.setFieldError('order-phone', t('errPhoneInvalid')); hasErr = true; }
    if (!address) { NSTD.setFieldError('order-address', t('errAddressRequired')); hasErr = true; }
    return hasErr ? null : { name, phone, address };
  }

  function placeQuickOrder() {
    const summary = getCartSummary();
    if (!summary.lines.length) return;
    const rec = validateQuickRecipient();
    if (!rec) return;

    const state = NSTD.getState();
    const { t } = NSTD;
    const code = 'TD' + Math.floor(100000 + Math.random() * 900000);
    state.lastOrderText = buildOrderExportString(code, rec.name, rec.phone, rec.address, 'COD');
    NSTD.storage.saveOrder({
      code,
      createdAt: new Date().toISOString(),
      ...rec,
      payment: 'COD',
      total: summary.total,
      lines: summary.lines
    });
    NSTD.copyToClipboard(state.lastOrderText);

    state.cart = [];
    NSTD.storage.saveCart(state.cart);
    renderCart(false);
    closeCart();

    NSTD.showOrderModal?.(t('orderPlacedTitle'), t('orderPlacedSub', code), state.lastOrderText);
    NSTD.showToast?.(t('orderPlacedToast', code));
  }

  function exportOrderToZalo() {
    const { lines } = getCartSummary();
    if (!lines.length) return;
    const state = NSTD.getState();
    const { t } = NSTD;
    const name = document.getElementById('order-name')?.value.trim() || '';
    const phone = document.getElementById('order-phone')?.value.trim() || '';
    const address = document.getElementById('order-address')?.value.trim() || '';

    const code = 'ZL' + Math.floor(100000 + Math.random() * 900000);
    state.lastOrderText = buildOrderExportString(code, name, phone, address, 'Zalo OA');
    NSTD.copyToClipboard(state.lastOrderText);
    closeCart();

    NSTD.showOrderModal?.(t('orderZaloCopiedTitle'), t('orderZaloCopiedSub'), state.lastOrderText);
    NSTD.showToast?.(t('orderZaloCopiedToast'));
  }

  Object.assign(NSTD, {
    getCartDrawerTemplate,
    getCartSummary,
    addToCart,
    updateCartQty,
    removeFromCart,
    renderCart,
    openCart,
    closeCart,
    buildOrderExportString,
    placeQuickOrder,
    exportOrderToZalo
  });
})(window.NSTD);
