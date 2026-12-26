/**
 * Film Gallery - Loads and displays film photography images
 */

(function() {
  'use strict';
  
  // Image list lives in js/film-images.js (shared with the homepage hero)
  const filmImages = typeof FILM_IMAGES !== 'undefined' ? FILM_IMAGES : [];
  
  // Seeded pseudo-random, stable across resizes
  function seeded(i, salt) {
    const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
    return x - Math.floor(x);
  }

  // Collage layout, deliberately disorganized: a seeded subset of photos
  // (and every panorama) claim two columns, row spans carry extra air,
  // and some cards tilt a degree or two. Gaps stay >= the grid gap so
  // nothing overlaps.
  function sizeCollage() {
    const container = document.getElementById('film-gallery');
    if (!container || !container.classList.contains('collage')) return;
    const style = getComputedStyle(container);
    const cols = style.gridTemplateColumns.split(' ').filter(Boolean).length || 1;
    const gap = parseFloat(style.columnGap) || 16;
    const colW = (container.clientWidth - gap * (cols - 1)) / cols;
    const rowUnit = 10;
    Array.from(container.children).forEach((fig, i) => {
      const img = fig.querySelector('img');
      const w = img.width || img.naturalWidth;
      const h = img.height || img.naturalHeight;
      if (!w || !h) return;
      const ratio = w / h;
      const panorama = ratio >= 1.8;
      const superPanorama = cols >= 3 && ratio >= 2.6;
      const span = cols === 1 ? 1
        : superPanorama ? 3
        : (panorama || seeded(i, 7) < 0.35) ? 2
        : 1;
      const widthPx = span * colW + (span - 1) * gap;
      const air = 1 + seeded(i, 13) * 0.35;
      const contentH = widthPx * (h / w) * air;
      const rowSpan = Math.max(1, Math.ceil((contentH + gap) / (rowUnit + gap)));
      fig.style.gridColumn = cols > 1 ? 'span ' + span : 'span 1';
      fig.style.gridRow = 'span ' + rowSpan;
      fig.style.transform = seeded(i, 29) < 0.5
        ? 'rotate(' + ((seeded(i, 23) - 0.5) * 5).toFixed(2) + 'deg)'
        : '';
    });
  }

  function initFilmGallery() {
    const galleryContainer = document.getElementById('film-gallery');
    if (!galleryContainer) return;
    
    // Create document fragment for performance
    const fragment = document.createDocumentFragment();
    
    filmImages.forEach((image, index) => {
      const figure = document.createElement('figure');
      figure.className = 'gallery-item';
      figure.setAttribute('role', 'listitem');
      figure.style.animationDelay = `${index * 20}ms`;
      
      const img = document.createElement('img');
      img.src = image.src;
      img.alt = image.alt;
      img.loading = 'lazy';
      img.decoding = 'async';
      if (image.width && image.height) {
        // intrinsic dimensions reserve the aspect ratio before load:
        // no collapsed cards, no layout shift as photos arrive
        img.width = image.width;
        img.height = image.height;
      }
      else {
        img.addEventListener('load', sizeCollage, { once: true });
      }

      // the placeholder tint is a loading cue only: once the photo paints,
      // the card's reserved air blends back into the field
      const clearTint = () => { figure.style.background = 'transparent'; };
      if (img.complete && img.naturalWidth) clearTint();
      else img.addEventListener('load', clearTint, { once: true });
      
      figure.appendChild(img);
      fragment.appendChild(figure);
    });
    
    galleryContainer.appendChild(fragment);

    sizeCollage();
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(sizeCollage, 150);
    });
  }
  
  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFilmGallery);
  } else {
    initFilmGallery();
  }
})();