/**
 * Tattoo photo carousels: one frame, several photos, prev/next + dots.
 * Initialized on [data-carousel]; pages without one no-op.
 */

(function() {
  'use strict';

  function initCarousels() {
    document.querySelectorAll('[data-carousel]').forEach((root) => {
      const imgs = Array.from(root.querySelectorAll('.tattoo-carousel-track img'));
      const dots = Array.from(root.querySelectorAll('.tattoo-carousel-dot'));
      if (imgs.length < 2) return;
      let index = 0;

      function show(i) {
        index = (i + imgs.length) % imgs.length;
        imgs.forEach((img, n) => img.classList.toggle('is-active', n === index));
        dots.forEach((dot, n) => dot.classList.toggle('is-active', n === index));
      }

      root.querySelectorAll('[data-dir]').forEach((btn) => {
        btn.addEventListener('click', () => show(index + Number(btn.dataset.dir)));
      });
      dots.forEach((dot, n) => dot.addEventListener('click', () => show(n)));

      show(0);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCarousels);
  } else {
    initCarousels();
  }
})();
