// =============================================================================
// CART & CHECKOUT PAGE CONTROLLER (gio-hang.html)
// =============================================================================

window.CheckoutPage = (function () {
  const CO = NSTD.sections.checkout;
  let paymentMethod = 'cod';
  let completedOrder = null;

  function setPaymentMethod(method) {
    paymentMethod = method;
    render();
  }

  function render() {
    document.title = NSTD.t('pageTitleCheckout');
    const mount = document.getElementById('checkout-page-mount');
    if (!mount) return;

    const draft = NSTD.captureFieldValues(mount);
    const summary = NSTD.getCartSummary();

    let bodyHtml = '';
    if (completedOrder) {
      bodyHtml = CO.confirmationView(completedOrder);
    } else if (!summary.lines.length) {
      bodyHtml = CO.emptyState();
    } else {
      bodyHtml = CO.checkoutGrid(summary, paymentMethod);
    }

    mount.innerHTML = `${CO.header()}${bodyHtml}`;
    NSTD.restoreFieldValues(mount, draft);
    NSTD.syncUserFields();
  }

  function submitOrder(e) {
    e.preventDefault();
    const form = document.getElementById('full-checkout-form');
    NSTD.clearFormErrors(form);

    const summary = NSTD.getCartSummary();
    if (!summary.lines.length) return;

    const name = document.getElementById('co-name')?.value.trim() || '';
    const phone = document.getElementById('co-phone')?.value.trim() || '';
    const email = document.getElementById('co-email')?.value.trim() || '';
    const address = document.getElementById('co-address')?.value.trim() || '';
    const note = document.getElementById('co-note')?.value.trim() || '';

    let hasErr = false;
    if (!name) { NSTD.setFieldError('co-name', NSTD.t('errNameRequired')); hasErr = true; }
    if (!NSTD.isValidPhone(phone)) { NSTD.setFieldError('co-phone', NSTD.t('errPhoneInvalid')); hasErr = true; }
    if (!address) { NSTD.setFieldError('co-address', NSTD.t('errAddressRequired')); hasErr = true; }
    if (hasErr) return;

    const paymentMap = {
      cod: NSTD.t('coPayCodTitle'),
      vietqr: NSTD.t('coPayBankTitle'),
      zalo: NSTD.t('coPayZaloTitle')
    };
    const paymentLabel = paymentMap[paymentMethod] || 'COD';
    const code = 'TD' + Math.floor(100000 + Math.random() * 900000);
    const exportText = NSTD.buildOrderExportString(code, name, phone, address, paymentLabel, note);

    NSTD.getState().lastOrderText = exportText;
    NSTD.copyToClipboard(exportText);

    completedOrder = {
      code,
      createdAt: new Date().toISOString(),
      name,
      phone,
      email,
      address,
      note,
      payment: paymentMethod,
      paymentLabel,
      total: summary.total,
      lines: summary.lines,
      exportText
    };
    NSTD.storage.saveOrder(completedOrder);

    NSTD.getState().cart = [];
    NSTD.storage.saveCart([]);
    NSTD.renderCart(false);
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    NSTD.showToast(NSTD.t('orderPlacedToast', code));
  }

  NSTD.init({
    activePage: 'checkout',
    initialNav: 'catalog',
    onRender: render
  });

  return { render, setPaymentMethod, submitOrder };
})();
