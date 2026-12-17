(() => {
  'use strict';

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function mount(root, options = {}) {
    if (!root || root.swiper || typeof Swiper !== 'function') return;
    const track = root.querySelector('.swiper-wrapper');
    if (!track || track.children.length < 2) return;

    const total = track.children.length;
    const cards = root.dataset.galleryLayout === 'cards';
    const label = root.getAttribute('aria-label') || 'Image gallery';
    root.classList.add('media-gallery', cards ? 'media-gallery--cards' : 'media-gallery--figures');
    if (!root.hasAttribute('aria-label')) root.setAttribute('aria-label', label);
    root.setAttribute('role', 'region');
    root.setAttribute('aria-roledescription', 'carousel');
    root.tabIndex = 0;
    track.classList.remove('align-items-center');
    track.querySelectorAll('img').forEach((img, index) => {
      if (index && !img.hasAttribute('loading')) img.loading = 'lazy';
      if (!img.hasAttribute('decoding')) img.decoding = 'async';
    });

    const controls = element('div', 'media-gallery-controls');
    controls.setAttribute('role', 'group');
    controls.setAttribute('aria-label', label + ' controls');
    const prev = element('button', 'media-gallery-arrow');
    const next = element('button', 'media-gallery-arrow');
    [[prev, 'Previous image', '‹'], [next, 'Next image', '›']].forEach(([button, name, glyph]) => {
      button.type = 'button';
      button.setAttribute('aria-label', name);
      const icon = element('span', '', glyph);
      icon.setAttribute('aria-hidden', 'true');
      button.append(icon);
    });
    const center = element('div', 'media-gallery-center');
    const count = element('span', 'media-gallery-counter');
    count.setAttribute('aria-live', 'polite');
    count.setAttribute('aria-atomic', 'true');
    const dots = element('div', 'media-gallery-dots');
    center.append(count, dots);
    controls.append(prev, center, next);
    root.append(controls);

    function sync(swiper) {
      const first = swiper.activeIndex || 0;
      const visible = cards ? Number(swiper.params.slidesPerView) || 1 : 1;
      const last = Math.min(first + visible, total);
      count.textContent = (last === first + 1 ? first + 1 : (first + 1) + '–' + last) + ' / ' + total;

      swiper.slides.forEach((slide, index) => {
        const shown = index >= first && index < last;
        slide.setAttribute('aria-hidden', shown ? 'false' : 'true');
        slide.querySelectorAll('a[href]').forEach((link) => {
          if (shown) link.removeAttribute('tabindex');
          else link.tabIndex = -1;
        });
      });
      // Recalculate after a delayed image load, including the first image.
      if (!cards) swiper.updateAutoHeight();
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const swiper = new Swiper(root, {
      loop: false,
      rewind: false,
      autoplay: false,
      speed: reduced ? 0 : 260,
      slidesPerView: 1,
      spaceBetween: cards ? 16 : 12,
      autoHeight: !cards,
      watchOverflow: true,
      breakpoints: cards ? { 768: { slidesPerView: 2, spaceBetween: 24 }, 1200: { slidesPerView: 3, spaceBetween: 28 } } : {},
      navigation: {
        prevEl: prev, nextEl: next,
        disabledClass: 'media-gallery-arrow-disabled',
        lockClass: 'media-gallery-arrow-locked'
      },
      pagination: {
        el: dots,
        clickable: true,
        bulletClass: 'media-gallery-dot',
        bulletActiveClass: 'media-gallery-dot-active',
        lockClass: 'media-gallery-dots-locked',
        renderBullet(index, className) {
          return '<button type="button" class="' + className + '" aria-label="Go to image ' + (index + 1) + '"></button>';
        }
      },
      a11y: {
        enabled: true,
        prevSlideMessage: 'Previous image',
        nextSlideMessage: 'Next image',
        paginationBulletMessage: 'Go to image {{index}}',
        slideLabelMessage: '{{index}} of {{slidesLength}}',
        scrollOnFocus: false,
        wrapperLiveRegion: false
      },
      on: { init: sync, slideChange: sync, resize: sync, breakpoint: sync, imagesReady: sync }
    });
    track.addEventListener('load', () => { if (!cards) swiper.updateAutoHeight(); }, true);
    root.addEventListener('keydown', (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      if (track.contains(event.target)) root.focus({ preventScroll: true });
      if (event.key === 'ArrowLeft') swiper.slidePrev();
      else swiper.slideNext();
    });

    if (options.dynamic && typeof GLightbox === 'function') {
      GLightbox({ selector: '#portfolio-image-gallery .media-gallery-open', touchNavigation: true, zoomable: true });
    }
  }

  window.PortfolioMediaGallery = { mount };
  document.querySelectorAll('[data-media-gallery]').forEach((root) => mount(root));
})();
