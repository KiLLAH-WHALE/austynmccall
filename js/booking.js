/**
 * Booking page - conversational multi-step form
 *
 * Adapted from the paintcracking.com booking sequence: one question per
 * screen, Enter to advance, non-empty-only validation, single submission
 * at the end, then a confirmation step.
 *
 * Submission backend: Netlify Forms (AJAX POST to '/'). This is the only
 * network-dependent piece of the flow - if the site ever moves off Netlify
 * (e.g. self-hosted behind a Cloudflare tunnel), replace submit() with a
 * call to your own endpoint and nothing else needs to change.
 */

(function() {
  'use strict';

  // ==========================================================================
  // Configuration
  // ==========================================================================
  const FORM_NAME = 'booking';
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
        ? `Step ${step} of ${TOTAL_QUESTIONS}: ${question}`
        : 'Your response has been submitted.';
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
  // Submission (Netlify Forms)
  // ==========================================================================
  async function submit() {
    state.submitting = true;

    const input = currentInput();
    const placeholder = input ? input.placeholder : '';
    if (input) {
      input.disabled = true;
      input.placeholder = 'Submitting…';
    }

    const body = new URLSearchParams({ 'form-name': FORM_NAME });
    Object.entries(state.answers).forEach(([name, value]) => body.append(name, value));
    body.append('bot-field', ''); // honeypot: present but empty

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });

      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}`);
      }

      showStep(CONFIRMATION_STEP);

      // Clear the inputs so a fresh visit (or back navigation) starts clean.
      state.answers = {};
      steps.forEach(el => {
        const field = el.querySelector('.booking-input');
        if (field) field.value = '';
      });
    } catch (error) {
      console.error('Booking submission error:', error);
      showError('Something went wrong sending your response. Please try again — or email artbyaustyn@gmail.com directly.');

      if (input) {
        input.disabled = false;
        input.placeholder = placeholder;
        input.focus();
      }
    } finally {
      state.submitting = false;
    }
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

    showStep(1);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();