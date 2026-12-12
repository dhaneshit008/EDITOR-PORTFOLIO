/**
 * CONTACT FORM VALIDATION, SERVICE PRE-FILL & DIRECT CHANNELS
 * Preserves authentic Instagram, LinkedIn, and WhatsApp links from Abu's Portfolio.
 */

import { SITE_CONFIG, SERVICES_DATA } from './portfolio-data.js';

export function preselectServiceAndScroll(serviceName) {
  const select = document.getElementById('contact-service');
  const messageEl = document.getElementById('contact-message');
  const contactSection = document.getElementById('contact');

  if (select) {
    const matchedOption = Array.from(select.options).find((opt) => opt.value === serviceName);
    if (matchedOption) {
      select.value = serviceName;
    }
  }

  if (contactSection) {
    contactSection.scrollIntoView({ behavior: 'smooth' });
  }

  setTimeout(() => {
    if (messageEl) {
      messageEl.focus();
      if (!messageEl.value.trim()) {
        messageEl.value = `Hello Abu, I would like to inquire about "${serviceName}". Here are my project details: `;
      }
    }
  }, 450);
}

function setFieldError(inputEl, errorId, message) {
  const errEl = document.getElementById(errorId);
  if (inputEl) {
    inputEl.classList.toggle('is-invalid', Boolean(message));
    inputEl.setAttribute('aria-invalid', message ? 'true' : 'false');
  }
  if (errEl) {
    errEl.textContent = message || '';
  }
}

function validateForm({ name, email, service, message }) {
  let valid = true;

  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const serviceInput = document.getElementById('contact-service');
  const messageInput = document.getElementById('contact-message');

  if (!name || name.trim().length < 2) {
    setFieldError(nameInput, 'error-name', 'Please enter your name (at least 2 characters).');
    valid = false;
  } else {
    setFieldError(nameInput, 'error-name', '');
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email.trim())) {
    setFieldError(emailInput, 'error-email', 'Please enter a valid email address.');
    valid = false;
  } else {
    setFieldError(emailInput, 'error-email', '');
  }

  if (!service) {
    setFieldError(serviceInput, 'error-service', 'Please select a service.');
    valid = false;
  } else {
    setFieldError(serviceInput, 'error-service', '');
  }

  if (!message || message.trim().length < 10) {
    setFieldError(
      messageInput,
      'error-message',
      'Please include a brief project message (at least 10 characters).'
    );
    valid = false;
  } else {
    setFieldError(messageInput, 'error-message', '');
  }

  return valid;
}

export function initContactSection() {
  const headline = document.getElementById('contact-headline');
  const lead = document.getElementById('contact-lead');
  const serviceSelect = document.getElementById('contact-service');
  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('form-status');
  const submitBtn = document.getElementById('contact-submit-btn');

  if (headline) headline.textContent = SITE_CONFIG.contact.heading;
  if (lead) lead.textContent = SITE_CONFIG.contact.leadText;

  if (serviceSelect) {
    serviceSelect.innerHTML = `
      <option value="">Select a service...</option>
      ${SERVICES_DATA.map((s) => `<option value="${s.name}">${s.name}</option>`).join('')}
    `;
  }

  if (!form || !statusEl) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const payload = {
      name: document.getElementById('contact-name')?.value || '',
      email: document.getElementById('contact-email')?.value || '',
      service: document.getElementById('contact-service')?.value || '',
      message: document.getElementById('contact-message')?.value || '',
    };

    if (!validateForm(payload)) {
      statusEl.hidden = false;
      statusEl.className = 'form-status is-error';
      statusEl.textContent = 'Please correct the highlighted fields before continuing.';
      return;
    }

    const endpoint = (SITE_CONFIG.contact.formEndpoint || '').trim();
    if (endpoint) {
      try {
        if (submitBtn) submitBtn.disabled = true;
        statusEl.hidden = false;
        statusEl.className = 'form-status';
        statusEl.textContent = 'Sending inquiry...';

        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
        });

        if (!response.ok) {
          throw new Error(`Form endpoint returned status ${response.status}`);
        }

        statusEl.className = 'form-status is-success';
        statusEl.textContent = 'Your inquiry has been submitted.';
        form.reset();
      } catch {
        statusEl.className = 'form-status is-error';
        statusEl.textContent =
          'Unable to reach the configured form endpoint. Please connect via WhatsApp, Instagram, or LinkedIn directly.';
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
      return;
    }

    const emailHref = SITE_CONFIG.contact.email
      ? `<a href="mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(
          `Inquiry: ${payload.service}`
        )}&body=${encodeURIComponent(
          `Name: ${payload.name}\nEmail: ${payload.email}\nService: ${payload.service}\n\n${payload.message}`
        )}" class="btn btn-outline btn-sm">Open Email Client</a>`
      : '';

    statusEl.hidden = false;
    statusEl.className = 'form-status is-success';
    statusEl.innerHTML = `
      <strong>Inquiry validated.</strong> Static portfolio sites require a configured backend endpoint (e.g., Formspree) in <code>js/portfolio-data.js</code> to send messages directly. You can reach out immediately via WhatsApp or Instagram:
      <div class="form-status-actions">
        <a href="${SITE_CONFIG.contact.whatsappUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Message on WhatsApp</a>
        <a href="${SITE_CONFIG.contact.instagramUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">DM on Instagram</a>
        ${emailHref}
      </div>
    `;
  });
}
