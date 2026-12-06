// =============================================================================
// NÔNG SẢN TÚ ĐỨC — CORE UTILITIES (ESCAPING, SEARCH, VALIDATION, CLIPBOARD)
// =============================================================================

window.NSTD = window.NSTD || {};
window.NSTD.ui = window.NSTD.ui || {};
window.NSTD.sections = window.NSTD.sections || {
  home: {},
  catalog: {},
  product: {},
  services: {},
  about: {},
  contact: {},
  checkout: {}
};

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

  function isValidPhone(phone) {
    const cleaned = String(phone || '').replace(/[\s.\-()]/g, '');
    return /^(\+?84|0)[2-9]\d{7,8}$/.test(cleaned);
  }

  function setFieldError(inputId, message) {
    const input = document.getElementById(inputId);
    if (!input) return;
    input.setAttribute('aria-invalid', 'true');
    let err = document.getElementById(inputId + '-error');
    if (!err) {
      err = document.createElement('p');
      err.id = inputId + '-error';
      err.className = 'field-error-msg';
      err.setAttribute('role', 'alert');
      input.insertAdjacentElement('afterend', err);
    }
    err.textContent = message;
    err.classList.remove('hidden');
  }

  function clearFieldError(inputId) {
    const input = document.getElementById(inputId);
    if (input) input.removeAttribute('aria-invalid');
    const err = document.getElementById(inputId + '-error');
    if (err) {
      err.textContent = '';
      err.classList.add('hidden');
    }
  }

  function clearFormErrors(rootEl) {
    if (!rootEl) return;
    rootEl.querySelectorAll('[aria-invalid="true"]').forEach(el => el.removeAttribute('aria-invalid'));
    rootEl.querySelectorAll('.field-error-msg').forEach(el => {
      el.textContent = '';
      el.classList.add('hidden');
    });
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
    } catch (e) {}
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

  function captureFieldValues(root) {
    const snapshot = {};
    if (!root) return snapshot;
    root.querySelectorAll('input[id], textarea[id], select[id]').forEach(el => {
      if (el.type === 'password') return;
      if (el.type === 'radio' || el.type === 'checkbox') {
        snapshot[el.id] = el.checked;
        return;
      }
      if (el.value) snapshot[el.id] = el.value;
    });
    return snapshot;
  }

  function restoreFieldValues(root, snapshot) {
    if (!root || !snapshot) return;
    Object.entries(snapshot).forEach(([id, val]) => {
      const el = root.querySelector('#' + id);
      if (!el) return;
      if (el.type === 'radio' || el.type === 'checkbox') {
        el.checked = Boolean(val);
      } else {
        el.value = val;
      }
    });
  }

  Object.assign(NSTD, {
    FALLBACK_IMAGE,
    escapeHtml,
    normalizeVietnamese,
    isValidPhone,
    setFieldError,
    clearFieldError,
    clearFormErrors,
    getInitials,
    copyToClipboard,
    handleImgError,
    captureFieldValues,
    restoreFieldValues
  });
})(window.NSTD);
