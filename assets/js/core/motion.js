// =============================================================================
// NÔNG SẢN TÚ ĐỨC — IMMERSIVE SCROLL REVEAL & MODAL FOCUS MANAGEMENT (WCAG 2.2 AA)
// =============================================================================

(function (NSTD) {
  let revealObserver = null;
  let lastFocusedTrigger = null;

  function prefersReducedMotion() {
    return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  // Activates [data-reveal] elements once as they enter viewport; never hides on scroll exit
  function observeReveals(root = document) {
    const targets = root.querySelectorAll('[data-reveal]:not(.is-revealed)');
    if (!targets.length) return;

    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      targets.forEach(el => el.classList.add('is-revealed'));
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            revealObserver.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.10,
        rootMargin: '0px 0px -36px 0px'
      });
    }

    targets.forEach(el => revealObserver.observe(el));
  }

  function rememberFocusTrigger(explicitTrigger) {
    const candidate = explicitTrigger || document.activeElement;
    if (candidate && candidate !== document.body && typeof candidate.focus === 'function') {
      lastFocusedTrigger = candidate;
    }
  }

  function focusFirstInteractive(container) {
    if (!container) return;
    const focusable = container.querySelector(
      'input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), [href]'
    );
    if (focusable) {
      requestAnimationFrame(() => focusable.focus({ preventScroll: true }));
    }
  }

  function restoreTriggerFocus() {
    if (lastFocusedTrigger && document.contains(lastFocusedTrigger)) {
      const target = lastFocusedTrigger;
      lastFocusedTrigger = null;
      requestAnimationFrame(() => target.focus({ preventScroll: true }));
    }
  }

  Object.assign(NSTD, {
    prefersReducedMotion,
    observeReveals,
    rememberFocusTrigger,
    focusFirstInteractive,
    restoreTriggerFocus
  });
})(window.NSTD);
