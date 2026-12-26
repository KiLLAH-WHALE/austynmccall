/**
 * Homepage hero rotation
 *
 * The landing artwork shows first, then the film photography list
 * (js/film-images.js), crossfading and looping back to the landing image.
 *
 * - one image per DWELL_MS, tiny fade between images (CSS owns the fade)
 * - the next image loads while the current one is still showing
 * - rotation pauses while the pointer is over, or focus is inside, the hero
 * - prefers-reduced-motion: no rotation at all (static landing image)
 * - a broken image in the list is skipped, not fatal
 */

(function() {
  'use strict';

  const DWELL_MS = 6000;

  const wrapper = document.getElementById('hero-carousel');
  if (!wrapper) return;

  const layers = Array.from(wrapper.querySelectorAll('.hero-layer'));
  if (layers.length < 2) return;

  // Landing artwork first, then the film list (when it loaded).
  const playlist = [
    { src: 'images/hero-fg.jpg', alt: 'Artwork by Austyn McCall' },
  ];
  if (typeof FILM_IMAGES !== 'undefined') {
    playlist.push(...FILM_IMAGES);
  }
  if (playlist.length < 2) return; // nothing to rotate through

  // Respect the user's motion preference: static landing image only.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const state = {
    index: 0,      // playlist position currently showing
    active: 0,     // layer index currently showing
    paused: false,
    swapping: false,
    timer: null,
  };

  function entryAt(i) {
    return playlist[((i % playlist.length) + playlist.length) % playlist.length];
  }

  function preload(i) {
    const img = new Image();
    img.src = entryAt(i).src;
  }

  function scheduleNext() {
    clearTimeout(state.timer);
    if (state.paused) return;
    state.timer = setTimeout(advance, DWELL_MS);
  }

  function advance() {
    if (state.swapping) return;
    state.swapping = true;

    const nextIndex = state.index + 1;
    const entry = entryAt(nextIndex);
    const incoming = layers[1 - state.active];
    const outgoing = layers[state.active];

    const swap = () => {
      incoming.classList.add('is-active');
      outgoing.classList.remove('is-active');
      incoming.alt = entry.alt;
      incoming.removeAttribute('aria-hidden');
      outgoing.setAttribute('aria-hidden', 'true');
      outgoing.alt = '';
      state.index = nextIndex;
      state.active = 1 - state.active;
      state.swapping = false;
      preload(nextIndex + 1);
      scheduleNext();
    };

    incoming.src = entry.src;

    if (incoming.complete && incoming.naturalWidth > 0) {
      // Already cached: swap directly. (No rAF here: it never fires in
      // background tabs, which would stall the rotation.)
      swap();
    } else {
      incoming.addEventListener('load', swap, { once: true });
      incoming.addEventListener('error', () => {
        // Broken image: skip its slot without showing anything.
        state.index = nextIndex;
        state.swapping = false;
        scheduleNext();
      }, { once: true });
    }
  }

  function pause() {
    state.paused = true;
    clearTimeout(state.timer);
  }

  function resume() {
    if (!state.paused) return;
    state.paused = false;
    scheduleNext();
  }

  const pauseZone = wrapper.closest('.hero-section') || wrapper;
  pauseZone.addEventListener('mouseenter', pause);
  pauseZone.addEventListener('mouseleave', resume);
  pauseZone.addEventListener('focusin', pause);
  pauseZone.addEventListener('focusout', resume);

  function init() {
    layers[0].classList.add('is-active');
    layers[1].setAttribute('aria-hidden', 'true');
    layers[1].alt = '';
    preload(1);
    scheduleNext();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();