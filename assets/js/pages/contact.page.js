// =============================================================================
// CONTACT PAGE CONTROLLER — form handling & section composition
// (markup lives in sections/contact/*)
// =============================================================================

window.ContactPage = (function () {
  const S = NSTD.sections.contact;
  const MOUNTS = [
    ['contact-hero', S.hero],
    ['contact-founders', S.founders],
    ['contact-inquiry', S.inquiry]
  ];

  let lastSubmission = null;

  function renderSubmissionSummary() {
    const box = document.getElementById('contact-success-summary');
    if (!box || !lastSubmission) return;
    const { code, targetKey, name, phone, email, message } = lastSubmission;
    const { t, tx, escapeHtml } = NSTD;
    const targetLabel = { tu: t('ctFormTargetTu'), duc: t('ctFormTargetDuc'), all: t('ctFormTargetAll') }[targetKey] || targetKey;

    box.innerHTML = `
      <p><strong>#${escapeHtml(code)}</strong> — ${escapeHtml(targetLabel)}</p>
      <p><strong>${tx('authFullName')}:</strong> ${escapeHtml(name)} (${escapeHtml(phone)})${email ? ` • ${escapeHtml(email)}` : ''}</p>
      <p><strong>${tx('ctFormMessage')}:</strong> ${escapeHtml(message)}</p>
    `;
    document.getElementById('contact-success')?.classList.remove('hidden');
  }

  function renderContactPage() {
    document.title = NSTD.t('pageTitleContact');

    // Keep whatever the visitor typed when the language changes
    const inquiryMount = document.getElementById('contact-inquiry');
    const draft = NSTD.captureFieldValues(inquiryMount);

    MOUNTS.forEach(([id, render]) => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = render();
    });

    NSTD.restoreFieldValues(document.getElementById('contact-inquiry'), draft);
    NSTD.syncUserFields();
    renderSubmissionSummary();
  }

  function selectFounderForForm(key) {
    const sel = document.getElementById('contact-target');
    if (sel) sel.value = key;
    document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    document.getElementById('contact-message')?.focus();
  }

  function submitContactForm(e) {
    e.preventDefault();
    const value = (id) => document.getElementById(id).value.trim();
    const name = value('contact-name');
    const phone = value('contact-phone');
    const email = value('contact-email');
    const message = value('contact-message');
    const targetKey = document.getElementById('contact-target').value;

    if (!name || !phone || !message) {
      NSTD.showToast(NSTD.t('authErrEmpty'), 'warning');
      return;
    }

    lastSubmission = { code: 'LH' + Math.floor(100000 + Math.random() * 900000), targetKey, name, phone, email, message };
    renderSubmissionSummary();
    document.getElementById('contact-message').value = '';
    NSTD.showToast(NSTD.t('ctFormSuccessTitle'));
  }

  NSTD.init({ activePage: 'contact', onRender: renderContactPage });

  return { selectFounderForForm, submitContactForm };
})();
