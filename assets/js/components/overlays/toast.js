// =============================================================================
// OVERLAYS — TOAST NOTIFICATIONS
// =============================================================================

(function (NSTD) {
  NSTD.ui.toastContainer = function () {
    return `<div id="toast-container" class="fixed top-20 right-4 sm:right-6 z-[70] flex flex-col gap-2 pointer-events-none"></div>`;
  };

  function showToast(message, variant = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const isWarning = variant === 'warning';
    const el = document.createElement('div');
    el.className = `pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-xl shadow-lg text-xs sm:text-sm font-medium ${isWarning ? 'bg-amber-600' : 'bg-forest-deep'} text-white transition-all duration-300 translate-y-2 opacity-0 max-w-xs sm:max-w-sm`;
    el.innerHTML = `
      <span class="w-2 h-2 rounded-full ${isWarning ? 'bg-amber-200' : 'bg-leaf-fresh'} shrink-0"></span>
      <span>${NSTD.escapeHtml(message)}</span>
    `;
    container.appendChild(el);
    requestAnimationFrame(() => el.classList.remove('translate-y-2', 'opacity-0'));
    setTimeout(() => {
      el.classList.add('opacity-0', 'translate-y-2');
      setTimeout(() => el.remove(), 300);
    }, 3000);
  }

  NSTD.showToast = showToast;
})(window.NSTD);
