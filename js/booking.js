/**
 * Booking page - conversational multi-step form
 *
 * Adapted from the paintcracking.com booking sequence: one question per
 * screen, Enter to advance, non-empty-only validation, single submission
 * at the end, then a confirmation step.
 *
 * Submission backend is controlled by CONFIG below:
 *
 * - 'mailto' (current, test phase): the visitor's email client opens with a
 *   pre-filled message. Works on any host (GitHub Pages, self-hosted, even
 *   file://) with zero backend - delivery depends on the visitor sending it.
 *
 * - 'endpoint': POSTs the answers to CONFIG.endpoint as a urlencoded form
 *   body - the shape nearly every form receiver accepts (your own small
 *   backend on the homelab server, for example). Flip mode and set the
 *   endpoint; nothing else in the flow changes.
 */

(function() {
  'use strict';

  // ==========================================================================
  // Configuration
  // ==========================================================================
  const CONFIG = {
    mode: 'mailto',                    // 'mailto' | 'endpoint'
    email: 'artbyaustyn@gmail.com',    // where mailto submissions go
    endpoint: '',                      // e.g. 'https://forms.your-server/booking'
    subject: 'Booking request',        // email subject / payload field
  };

  const TOTAL_QUESTIONS = 4;
  const CONFIRMATION_STEP = TOTAL_QUESTIONS + 1;

  // ==========================================================================
  // State
  // ==========================================================================
  const state = {
    step: 1,        // 1..TOTAL_QUESTIONS are questions, CONFIRMATION_STEP is done
    answers: {},    // input name -> value
    submitting: false,
  };

  // ==========================================================================
  // Elements
  // ==========================================================================
  const steps = Array.from(document.querySelectorAll('.booking-step'));
  const errorEl = document.getElementById('booking-error');
  const statusEl = document.getElementById('booking-status');
  const confirmTextEl = document.getElementById('booking-confirm-text');
  const confirmLinkEl = document.getElementById('booking-confirm-link');

  function currentStepEl() {
    return steps.find(el => Number(el.dataset.step) === state.step);
  }

  function currentInput() {
    return currentStepEl()?.querySelector('.booking-input');
  }

  // ==========================================================================
  // Step navigation
  // ==========================================================================
  function showStep(step) {
    steps.forEach(el => {
      el.classList.toggle('is-active', Number(el.dataset.step) === step);
    });
    state.step = step;

    const input = currentInput();
    if (input) {
      // Small delay so the fade-in isn't interrupted by the keyboard on mobile.
      setTimeout(() => input.focus(), 150);
    }

    if (statusEl) {
      const stepEl = currentStepEl();
      const question = stepEl?.querySelector('.booking-question')?.textContent || '';
      statusEl.textContent = step <= TOTAL_QUESTIONS
        ? `step ${step} of ${TOTAL_QUESTIONS}: ${question}`
        : (CONFIG.mode === 'mailto'
            ? 'email draft opened. send it from your mail app to complete your booking request.'
            : 'your response has been submitted.');
    }
  }

  function showError(message) {
    if (!errorEl) return;
    errorEl.textContent = message;
    errorEl.hidden = false;
  }

  function clearError() {
    if (!errorEl) return;
    errorEl.textContent = '';
    errorEl.hidden = true;
  }

  // ==========================================================================
  // Validation & advancing
  // ==========================================================================
  function advance() {
    if (state.submitting) return;

    const input = currentInput();
    if (!input) return;

    const value = input.value.trim();
    if (!value) {
      // Same feedback as the original sequence: flash the underline, keep focus.
      input.classList.remove('booking-input--error');
      void input.offsetWidth; // restart the CSS animation on repeated attempts
      input.classList.add('booking-input--error');
      input.focus();
      return;
    }

    clearError();
    state.answers[input.name] = value;

    if (state.step < TOTAL_QUESTIONS) {
      showStep(state.step + 1);
    } else {
      submit();
    }
  }

  // ==========================================================================
  // Submission
  // ==========================================================================
  function buildBody() {
    return [
      `Budget: ${state.answers.budget || ''}`,
      `Placement: ${state.answers.placement || ''}`,
      `Location: ${state.answers.location || ''}`,
      `Instagram or Email: ${state.answers.contact || ''}`,
      '',
      '(Sent via the booking form)',
    ].join('\n');
  }

  function buildMailtoUrl() {
    return `mailto:${CONFIG.email}`
      + `?subject=${encodeURIComponent(CONFIG.subject)}`
      + `&body=${encodeURIComponent(buildBody())}`;
  }

  function openMailto(url) {
    // Anchor click is the most reliable way to hand off to a mail client.
    const a = document.createElement('a');
    a.href = url;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  function showConfirmation() {
    if (CONFIG.mode === 'mailto') {
      const url = buildMailtoUrl();
      if (confirmTextEl) {
        confirmTextEl.textContent = 'one last step: send the email that just opened in your mail app.';
      }
      if (confirmLinkEl) {
        confirmLinkEl.href = url;
        confirmLinkEl.textContent = "mail app didn't open? send it manually";
        confirmLinkEl.hidden = false;
      }
      openMailto(url);
    } else {
      if (confirmTextEl) {
        confirmTextEl.textContent = 'your response has been submitted.';
      }
      if (confirmLinkEl) {
        confirmLinkEl.hidden = true;
      }
    }

    showStep(CONFIRMATION_STEP);

    // Clear the inputs so a fresh visit (or back navigation) starts clean.
    state.answers = {};
    steps.forEach(el => {
      const field = el.querySelector('.booking-input');
      if (field) field.value = '';
    });
  }

  async function submitToEndpoint() {
    state.submitting = true;

    const input = currentInput();
    const placeholder = input ? input.placeholder : '';
    if (input) {
      input.disabled = true;
      input.placeholder = 'submitting…';
    }

    const body = new URLSearchParams(state.answers);
    body.append('subject', CONFIG.subject);

    try {
      const response = await fetch(CONFIG.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });

      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}`);
      }

      showConfirmation();
    } catch (error) {
      console.error('Booking submission error:', error);
      showError(`something went wrong sending your response. please try again — or email ${CONFIG.email} directly.`);

      if (input) {
        input.disabled = false;
        input.placeholder = placeholder;
        input.focus();
      }
    } finally {
      state.submitting = false;
    }
  }

  function submit() {
    if (CONFIG.mode === 'endpoint' && CONFIG.endpoint) {
      return submitToEndpoint();
    }
    return showConfirmation(); // mailto mode is synchronous
  }

  // ==========================================================================
  // Initialization
  // ==========================================================================
  function init() {
    if (!steps.length) return; // not on the booking page

    steps.forEach(stepEl => {
      const input = stepEl.querySelector('.booking-input');
      if (!input) return;

      // Enter advances, like the original sequence.
      input.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
          event.preventDefault();
          advance();
        }
      });

      // Typing clears the error flash.
      input.addEventListener('input', () => {
        input.classList.remove('booking-input--error');
      });
    });

    document.querySelectorAll('.booking-next').forEach((btn) => {
      btn.addEventListener('click', advance);
    });

    const toggle = document.getElementById('booking-toggle');
    const closeBtn = document.getElementById('booking-close');
    const panel = document.getElementById('booking-panel');
    if (toggle && closeBtn && panel) {
      const open = () => {
        panel.hidden = false;
        toggle.hidden = true;
        closeBtn.focus({ preventScroll: true });
      };
      const shut = () => {
        panel.hidden = true;
        toggle.hidden = false;
        toggle.focus({ preventScroll: true });
      };
      toggle.addEventListener('click', open);
      closeBtn.addEventListener('click', shut);
    }

    showStep(1);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();