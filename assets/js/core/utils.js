// =============================================================================
// NÔNG SẢN TÚ ĐỨC — CORE UTILITIES (ESCAPING, VIETNAMESE SEARCH, CLIPBOARD)
// =============================================================================

window.NSTD = window.NSTD || {};

// Namespaces filled by component / section files
window.NSTD.ui = window.NSTD.ui || {};
window.NSTD.sections = window.NSTD.sections || { home: {}, contact: {}, product: {} };

(function (NSTD) {
  const FALLBACK_IMAGE = 'assets/images/banners/hero-farm.jpg';

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalizeVietnamese(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .trim();
  }

  function getInitials(name) {
    const parts = String(name || '').trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return 'TD';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
    } catch (e) {
      // Ignore clipboard fallback errors in restricted contexts
    }
    document.body.removeChild(ta);
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
    } else {
      fallbackCopy(text);
    }
  }

  function handleImgError(imgEl) {
    if (!imgEl || imgEl.dataset.fallbackApplied === 'true') return;
    imgEl.dataset.fallbackApplied = 'true';
    imgEl.src = FALLBACK_IMAGE;
  }

  // Capture / restore user-typed form values across a template re-render (e.g. language switch).
  function captureFieldValues(root) {
    const snapshot = {};
    if (!root) return snapshot;
    root.querySelectorAll('input[id], textarea[id], select[id]').forEach(el => {
      if (el.type === 'password' || !el.value) return;
      snapshot[el.id] = el.value;
    });
    return snapshot;
  }

  function restoreFieldValues(root, snapshot) {
    if (!root || !snapshot) return;
    Object.entries(snapshot).forEach(([id, val]) => {
      const el = root.querySelector('#' + id);
      if (el) el.value = val;
    });
  }

  Object.assign(NSTD, {
    FALLBACK_IMAGE,
    captureFieldValues,
    restoreFieldValues,
    escapeHtml,
    normalizeVietnamese,
    getInitials,
    copyToClipboard,
    handleImgError
  });
})(window.NSTD);
