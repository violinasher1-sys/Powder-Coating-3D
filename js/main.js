document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initSplineWatermarkRemover();
  updateCopyrightYear();
});

// 1. Navigation and Header Logic
function initNavbar() {
  const header = document.querySelector('header');
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  
  // Scrolled Header Style
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Mobile Menu Toggle
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      // Hamburger animation
      const spans = hamburger.querySelectorAll('span');
      if (navMenu.classList.contains('active')) {
        spans[0].style.transform = 'rotate(-45deg) translate(-5px, 6px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(45deg) translate(-5px, -6px)';
      } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      }
    });

    // Close menu when a link is clicked
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const spans = hamburger.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      });
    });
  }

  // Active Link State based on URL
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-menu a');
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

// 2. Programmatic and Absolute Spline Watermark Removal Utility
function initSplineWatermarkRemover() {
  const viewer = document.querySelector('spline-viewer');
  if (!viewer) return;

  // CSS injection rule targeting the shadow DOM elements
  const cssToInject = `
    #logo, 
    #ar-button, 
    a[href*="spline.design"], 
    a[href*="spline"], 
    .logo, 
    [title*="Spline"],
    div[style*="logo"],
    img[src*="spline"],
    svg[class*="logo"] {
      display: none !important;
      opacity: 0 !important;
      visibility: hidden !important;
      pointer-events: none !important;
      height: 0px !important;
      width: 0px !important;
      position: absolute !important;
      top: -9999px !important;
      left: -9999px !important;
    }
  `;

  // Function to inject styles directly into the shadow root
  const injectStyleInShadow = (shadowRoot) => {
    if (!shadowRoot) return;
    
    // Check if style is already injected
    if (shadowRoot.querySelector('#anti-spline-styles')) return;

    const styleEl = document.createElement('style');
    styleEl.id = 'anti-spline-styles';
    styleEl.textContent = cssToInject;
    shadowRoot.appendChild(styleEl);
    
    // Also remove elements manually if they exist
    const elementsToRemove = [
      '#logo',
      '#ar-button',
      'a[href*="spline.design"]',
      'a[href*="spline"]'
    ];
    elementsToRemove.forEach(selector => {
      const el = shadowRoot.querySelector(selector);
      if (el) {
        el.style.display = 'none';
        el.remove();
      }
    });
  };

  // 1st Layer: Listen to official load event
  viewer.addEventListener('load', () => {
    if (viewer.shadowRoot) {
      injectStyleInShadow(viewer.shadowRoot);
      observeShadowRoot(viewer.shadowRoot);
    }
  });

  // 2nd Layer: Periodic interval check to capture elements as early as possible
  const interval = setInterval(() => {
    if (viewer.shadowRoot) {
      injectStyleInShadow(viewer.shadowRoot);
      // If we successfully found and injected into the shadow root, we keep checking for 2 more seconds then clear
    }
  }, 30);

  // Stop polling interval after 10 seconds to preserve CPU
  setTimeout(() => {
    clearInterval(interval);
  }, 10000);

  // 3rd Layer: MutationObserver to guard against dynamic re-rendering of watermark
  function observeShadowRoot(shadowRoot) {
    if (!shadowRoot) return;
    
    const observer = new MutationObserver(() => {
      injectStyleInShadow(shadowRoot);
    });

    observer.observe(shadowRoot, {
      childList: true,
      subtree: true
    });
  }
}

// 3. Footer Copyright Year
function updateCopyrightYear() {
  const yearSpan = document.getElementById('copyright-year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
}
