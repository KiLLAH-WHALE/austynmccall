/**
 * Film Gallery - Loads and displays film photography images
 */

(function() {
  'use strict';
  
  // Image list lives in js/film-images.js (shared with the homepage hero)
  const filmImages = typeof FILM_IMAGES !== 'undefined' ? FILM_IMAGES : [];
  
  // Collage layout: landscape photos span both columns, portraits one;
  // row spans reserve each photo's exact height so nothing overlaps
  function sizeCollage() {
    const container = document.getElementById('film-gallery');
    if (!container || !container.classList.contains('collage')) return;
    const style = getComputedStyle(container);
    const cols = style.gridTemplateColumns.split(' ').filter(Boolean).length || 1;
    const gap = parseFloat(style.columnGap) || 16;
    const colW = (container.clientWidth - gap * (cols - 1)) / cols;
    const rowUnit = 10;
    Array.from(container.children).forEach((fig) => {
      const img = fig.querySelector('img');
      const w = img.width || img.naturalWidth;
      const h = img.height || img.naturalHeight;
      if (!w || !h) return;
      const span = cols > 1 && w >= h ? 2 : 1;
      const widthPx = span === 2 ? colW * 2 + gap : colW;
      const contentH = widthPx * (h / w);
      const rowSpan = Math.max(1, Math.ceil((contentH + gap) / (rowUnit + gap)));
      fig.style.gridColumn = cols > 1 ? 'span ' + span : 'span 1';
      fig.style.gridRow = 'span ' + rowSpan;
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