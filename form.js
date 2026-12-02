// Contact form: accessible validation and (optional) submission.
(() => {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const $ = (id) => document.getElementById(id);
  const first = $('cf-first'), last = $('cf-last'), phone = $('cf-phone'), email = $('cf-email'), consent = $('cf-consent');
  const radios = [...form.querySelectorAll('input[name="preferred"]')];
  const prefGroup = form.querySelector('.pref');
  const status = $('cf-status');

  const preferred = () => (radios.find((r) => r.checked) || {}).value || '';

  // Whichever method the person prefers becomes required, so we always have a way to reach them.
  const syncRequired = () => {
    const p = preferred();
    phone.required = p === 'phone';
    email.required = p === 'email';
    $('cf-phone-tag').textContent = p === 'phone' ? '(required)' : '(optional)';
    $('cf-email-tag').textContent = p === 'email' ? '(required)' : '(optional)';
  };
  radios.forEach((r) => r.addEventListener('change', () => {
    syncRequired();
    // Clear or refresh messages that are already on screen, but do not nag before the person has typed.
    if (!$('cf-pref-error').hidden) check(radios[0]);
    if (!$('cf-phone-error').hidden) check(phone);
    if (!$('cf-email-error').hidden) check(email);
  }));

  const setError = (control, errorEl, message) => {
    errorEl.textContent = message;
    errorEl.hidden = !message;
    if (control === radios[0]) prefGroup.setAttribute('aria-invalid', message ? 'true' : 'false');
    else control.setAttribute('aria-invalid', message ? 'true' : 'false');
    return message;
  };

  // Returns an error message ('' if fine) and updates the page.
  const check = (control) => {
    const v = (control.value || '').trim();
    switch (control) {
      case first: return setError(first, $('cf-first-error'), v ? '' : 'Enter your first name.');
      case last: return setError(last, $('cf-last-error'), v ? '' : 'Enter your last name.');
      case radios[0]: return setError(radios[0], $('cf-pref-error'), preferred() ? '' : 'Choose how you would like us to contact you.');
      case phone: {
        let m = '';
        if (!v && phone.required) m = 'Enter your phone number, because you chose phone as your preferred contact.';
        else if (v && v.replace(/\D/g, '').length < 10) m = 'Enter a 10-digit phone number, like 770-555-0123.';
        return setError(phone, $('cf-phone-error'), m);
      }
      case email: {
        let m = '';
        if (!v && email.required) m = 'Enter your email address, because you chose email as your preferred contact.';
        else if (v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) m = 'Enter an email address like name@example.com.';
        return setError(email, $('cf-email-error'), m);
      }
      case consent: return setError(consent, $('cf-consent-error'), consent.checked ? '' : 'Check this box to confirm before sending.');
      default: return '';
    }
  };

  const fields = [first, last, radios[0], phone, email, consent];
  [first, last, phone, email].forEach((f) => f.addEventListener('blur', () => check(f)));
  consent.addEventListener('change', () => check(consent));

  const show = (state, text) => { status.dataset.state = state; status.textContent = text; };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    syncRequired();
    const bad = fields.filter((f) => check(f));
    if (bad.length) {
      show('problem', bad.length === 1 ? 'There is 1 item to fix before you can send this form.' : `There are ${bad.length} items to fix before you can send this form.`);
      bad[0].focus();
      return;
    }

    const endpoint = form.dataset.endpoint;
    if (!endpoint) {
      show('problem', 'This form is not connected to an email service yet, so nothing was sent. Please call 770-676-1083.');
      status.focus();
      return;
    }

    const button = form.querySelector('.submit');
    button.disabled = true;
    try {
      const res = await fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(res.status);
      form.reset(); syncRequired();
      show('ok', 'Thank you. Your message was sent to the firm. We will contact you using the method you chose.');
    } catch (err) {
      show('problem', 'Sorry, your message could not be sent. Please try again or call 770-676-1083.');
    } finally {
      button.disabled = false;
      status.focus();
    }
  });

  syncRequired();
})();
