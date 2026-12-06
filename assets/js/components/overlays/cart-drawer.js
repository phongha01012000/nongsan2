// =============================================================================
// NÔNG SẢN TÚ ĐỨC — SHOPPING CART DRAWER & ZALO QUICK CHECKOUT COMPONENT
// =============================================================================

window.NSTD = window.NSTD || {};

(function (NSTD) {
  function getCartDrawerTemplate() {
    const state = NSTD.getState();
    const { t, escapeHtml } = NSTD;
    const prefName = state.currentUser?.name || '';
    const prefPhone = state.currentUser?.phone || '';

    return `
      <!-- CART SLIDE-OVER DRAWER -->
      <div id="cart-backdrop" class="fixed inset-0 z-50 hidden bg-forest-deep/55 backdrop-blur-xs transition-opacity" onclick="NSTD.closeCart()"></div>
      <aside id="cart-drawer" aria-label="${escapeHtml(t('cartLabel'))}" class="fixed top-0 right-0 z-50 h-full w-full max-w-md bg-white shadow-2xl transform translate-x-full transition-transform duration-300 ease-out flex flex-col">
        <div class="px-5 py-4 border-b border-gray-100 flex items-center justify-between bg-cream">
          <div class="flex items-center gap-2.5">
            <div class="w-9 h-9 rounded-xl bg-forest-primary text-white flex items-center justify-center">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z"/></svg>
            </div>
            <div>
              <h3 class="font-serif font-bold text-lg text-forest-deep leading-tight">${t('cartTitle')}</h3>
              <p id="cart-drawer-subtitle" class="text-xs text-forest-primary"></p>
            </div>
          </div>
          <button type="button" onclick="NSTD.closeCart()" aria-label="${escapeHtml(t('ariaCloseCart'))}" class="w-9 h-9 rounded-full hover:bg-gray-100 text-gray-500 hover:text-forest-deep flex items-center justify-center transition-colors">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>

        <div id="shipping-progress-wrap" class="hidden px-5 py-2.5 bg-leaf-mist/45 border-b border-forest-primary/10">
          <p id="shipping-progress-text" class="text-xs text-forest-deep font-medium mb-1.5"></p>
          <div class="w-full h-1.5 bg-white rounded-full overflow-hidden">
            <div id="shipping-progress-bar" class="h-full bg-leaf-fresh rounded-full transition-all duration-300" style="width: 0%"></div>
          </div>
        </div>

        <div id="cart-items-container" class="flex-1 overflow-y-auto px-5 py-4 space-y-3"></div>

        <div id="cart-footer" class="hidden border-t border-gray-100 bg-cream px-5 py-4 space-y-3">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <input id="order-name" type="text" value="${escapeHtml(prefName)}" placeholder="${escapeHtml(t('cartRecNamePh'))}" class="px-3 py-2 text-xs sm:text-sm bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-forest-primary" />
            <input id="order-phone" type="tel" value="${escapeHtml(prefPhone)}" placeholder="${escapeHtml(t('cartRecPhonePh'))}" class="px-3 py-2 text-xs sm:text-sm bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-forest-primary" />
          </div>
          <input id="order-address" type="text" placeholder="${escapeHtml(t('cartRecAddrPh'))}" class="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-forest-primary" />

          <div class="space-y-1 pt-1 text-sm">
            <div class="flex justify-between text-body-ink/80"><span>${t('cartSubtotal')}</span><span id="cart-subtotal">0₫</span></div>
            <div class="flex justify-between text-body-ink/80"><span>${t('cartShipping')}</span><span id="cart-shipping">30.000₫</span></div>
            <div class="flex justify-between font-bold text-base text-forest-deep pt-1.5 border-t border-forest-primary/10">
              <span>${t('cartTotal')}</span>
              <span id="cart-total" class="text-forest-primary">0₫</span>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
            <button type="button" onclick="NSTD.placeQuickOrder()" class="py-3 px-4 rounded-xl bg-cta-warm hover:bg-cta-hover text-forest-deep font-bold text-sm shadow-sm transition-colors">${t('cartQuickOrder')}</button>
            <button type="button" onclick="NSTD.exportOrderToZalo()" class="py-3 px-4 rounded-xl bg-[#0068FF] hover:bg-[#0055D4] text-white font-semibold text-sm shadow-sm transition-colors flex items-center justify-center gap-1.5">${t('cartExportZalo')}</button>
          </div>
        </div>
      </aside>

    `;
  }

  function getCartSummary() {
    const state = NSTD.getState();
    const { FREE_SHIP_THRESHOLD, STANDARD_SHIP_FEE } = NSTD.CONSTANTS;

    const lines = state.cart
      .map(entry => {
        const item = NSTD.getItemById(entry.id);
        if (!item || item.type !== 'product') return null;
        return { ...item, qty: entry.qty, lineTotal: item.price * entry.qty };
      })
      .filter(Boolean);

    const totalCount = lines.reduce((sum, l) => sum + l.qty, 0);
    const subtotal = lines.reduce((sum, l) => sum + l.lineTotal, 0);
    const shipping = subtotal === 0 || subtotal >= FREE_SHIP_THRESHOLD ? 0 : STANDARD_SHIP_FEE;
    const total = subtotal + shipping;
    return { lines, totalCount, subtotal, shipping, total };
  }

  function addToCart(id, qty = 1, openDrawerAfter = false) {
    const product = NSTD.getItemById(id);
    if (!product || product.type !== 'product') return;

    const state = NSTD.getState();
    const safeQty = Math.max(1, Math.min(99, Math.floor(Number(qty) || 1)));
    const existing = state.cart.find(item => item.id === id);
    if (existing) {
      existing.qty = Math.min(99, existing.qty + safeQty);
    } else {
      state.cart.push({ id, qty: safeQty });
    }

    NSTD.storage.saveCart(state.cart);
    renderCart(true);
    NSTD.showToast?.(NSTD.t('cartAddedToast', product.name, safeQty));

    if (openDrawerAfter) {
      openCart();
    }
  }

  function updateCartQty(id, delta) {
    const state = NSTD.getState();
    const entry = state.cart.find(item => item.id === id);
    if (!entry) return;
    entry.qty = Math.min(99, entry.qty + delta);
    if (entry.qty <= 0) {
      state.cart = state.cart.filter(item => item.id !== id);
    }
    NSTD.storage.saveCart(state.cart);
    renderCart(false);
  }

  function removeFromCart(id) {
    const state = NSTD.getState();
    state.cart = state.cart.filter(item => item.id !== id);
    NSTD.storage.saveCart(state.cart);
    renderCart(false);
  }

  function renderCart(animateBadge = false) {
    const { lines, totalCount, subtotal, shipping, total } = getCartSummary();
    const { t, escapeHtml, formatVND } = NSTD;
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
        <div class="h-full flex flex-col items-center justify-center text-center py-14 px-4">
          <div class="w-16 h-16 rounded-2xl bg-cream-soft text-forest-primary/70 flex items-center justify-center mb-4">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z"/></svg>
          </div>
          <h4 class="font-bold text-forest-deep text-base mb-1">${t('cartEmptyTitle')}</h4>
          <p class="text-sm text-body-ink/75 mb-5">${t('cartEmptyDesc')}</p>
          <a href="index.html" onclick="NSTD.closeCart()" class="px-5 py-2.5 rounded-xl bg-forest-primary hover:bg-forest-deep text-white text-sm font-semibold transition-colors">${t('cartExploreBtn')}</a>
        </div>
      `;
      return;
    }

    footer.classList.remove('hidden');
    progressWrap.classList.remove('hidden');
    NSTD.syncUserFields?.();

    const pct = Math.min(100, Math.round((subtotal / FREE_SHIP_THRESHOLD) * 100));
    document.getElementById('shipping-progress-bar').style.width = `${pct}%`;
    document.getElementById('shipping-progress-text').innerHTML = subtotal >= FREE_SHIP_THRESHOLD
      ? t('cartFreeShipAchieved')
      : t('cartFreeShipRemain', formatVND(FREE_SHIP_THRESHOLD - subtotal));

    container.innerHTML = lines.map(item => `
      <div class="flex gap-3 p-3 rounded-2xl bg-cream border border-forest-primary/10">
        <a href="product-detail.html?id=${encodeURIComponent(item.id)}" class="shrink-0">
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" onerror="NSTD.handleImgError(this)" class="w-20 h-20 rounded-xl object-cover bg-white" />
        </a>
        <div class="flex-1 min-w-0 flex flex-col justify-between">
          <div class="flex items-start justify-between gap-2">
            <div>
              <a href="product-detail.html?id=${encodeURIComponent(item.id)}" class="font-bold text-sm text-forest-deep hover:text-forest-primary leading-snug line-clamp-2">${escapeHtml(item.name)}</a>
              <span class="text-xs text-gray-500">${formatVND(item.price)} / ${escapeHtml(item.unit)}</span>
            </div>
            <button type="button" onclick="NSTD.removeFromCart('${escapeHtml(item.id)}')" aria-label="Remove ${escapeHtml(item.name)}" class="text-gray-400 hover:text-red-500 p-0.5 transition-colors">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"/></svg>
            </button>
          </div>
          <div class="flex items-center justify-between mt-2">
            <div class="inline-flex items-center border border-forest-primary/15 rounded-lg bg-white">
              <button type="button" onclick="NSTD.updateCartQty('${escapeHtml(item.id)}', -1)" aria-label="${escapeHtml(t('ariaQtyDec'))}" class="w-7 h-7 text-forest-deep font-bold hover:bg-cream-soft rounded-l-lg">−</button>
              <span class="px-2.5 text-xs font-bold text-forest-deep">${item.qty}</span>
              <button type="button" onclick="NSTD.updateCartQty('${escapeHtml(item.id)}', 1)" aria-label="${escapeHtml(t('ariaQtyInc'))}" class="w-7 h-7 text-forest-deep font-bold hover:bg-cream-soft rounded-r-lg">+</button>
            </div>
            <span class="font-bold text-sm text-forest-primary">${formatVND(item.lineTotal)}</span>
          </div>
        </div>
      </div>
    `).join('');

    document.getElementById('cart-subtotal').textContent = formatVND(subtotal);
    document.getElementById('cart-shipping').textContent = shipping === 0 ? t('cartFree') : formatVND(shipping);
    document.getElementById('cart-total').textContent = formatVND(total);
  }

  function openCart() {
    const backdrop = document.getElementById('cart-backdrop');
    const drawer = document.getElementById('cart-drawer');
    if (!backdrop || !drawer) return;
    backdrop.classList.remove('hidden');
    requestAnimationFrame(() => drawer.classList.remove('translate-x-full'));
    NSTD.syncBodyScrollLock?.();
  }

  function closeCart() {
    const backdrop = document.getElementById('cart-backdrop');
    const drawer = document.getElementById('cart-drawer');
    if (!backdrop || !drawer) return;
    drawer.classList.add('translate-x-full');
    setTimeout(() => {
      backdrop.classList.add('hidden');
      NSTD.syncBodyScrollLock?.();
    }, 260);
  }

  function buildOrderSummaryText(orderCode) {
    const { lines, subtotal, shipping, total } = getCartSummary();
    const { t, formatVND } = NSTD;

    const name = document.getElementById('order-name').value.trim() || t('orderNotEnteredName');
    const phone = document.getElementById('order-phone').value.trim() || t('orderNotEnteredPhone');
    const address = document.getElementById('order-address').value.trim() || t('orderConfirmViaZalo');

    const itemLines = lines
      .map((l, idx) => `${idx + 1}. ${l.name} (${l.unit}) x ${l.qty} = ${formatVND(l.lineTotal)}`)
      .join('\n');

    return (
      `${t('orderExportHeader')}\n` +
      `${t('orderIdLabel')}: #${orderCode}\n` +
      `--------------------------------\n` +
      `${itemLines}\n` +
      `--------------------------------\n` +
      `${t('cartSubtotal')}: ${formatVND(subtotal)}\n` +
      `${t('cartShipping')}: ${shipping === 0 ? t('cartFree') : formatVND(shipping)}\n` +
      `${t('cartTotal').toUpperCase()}: ${formatVND(total)}\n` +
      `--------------------------------\n` +
      `${t('orderRecipientLabel')}: ${name}\n` +
      `${t('orderPhoneLabel')}: ${phone}\n` +
      `${t('orderAddressLabel')}: ${address}`
    );
  }

  function placeQuickOrder() {
    const state = NSTD.getState();
    const { t } = NSTD;
    const name = document.getElementById('order-name').value.trim();
    const phone = document.getElementById('order-phone').value.trim();

    if (!name || !phone) {
      NSTD.showToast?.(t('orderWarnMissingInfo'), 'warning');
      document.getElementById(!name ? 'order-name' : 'order-phone')?.focus();
      return;
    }

    const code = 'NSTD' + Math.floor(100000 + Math.random() * 900000);
    const summary = buildOrderSummaryText(code);
    state.lastOrderText = summary;
    NSTD.copyToClipboard(summary);

    state.cart = [];
    NSTD.storage.saveCart(state.cart);
    renderCart(false);
    closeCart();

    NSTD.showOrderModal(t('orderPlacedTitle'), t('orderPlacedSub', code), summary);
    NSTD.showToast?.(t('orderPlacedToast', code));
  }

  function exportOrderToZalo() {
    const state = NSTD.getState();
    const { t } = NSTD;
    const code = 'ZALO' + Math.floor(10000 + Math.random() * 90000);
    const summary = buildOrderSummaryText(code);
    state.lastOrderText = summary;
    NSTD.copyToClipboard(summary);

    NSTD.showOrderModal(t('orderZaloCopiedTitle'), t('orderZaloCopiedSub'), summary);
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
    placeQuickOrder,
    exportOrderToZalo
  });
})(window.NSTD);
