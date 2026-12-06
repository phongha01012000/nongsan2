// =============================================================================
// OVERLAYS — ACCESSIBLE TOAST NOTIFICATIONS (Icon + Clear Text)
// =============================================================================

(function (NSTD) {
  NSTD.ui.toastContainer = function () {
    return `<div id="toast-container" aria-live="polite" style="top: 128px;" class="fixed right-4 sm:right-6 z-[70] flex flex-col gap-2.5 pointer-events-none"></div>`;
  };

  function showToast(message, variant = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const isWarning = variant === 'warning' || variant === 'error';
    const el = document.createElement('div');
    el.setAttribute('role', isWarning ? 'alert' : 'status');
    el.className = `pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-xl shadow-lg text-xs sm:text-sm font-semibold ${
      isWarning ? 'bg-[#B45309] text-white' : 'bg-[#1B4332] text-white border border-white/15'
    } transition-all duration-300 translate-y-2 opacity-0 max-w-xs sm:max-w-sm`;

    const iconHtml = isWarning
      ? '<span class="w-5 h-5 rounded-full bg-white/20 text-white font-bold text-xs flex items-center justify-center shrink-0">!</span>'
      : NSTD.icon('check-circle', 'w-5 h-5 text-[#52B788] shrink-0');

    el.innerHTML = `${iconHtml}<span>${NSTD.escapeHtml(message)}</span>`;
    container.appendChild(el);
    requestAnimationFrame(() => el.classList.remove('translate-y-2', 'opacity-0'));

    const ttl = isWarning ? 5200 : 3400;
    setTimeout(() => {
      el.classList.add('opacity-0', 'translate-y-2');
      setTimeout(() => el.remove(), 300);
    }, ttl);
  }

  NSTD.showToast = showToast;
})(window.NSTD);
