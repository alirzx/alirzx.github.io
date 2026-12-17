/* Preserve the existing Formspree POST endpoint and fields. Native POST is the no-JS fallback. */
(() => {
  'use strict';
  const form = document.getElementById('contact-form');
  if (!form || typeof fetch !== 'function') return;
  const button = form.querySelector('button[type="submit"]');
  const label = button.querySelector('span');
  const status = document.getElementById('contact-status');
  const error = document.getElementById('contact-error');
  let pending = false;
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (pending || !form.reportValidity()) return;
    pending = true;
    button.disabled = true;
    label.textContent = 'Sending…';
    status.textContent = 'Sending your message…';
    error.textContent = '';
    try {
      const response = await fetch(form.action, {
        method: form.method.toUpperCase(),
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      });
      if (response.ok) {
        form.reset();
        status.textContent = 'Your message has been sent. Thank you!';
      } else {
        status.textContent = '';
        error.textContent = response.status === 429
          ? 'Too many requests. Please try again later.'
          : 'Your message could not be sent. Please check the details and try again.';
      }
    } catch {
      status.textContent = '';
      error.textContent = 'The connection was interrupted. Your message has been kept; please check your connection and try again.';
    } finally {
      pending = false;
      button.disabled = false;
      label.textContent = 'Send message';
    }
  });
})();
