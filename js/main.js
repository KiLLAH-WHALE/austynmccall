/**
 * Main JavaScript for Austyn McCall website
 * Handles mobile navigation, marquee, and basic interactions
 */

(function() {
  'use strict';

  // ==========================================================================
  // Mobile Navigation
  // ==========================================================================
  function initMobileNav() {
    const burgerBtn = document.querySelector('.header-burger-btn');
    const mobileMenu = document.querySelector('.header-menu');
    
    if (!burgerBtn || !mobileMenu) return;
    
    let isOpen = false;
    
    function openMenu() {
      isOpen = true;
      burgerBtn.setAttribute('aria-expanded', 'true');
      mobileMenu.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    }
    
    function closeMenu() {
      isOpen = false;
      burgerBtn.setAttribute('aria-expanded', 'false');
      mobileMenu.classList.remove('is-open');
      document.body.style.overflow = '';
    }
    
    function toggleMenu() {
      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    }
    
    burgerBtn.addEventListener('click', toggleMenu);
    
    // Close menu when clicking a link
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMenu);
    });
    
    // Close menu on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen) {
        closeMenu();
      }
    });
    
    // Close menu on resize to desktop
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (window.innerWidth >= 768 && isOpen) {
          closeMenu();
        }
      }, 250);
    });
  }

  // ==========================================================================
  // Marquee Pause on Hover
  // ==========================================================================
  function initMarquee() {
    const marquee = document.querySelector('.marquee');
    const marqueeInner = document.querySelector('.marquee-inner');
    
    if (!marquee || !marqueeInner) return;
    
    let isPaused = false;
    
    marquee.addEventListener('mouseenter', () => {
      marqueeInner.style.animationPlayState = 'paused';
      isPaused = true;
    });
    
    marquee.addEventListener('mouseleave', () => {
      marqueeInner.style.animationPlayState = 'running';
      isPaused = false;
    });
    
    // Pause on focus for accessibility
    marquee.addEventListener('focusin', () => {
      marqueeInner.style.animationPlayState = 'paused';
    });
    
    marquee.addEventListener('focusout', () => {
      if (!isPaused) {
        marqueeInner.style.animationPlayState = 'running';
      }
    });
  }

  // ==========================================================================
  // Smooth Scroll for Anchor Links
  // ==========================================================================
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          target.focus({ preventScroll: true });
        }
      });
    });
  }

  // ==========================================================================
  // Intersection Observer for Fade-in Animations
  // ==========================================================================
  function initScrollAnimations() {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;
    
    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -10% 0px',
      threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);
    
    // Observe elements with data-animate attribute
    document.querySelectorAll('[data-animate]').forEach(el => {
      observer.observe(el);
    });
  }

  // ==========================================================================
  // Image Lazy Loading Fallback
  // ==========================================================================
  function initLazyLoading() {
    if ('loading' in HTMLImageElement.prototype) {
      // Native lazy loading supported
      return;
    }
    
    // Fallback for browsers without native lazy loading
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
          }
          img.removeAttribute('loading');
          imageObserver.unobserve(img);
        }
      });
    });
    
    lazyImages.forEach(img => imageObserver.observe(img));
  }

  // ==========================================================================
  // Active Nav Highlighting
  // ==========================================================================
  function initActiveNav() {
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.header-nav-item a, .header-menu-nav-item a');
    
    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      const linkPath = new URL(href, window.location.origin).pathname;
      
      // Check for exact match or if current path starts with link path (for subpages)
      if (href === '/' && currentPath === '/') {
        link.closest('.header-nav-item, .header-menu-nav-item')?.classList.add('header-nav-item--active');
      } else if (href !== '/' && currentPath.startsWith(linkPath)) {
        link.closest('.header-nav-item, .header-menu-nav-item')?.classList.add('header-nav-item--active');
      }
    });
  }

  // ==========================================================================
  // Initialize All
  // ==========================================================================
  function init() {
    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
      return;
    }
    
    initMobileNav();
    initMarquee();
    initSmoothScroll();
    initScrollAnimations();
    initLazyLoading();
    initActiveNav();
    
    // Add loaded class to body for CSS transitions
    document.body.classList.add('js-loaded');
  }
  
  init();
})();