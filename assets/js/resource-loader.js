/* Load local gallery dependencies once, only when needed. */
(() => {
  const pending = new Map();
  function load(path, css = false) {
    if (pending.has(path)) return pending.get(path);
    const promise = new Promise((resolve, reject) => {
      const node = document.createElement(css ? 'link' : 'script');
      if (css) { node.rel = 'stylesheet'; node.href = path; }
      else { node.src = path; node.async = true; }
      node.onload = resolve;
      node.onerror = () => { node.remove(); reject(new Error('Cannot load ' + path)); };
      document.head.append(node);
    });
    pending.set(path, promise);
    promise.catch(() => pending.delete(path));
    return promise;
  }
  window.SiteResources = {
    carousel: () => Promise.all([
      load('assets/vendor/swiper/swiper-bundle.min.css', true),
      load('assets/vendor/swiper/swiper-bundle.min.js')
    ]),
    zoom: () => Promise.all([
      load('assets/vendor/glightbox/css/glightbox.min.css', true),
      load('assets/vendor/glightbox/js/glightbox.min.js')
    ])
  };
})();