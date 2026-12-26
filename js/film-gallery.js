/**
 * Film Gallery - Loads and displays film photography images
 */

(function() {
  'use strict';
  
  // Image list lives in js/film-images.js (shared with the homepage hero)
  const filmImages = typeof FILM_IMAGES !== 'undefined' ? FILM_IMAGES : [];
  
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
      // the placeholder tint is a loading cue only: once the photo paints,
      // the card's reserved air blends back into the field
      const clearTint = () => { figure.style.background = 'transparent'; };
      if (img.complete && img.naturalWidth) clearTint();
      else img.addEventListener('load', clearTint, { once: true });
      
      figure.appendChild(img);
      fragment.appendChild(figure);
    });
    
    galleryContainer.appendChild(fragment);
  }
  
  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFilmGallery);
  } else {
    initFilmGallery();
  }
})();