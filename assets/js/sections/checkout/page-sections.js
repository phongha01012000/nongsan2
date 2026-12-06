// =============================================================================
// CART & CHECKOUT PAGE SECTIONS (design/design.md Page Pattern #7)
// Cart Header -> Item List & Qty -> Recipient & Delivery -> Payment Selector -> Summary -> Confirmation
// =============================================================================

(function (NSTD) {
  const CO = NSTD.sections.checkout;

  CO.header = function () {
    const { t, tx, ui } = NSTD;
    return `
      <div class="mb-8 space-y-3">
        ${ui.breadcrumb([
          { label: t('pdBreadcrumbHome'), href: 'index.html' },
          { label: t('pdBreadcrumbCatalog'), href: 'products.html' },
          { label: t('cartLabel') }
        ])}
        <span class="inline-block text-xs font-bold uppercase tracking-widest text-forest-primary">${tx('coPageEyebrow')}</span>
        <h1 class="type-headline-lg text-forest-deep">${tx('coPageTitle')}</h1>
      </div>
    `;
  };

  CO.emptyState = function () {
    const { tx, icon } = NSTD;
    return `
      <div class="glass-card rounded-3xl p-10 sm:p-16 text-center max-w-xl mx-auto">
        <div class="w-16 h-16 rounded-2xl badge-leaf-green mx-auto flex items-center justify-center mb-4">
          ${icon('cart', 'w-8 h-8', 1.8)}
        </div>
        <h2 class="type-headline-md text-forest-deep mb-2">${tx('cartEmptyTitle')}</h2>
        <p class="text-sm sm:text-base text-body-ink mb-6">${tx('cartEmptyDesc')}</p>
        <a href="products.html" class="touch-target inline-flex items-center gap-2 px-7 py-3.5 rounded-xl btn-cta-amber text-sm sm:text-base no-underline">
          <span>${tx('cartExploreBtn')}</span>
          ${icon('arrow-right', 'w-4 h-4', 2.2)}
        </a>
      </div>
    `;
  };

  CO.confirmationView = function (order) {
    const { t, tx, escapeHtml, formatVND, icon } = NSTD;
    const { zaloUrl } = window.NSTD_DATA.SITE;

    return `
      <div class="glass-card rounded-3xl p-6 sm:p-10 max-w-2xl mx-auto space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-center gap-4 pb-5 border-b border-forest-primary/15">
          <div class="w-14 h-14 rounded-2xl bg-[#D8F3DC] text-[#1B4332] flex items-center justify-center shrink-0">
            ${icon('tick', 'w-8 h-8', 2.4)}
          </div>
          <div>
            <span class="inline-block px-3 py-1 rounded-full badge-leaf-green text-xs mb-1.5">${tx('coOrderSuccessBadge')}</span>
            <h2 class="type-headline-md text-forest-deep">${t('orderPlacedTitle')}</h2>
            <p class="text-sm text-forest-primary font-semibold">${t('orderPlacedSub', order.code)}</p>
          </div>
        </div>

        <div class="glass-card-subtle rounded-2xl p-5 space-y-2 text-sm text-forest-deep">
          <p><strong>${tx('orderIdLabel')}:</strong> <span class="price-mono font-bold text-forest-primary">#${escapeHtml(order.code)}</span></p>
          <p><strong>${tx('orderRecipientLabel')}:</strong> ${escapeHtml(order.name)} — <span class="price-mono">${escapeHtml(order.phone)}</span></p>
          <p><strong>${tx('orderAddressLabel')}:</strong> ${escapeHtml(order.address)}</p>
          <p><strong>${tx('orderPaymentLabel')}:</strong> ${escapeHtml(order.paymentLabel)}</p>
          <p><strong>${tx('cartTotal')}:</strong> <span class="price-mono font-bold text-lg text-forest-primary">${formatVND(order.total)}</span></p>
        </div>

        <pre class="glass-pill rounded-2xl p-4 text-xs text-forest-deep whitespace-pre-wrap price-mono leading-relaxed max-h-56 overflow-y-auto">${escapeHtml(order.exportText)}</pre>

        <div class="flex flex-col sm:flex-row gap-3">
          <button type="button" onclick="NSTD.copyOrderTextAgain()" class="touch-target flex-1 py-3 px-5 rounded-xl bg-[#2D6A4F] hover:bg-[#1B4332] text-white font-semibold text-sm transition-colors">${tx('orderCopyBtn')}</button>
          <a href="${zaloUrl}" target="_blank" rel="noopener noreferrer" class="touch-target flex-1 inline-flex items-center justify-center py-3 px-5 rounded-xl btn-cta-amber text-sm no-underline">${tx('orderOpenZalo')}</a>
          <a href="products.html" class="touch-target flex-1 inline-flex items-center justify-center py-3 px-5 rounded-xl glass-pill text-forest-deep font-semibold text-sm no-underline">${tx('coContinueShop')}</a>
        </div>
      </div>
    `;
  };

  CO.checkoutGrid = function (summary, paymentMethod) {
    const state = NSTD.getState();
    const { t, tx, escapeHtml, formatVND, icon } = NSTD;
    const { FREE_SHIP_THRESHOLD } = NSTD.CONSTANTS;
    const prefName = state.currentUser?.name || '';
    const prefPhone = state.currentUser?.phone || '';
    const prefEmail = state.currentUser?.email || '';

    const progressPct = Math.min(100, Math.round((summary.subtotal / FREE_SHIP_THRESHOLD) * 100));
    const progressMsg = summary.subtotal >= FREE_SHIP_THRESHOLD
      ? t('cartFreeShipAchieved')
      : t('cartFreeShipRemain', formatVND(FREE_SHIP_THRESHOLD - summary.subtotal));

    const paymentOptions = [
      { key: 'cod', titleKey: 'coPayCodTitle', descKey: 'coPayCodDesc' },
      { key: 'vietqr', titleKey: 'coPayBankTitle', descKey: 'coPayBankDesc' },
      { key: 'zalo', titleKey: 'coPayZaloTitle', descKey: 'coPayZaloDesc' }
    ];

    return `
      <form id="full-checkout-form" onsubmit="CheckoutPage.submitOrder(event)" novalidate class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div class="lg:col-span-7 space-y-6">
          <!-- Cart Items Panel -->
          <section class="glass-card rounded-3xl p-5 sm:p-7 space-y-4">
            <div class="flex items-center justify-between gap-2 pb-3 border-b border-forest-primary/15">
              <h2 class="font-display font-bold text-2xl text-forest-deep">${tx('cartTitle')} (${summary.totalCount})</h2>
              <a href="products.html" class="text-xs sm:text-sm font-semibold text-forest-primary hover:underline">${tx('coContinueShop')}</a>
            </div>

            <div class="p-3.5 rounded-2xl glass-card-subtle">
              <p class="text-xs sm:text-sm text-forest-deep mb-2">${progressMsg}</p>
              <div class="w-full h-2 bg-white/80 dark:bg-white/15 rounded-full overflow-hidden">
                <div class="h-full bg-[#52B788] rounded-full transition-all duration-300" style="width:${progressPct}%"></div>
              </div>
            </div>

            <div class="space-y-3">
              ${summary.lines.map(line => {
                const detailHref = `product-detail.html?id=${encodeURIComponent(line.id)}&variant=${encodeURIComponent(line.variantId)}`;
                const safeId = escapeHtml(line.id);
                const safeVarId = escapeHtml(line.variantId);
                return `
                <div class="flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-2xl glass-card-subtle">
                  <a href="${detailHref}" class="w-20 h-20 rounded-xl overflow-hidden bg-cream-soft shrink-0">
                    <img src="${escapeHtml(line.image)}" alt="${escapeHtml(line.name)}" onerror="NSTD.handleImgError(this)" class="w-full h-full object-cover" />
                  </a>
                  <div class="flex-1 min-w-0">
                    <div class="flex items-start justify-between gap-2">
                      <div>
                        <a href="${detailHref}" class="font-bold text-base text-forest-deep hover:text-forest-primary no-underline">${escapeHtml(line.name)}</a>
                        <div class="flex flex-wrap items-center gap-1.5 text-xs text-body-ink mt-1">
                          <span class="inline-block px-2.5 py-0.5 rounded-full glass-pill font-semibold text-forest-deep">${escapeHtml(line.variantLabel)}</span>
                          <span>${escapeHtml(line.regionLabel)} • <span class="price-mono">${formatVND(line.price)}</span></span>
                        </div>
                      </div>
                      <button type="button" onclick="NSTD.removeFromCart('${safeId}', '${safeVarId}')" aria-label="${tx('ariaRemove')}" class="touch-target w-11 h-11 rounded-full glass-pill flex items-center justify-center text-body-ink hover:text-error-red shrink-0">
                        ${icon('trash', 'w-4 h-4')}
                      </button>
                    </div>

                    ${line.ageRestricted ? `<span class="inline-block mt-1.5 px-2.5 py-0.5 rounded-full warning-surface text-[11px] font-semibold">${tx('ageCardWarn')}</span>` : ''}

                    <div class="flex items-center justify-between mt-3">
                      <div class="inline-flex items-center rounded-xl glass-pill p-1">
                        <button type="button" onclick="NSTD.updateCartQty('${safeId}', -1, '${safeVarId}')" aria-label="${tx('ariaQtyDec')}" class="touch-target w-10 h-10 rounded-lg hover:bg-forest-primary/10 text-forest-deep font-bold">−</button>
                        <span class="price-mono px-3 text-sm font-bold text-forest-deep">${line.qty}</span>
                        <button type="button" onclick="NSTD.updateCartQty('${safeId}', 1, '${safeVarId}')" aria-label="${tx('ariaQtyInc')}" class="touch-target w-10 h-10 rounded-lg hover:bg-forest-primary/10 text-forest-deep font-bold">+</button>
                      </div>
                      <span class="price-mono font-bold text-base text-forest-primary">${formatVND(line.lineTotal)}</span>
                    </div>
                  </div>
                </div>
                `;
              }).join('')}
            </div>
          </section>

          <!-- Customer & Delivery Panel -->
          <section class="glass-card rounded-3xl p-5 sm:p-7 space-y-4">
            <h2 class="font-display font-bold text-2xl text-forest-deep">${tx('coCustomerPanelTitle')}</h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label for="co-name" class="block text-sm font-semibold text-forest-deep mb-1.5">${tx('cartRecNameLabel')} <span class="text-error-red">*</span></label>
                <input id="co-name" type="text" value="${escapeHtml(prefName)}" placeholder="${tx('cartRecNamePh')}" class="nstd-input" oninput="NSTD.clearFieldError('co-name')" />
              </div>
              <div>
                <label for="co-phone" class="block text-sm font-semibold text-forest-deep mb-1.5">${tx('cartRecPhoneLabel')} <span class="text-error-red">*</span></label>
                <input id="co-phone" type="tel" value="${escapeHtml(prefPhone)}" placeholder="${tx('cartRecPhonePh')}" class="nstd-input" oninput="NSTD.clearFieldError('co-phone')" />
              </div>
            </div>
            <div>
              <label for="co-email" class="block text-sm font-semibold text-forest-deep mb-1.5">${tx('authEmail')}</label>
              <input id="co-email" type="email" value="${escapeHtml(prefEmail)}" placeholder="${tx('authEmailPh')}" class="nstd-input" />
            </div>
            <div>
              <label for="co-address" class="block text-sm font-semibold text-forest-deep mb-1.5">${tx('cartRecAddrLabel')} <span class="text-error-red">*</span></label>
              <input id="co-address" type="text" placeholder="${tx('cartRecAddrPh')}" class="nstd-input" oninput="NSTD.clearFieldError('co-address')" />
            </div>
            <div>
              <label for="co-note" class="block text-sm font-semibold text-forest-deep mb-1.5">${tx('coNoteLabel')}</label>
              <textarea id="co-note" rows="2" placeholder="${tx('coNotePh')}" class="nstd-input resize-none"></textarea>
            </div>
          </section>
        </div>

        <!-- Payment & Order Summary Sticky Column -->
        <div class="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
          <section class="glass-card rounded-3xl p-5 sm:p-7 space-y-4">
            <h2 class="font-display font-bold text-2xl text-forest-deep">${tx('coPaymentTitle')}</h2>
            <div class="space-y-2.5" role="radiogroup" aria-label="${tx('coPaymentTitle')}">
              ${paymentOptions.map(opt => {
                const checked = paymentMethod === opt.key;
                return `
                  <label for="pay-${opt.key}" class="flex items-start gap-3 p-3.5 rounded-2xl cursor-pointer transition-all ${checked ? 'glass-nav-active' : 'glass-card-subtle'}">
                    <input id="pay-${opt.key}" type="radio" name="paymentMethod" value="${opt.key}" ${checked ? 'checked' : ''} onchange="CheckoutPage.setPaymentMethod('${opt.key}')" class="mt-1 w-4 h-4 accent-[#2D6A4F]" />
                    <div>
                      <span class="block text-sm font-bold text-forest-deep">${tx(opt.titleKey)}</span>
                      <span class="block text-xs text-body-ink mt-0.5 leading-relaxed">${tx(opt.descKey)}</span>
                    </div>
                  </label>
                `;
              }).join('')}
            </div>

            <div class="pt-4 border-t border-forest-primary/15 space-y-2 text-sm">
              <div class="flex justify-between text-body-ink">
                <span>${tx('cartSubtotal')}</span>
                <span class="price-mono font-semibold">${formatVND(summary.subtotal)}</span>
              </div>
              <div class="flex justify-between text-body-ink">
                <span>${tx('cartShipping')}</span>
                <span class="price-mono font-semibold">${summary.shipping === 0 ? tx('cartFree') : formatVND(summary.shipping)}</span>
              </div>
              <div class="pt-3 border-t border-forest-primary/15 flex justify-between items-baseline">
                <span class="font-bold text-base text-forest-deep">${tx('cartTotal')}</span>
                <span class="price-mono font-bold text-2xl text-forest-primary">${formatVND(summary.total)}</span>
              </div>
            </div>

            ${summary.hasAlcohol ? `
              <div class="p-3 rounded-xl warning-surface text-xs leading-relaxed">
                ${t('alcoholNotice')}
              </div>
            ` : ''}

            <button type="submit" class="touch-target w-full py-4 px-6 rounded-xl btn-cta-amber text-base shadow-md">
              ${tx('coPlaceOrderBtn')}
            </button>
          </section>
        </div>
      </form>
    `;
  };
})(window.NSTD);
