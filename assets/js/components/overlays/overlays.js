// =============================================================================
// OVERLAYS — SHELL (mounts all modals/drawer/floating CTAs/toast, scroll lock)
// =============================================================================

(function (NSTD) {
  const SCROLL_LOCK_IDS = ['auth-modal', 'consult-modal', 'order-modal', 'cart-backdrop'];

  function syncBodyScrollLock() {
    const anyOpen = SCROLL_LOCK_IDS.some(id => {
      const el = document.getElementById(id);
      return el && !el.classList.contains('hidden');
    });
    document.body.style.overflow = anyOpen ? 'hidden' : '';
  }

  function mountOverlaysShell() {
    let mount = document.getElementById('shared-overlays-mount');
    if (!mount) {
      mount = document.createElement('div');
      mount.id = 'shared-overlays-mount';
      document.body.appendChild(mount);
    }
    renderOverlaysContent();
  }

  function renderOverlaysContent() {
    const mount = document.getElementById('shared-overlays-mount');
    if (!mount) return;

    // Preserve anything the visitor has typed (cart address, consult form...) across re-render
    const draft = NSTD.captureFieldValues(mount);

    mount.innerHTML = `
      ${NSTD.getAuthModalTemplate()}
      ${NSTD.getConsultModalTemplate()}
      ${NSTD.getCartDrawerTemplate()}
      ${NSTD.getOrderModalTemplate()}
      ${NSTD.ui.floatingActions()}
      ${NSTD.ui.toastContainer()}
    `;

    [
      ['auth-modal', NSTD.closeAuthModal],
      ['consult-modal', NSTD.closeConsultModal],
      ['order-modal', NSTD.closeOrderModal]
    ].forEach(([id, closeFn]) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('click', (e) => { if (e.target === el) closeFn(); });
    });

    NSTD.restoreFieldValues(mount, draft);
    NSTD.switchAuthTab(NSTD.getState().authTab);
    syncBodyScrollLock();
  }

  Object.assign(NSTD, { syncBodyScrollLock, mountOverlaysShell, renderOverlaysContent });
})(window.NSTD);
