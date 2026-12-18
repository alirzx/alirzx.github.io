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
    const item = cards ? 'certificate' : 'image';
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
    [[prev, 'Previous ' + item, '←'], [next, 'Next ' + item, '→']].forEach(([button, name, glyph]) => {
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
    const jump = element('select', 'media-gallery-jump');
    jump.setAttribute('aria-label', 'Jump to ' + item);
    const prompt = element('option', '', 'Jump to…');
    prompt.value = '';
    jump.append(prompt);
    Array.from(track.children).forEach((slide, index) => {
      const description = (slide.querySelector('figcaption, h3')?.textContent ||
        slide.querySelector('img')?.alt || '').trim().replace(/\s+/g, ' ');
      const caption = description.length > 78 ? description.slice(0, 77) + '…' : description;
      const option = element('option', '', caption ?
        (index + 1) + '. ' + caption : item.charAt(0).toUpperCase() + item.slice(1) + ' ' + (index + 1));
      option.value = String(index);
      jump.append(option);
    });
    center.append(count, jump);
    controls.append(prev, center, next);
    root.append(controls);

    function sync(swiper) {
      const first = swiper.activeIndex || 0;
      const visible = cards ? Number(swiper.params.slidesPerView) || 1 : 1;
      const last = Math.min(first + visible, total);
      for (let i = first; i < last; i++) activate(swiper.slides[i]);
      count.textContent = (last === first + 1 ? first + 1 : (first + 1) + '–' + last) + ' of ' + total;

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
      a11y: {
        enabled: true,
        prevSlideMessage: 'Previous ' + item,
        nextSlideMessage: 'Next ' + item,
        slideLabelMessage: '{{index}} of {{slidesLength}}',
        scrollOnFocus: false,
        wrapperLiveRegion: false
      },
      on: { init: sync, slideChange: sync, resize: sync, breakpoint: sync, imagesReady: sync }
    });
    jump.addEventListener('change', () => {
      if (jump.value !== '') swiper.slideTo(Number(jump.value));
      jump.value = '';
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

  }

  function activate(root) {
    root?.querySelectorAll('img[data-src]').forEach(img => {
      img.loading = 'eager';
      img.src = img.dataset.src;
      delete img.dataset.src;
    });
  }

  const scheduled = new WeakSet();
  function defer(root) {
    if (!root || scheduled.has(root)) return;
    scheduled.add(root);
    const start = () => {
      activate(root.querySelector('.swiper-slide'));
      window.SiteResources.carousel().then(() => mount(root)).catch(() => {
        activate(root);
        root.classList.add('gallery-fallback');
      });
    };
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          observer.disconnect();
          start();
        }
      }, {rootMargin:'200px'});
      observer.observe(root);
    } else start();
  }

  let zoom, zoomPending;
  document.addEventListener('click', event => {
    const link = event.target.closest('a.glightbox, a.media-gallery-open');
    if (!link || zoom || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (!zoomPending) zoomPending = window.SiteResources.zoom().then(() => {
      zoom = GLightbox({selector: 'a.glightbox, a.media-gallery-open', touchNavigation:true, zoomable:true});
      return zoom;
    }).catch(err => { zoomPending = null; throw err; });
    zoomPending.then(instance => {
      const links = [...document.querySelectorAll('a.glightbox, a.media-gallery-open')];
      instance.openAt(links.indexOf(link));
    }).catch(() => { location.href = link.href; });
  });
  window.PortfolioMediaGallery = { mount, defer };
  document.querySelectorAll('[data-media-gallery]').forEach(defer);
})();
