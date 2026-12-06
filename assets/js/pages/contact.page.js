// =============================================================================
// CONTACT PAGE CONTROLLER — Inline Validation, Founder Routing & FAQ
// =============================================================================

window.ContactPage = (function () {
  const S = NSTD.sections.contact;
  const MOUNTS = [
    ['contact-hero', S.hero],
    ['contact-founders', () => S.founders(true)],
    ['contact-inquiry', S.inquiry],
    ['contact-faq', S.faq]
  ];

  let lastSubmission = null;

  function renderSubmissionSummary() {
    const box = document.getElementById('contact-success-summary');
    if (!box || !lastSubmission) return;
    const { code, targetKey, name, phone, email, message } = lastSubmission;
    const { t, tx, escapeHtml } = NSTD;
    const targetLabel = { tu: t('ctFormTargetTu'), duc: t('ctFormTargetDuc'), all: t('ctFormTargetAll') }[targetKey] || targetKey;

    box.innerHTML = `
      <p><strong class="price-mono text-forest-primary">#${escapeHtml(code)}</strong> — ${escapeHtml(targetLabel)}</p>
      <p><strong>${tx('authFullName')}:</strong> ${escapeHtml(name)} (<span class="price-mono">${escapeHtml(phone)}</span>)${email ? ` • ${escapeHtml(email)}` : ''}</p>
      <p><strong>${tx('ctFormMessage')}:</strong> ${escapeHtml(message)}</p>
    `;
    document.getElementById('contact-success')?.classList.remove('hidden');
  }

  function renderContactPage() {
    document.title = NSTD.t('pageTitleContact');

    const inquiryMount = document.getElementById('contact-inquiry');
    const draft = NSTD.captureFieldValues(inquiryMount);

    MOUNTS.forEach(([id, render]) => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = render();
    });

    NSTD.restoreFieldValues(document.getElementById('contact-inquiry'), draft);
    NSTD.syncUserFields();
    renderSubmissionSummary();
    NSTD.observeReveals?.();
  }

  function selectFounderForForm(key) {
    const sel = document.getElementById('contact-target');
    if (sel) sel.value = key;
    document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    document.getElementById('contact-message')?.focus();
  }

  function submitContactForm(e) {
    e.preventDefault();
    const form = document.getElementById('contact-form');
    NSTD.clearFormErrors(form);

    const value = (id) => document.getElementById(id)?.value.trim() || '';
    const name = value('contact-name');
    const phone = value('contact-phone');
    const email = value('contact-email');
    const message = value('contact-message');
    const targetKey = document.getElementById('contact-target').value;

    let hasErr = false;
    if (!name) { NSTD.setFieldError('contact-name', NSTD.t('errNameRequired')); hasErr = true; }
    if (!NSTD.isValidPhone(phone)) { NSTD.setFieldError('contact-phone', NSTD.t('errPhoneInvalid')); hasErr = true; }
    if (!message) { NSTD.setFieldError('contact-message', NSTD.t('errMessageRequired')); hasErr = true; }
    if (hasErr) return;

    lastSubmission = { code: 'LH' + Math.floor(100000 + Math.random() * 900000), targetKey, name, phone, email, message };
    renderSubmissionSummary();
    document.getElementById('contact-message').value = '';
    NSTD.showToast(NSTD.t('msgRequestSuccess'));
  }

  NSTD.init({ activePage: 'contact', initialNav: 'contact', onRender: renderContactPage });

  return { selectFounderForForm, submitContactForm };
})();
