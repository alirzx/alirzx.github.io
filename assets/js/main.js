/**
* Template Name: Personal
* Template URL: https://bootstrapmade.com/personal-free-resume-bootstrap-template/
* Updated: Mar 05 2025 with Bootstrap v5.3.3
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

(function() {
  "use strict";

  /** Shared navigation and mobile disclosure */
  const header = document.querySelector('#header');
  const menuToggle = header?.querySelector('.mobile-nav-toggle');
  const nav = header?.querySelector('.navmenu');
  const toggleScrolled = () => document.body.classList.toggle('scrolled', window.scrollY > 100);
  if (header) {
    document.addEventListener('scroll', toggleScrolled, { passive: true });
    toggleScrolled();
  }

  if (menuToggle && nav) {
    const isOpen = () => menuToggle.getAttribute('aria-expanded') === 'true';
    const setOpen = (open) => {
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      menuToggle.classList.toggle('bi-list', !open);
      menuToggle.classList.toggle('bi-x', open);
    };
    menuToggle.addEventListener('click', () => setOpen(!isOpen()));
    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) setOpen(false);
    });
    document.addEventListener('pointerdown', (event) => {
      if (isOpen() && !nav.contains(event.target)) setOpen(false);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && isOpen()) {
        setOpen(false);
        menuToggle.focus();
      }
    });
    nav.addEventListener('focusout', (event) => {
      if (isOpen() && event.relatedTarget && !nav.contains(event.relatedTarget)) setOpen(false);
    });
    window.matchMedia('(min-width: 62rem)').addEventListener('change', () => setOpen(false));
  }

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop?.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    if (typeof AOS !== 'object' || !document.querySelector('[data-aos]')) return;
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  aosInit();

  /**
   * Init typed.js
   */
  const selectTyped = document.querySelector('.typed');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (selectTyped && !reducedMotion && typeof Typed === 'function') {
    const separator = selectTyped.dataset.typedSeparator || ',';
    const strings = (selectTyped.dataset.typedItems || '')
      .split(separator).map((item) => item.trim()).filter(Boolean);

    if (strings.length) {
      // Attributes decode &amp; to "&". Render titles as text, not HTML entities.
      selectTyped.textContent = '';
      new Typed(selectTyped, {
        strings,
        contentType: 'null',
        loop: true,
        typeSpeed: 46,
        backSpeed: 22,
        backDelay: 1950,
        smartBackspace: false
      });
    }
  }

  /**
   * Initiate Pure Counter
   */
  if (typeof PureCounter === 'function' && document.querySelector('.purecounter')) new PureCounter();

  /**
   * Animate the skills items on reveal
   */
  let skillsAnimation = document.querySelectorAll('.skills-animation');
  skillsAnimation.forEach((item) => {
    if (typeof Waypoint !== 'function') return;
    new Waypoint({
      element: item,
      offset: '80%',
      handler: function(direction) {
        let progress = item.querySelectorAll('.progress .progress-bar');
        progress.forEach(el => {
          el.style.width = el.getAttribute('aria-valuenow') + '%';
        });
      }
    });
  });

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    if (typeof Swiper !== 'function') return;
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Initiate glightbox
   */
  if (typeof GLightbox === 'function' && document.querySelector('.glightbox')) {
    GLightbox({ selector: '.glightbox' });
  }

  /**
   * Init isotope layout and filters
   */
  document.querySelectorAll('.isotope-layout').forEach(function(isotopeItem) {
    if (typeof Isotope !== 'function' || typeof imagesLoaded !== 'function') return;
    let layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
    let filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
    let sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';

    let initIsotope;
    imagesLoaded(isotopeItem.querySelector('.isotope-container'), function() {
      initIsotope = new Isotope(isotopeItem.querySelector('.isotope-container'), {
        itemSelector: '.isotope-item',
        layoutMode: layout,
        filter: filter,
        sortBy: sort
      });
    });

    isotopeItem.querySelectorAll('.isotope-filters li').forEach(function(filters) {
      filters.addEventListener('click', function() {
        isotopeItem.querySelector('.isotope-filters .filter-active').classList.remove('filter-active');
        this.classList.add('filter-active');
        initIsotope.arrange({
          filter: this.getAttribute('data-filter')
        });
        if (typeof aosInit === 'function') {
          aosInit();
        }
      }, false);
    });

  });

})();