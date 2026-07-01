/**
 * Interactive Website Animations — script.js
 * Premium Interactions and Observer Logic
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. Mouse Glow Interaction ── */
  const glow = document.getElementById('mouse-glow');
  
  if (glow) {
    document.addEventListener('mousemove', (e) => {
      // Use requestAnimationFrame for smoother performance
      requestAnimationFrame(() => {
        glow.style.left = `${e.clientX}px`;
        glow.style.top = `${e.clientY}px`;
      });
    });
  }

  /* ── 2. Scroll Reveal Observer ── */
  const revealItems = document.querySelectorAll('.reveal-item');
  
  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        // Once revealed, no need to observe again
        revealObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealItems.forEach(item => {
    revealObserver.observe(item);
  });

  /* ── 3. Navbar Adaptive Style ── */
  const navbar = document.getElementById('navbar');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      navbar.style.top = '1rem';
      navbar.style.background = 'rgba(10, 10, 12, 0.9)';
      navbar.style.padding = '0.4rem 1.5rem';
    } else {
      navbar.style.top = '1.5rem';
      navbar.style.background = 'rgba(10, 10, 12, 0.7)';
      navbar.style.padding = '0.6rem 1.5rem';
    }
  });

  /* ── 4. Dynamic Year ── */
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

});
