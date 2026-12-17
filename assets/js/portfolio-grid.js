(() => {
  'use strict';
  const grid = document.getElementById('portfolio-container');
  const buttons = [...document.querySelectorAll('.portfolio-filters button[data-filter]')];
  const count = document.getElementById('project-count');
  const search = document.getElementById('project-search');
  const clear = document.getElementById('project-search-clear');
  const reset = document.getElementById('project-search-reset');
  const empty = document.getElementById('project-search-empty');
  const more = document.getElementById('project-load-more');
  const load = document.getElementById('project-load-button');
  const all = buttons.find(button => button.dataset.filter === '*');
  const normalize = value => value.normalize('NFKC').toLowerCase();
  const catalog = [...grid.querySelectorAll('template.project-template')].map(template => {
    const card = template.content.firstElementChild;
    return {template, card, searchable: normalize(card.dataset.search)};
  });
  const batch = () => matchMedia('(min-width: 992px)').matches && !navigator.connection?.saveData ? 9 : 6;
  let active = all, results = [], shown = 0;
  function summary() {
    count.textContent = results.length ? 'Showing ' + shown + ' of ' + results.length + ' projects' : 'No matching projects';
    more.hidden = shown >= results.length;
    load.textContent = 'Load ' + Math.min(batch(), results.length - shown) + ' more projects ↓';
    empty.hidden = results.length !== 0;
  }
  function append(amount) {
    const end = Math.min(shown + amount, results.length);
    const fragment = document.createDocumentFragment();
    for (let i = shown; i < end; i++) {
      const node = results[i].template.content.cloneNode(true);
      const img = node.querySelector('img');
      if (img && i === 0) { img.loading = 'eager'; img.fetchPriority = 'high'; }
      const preview = node.querySelector('.preview-link');
      if (img && preview) { img.style.cursor = 'pointer'; img.addEventListener('click', () => preview.click()); }
      fragment.append(node);
    }
    grid.append(fragment);
    shown = end;
    summary();
  }
  function remember() {
    const url = new URL(location.href);
    if (search.value) url.searchParams.set('q', search.value); else url.searchParams.delete('q');
    if (active !== all) url.searchParams.set('category', active.dataset.filter.slice(1)); else url.searchParams.delete('category');
    history.replaceState({...history.state, portfolioShown: shown}, '', url);
  }
  function showCategory(selected, limit = batch()) {
    active = selected;
    const terms = normalize(search.value).trim().split(/\s+/u).filter(Boolean);
    results = catalog.filter(({card, searchable}) => (selected === all || card.matches(selected.dataset.filter)) && terms.every(term => searchable.includes(term)));
    grid.querySelectorAll(':scope > .portfolio-item').forEach(card => card.remove());
    shown = 0;
    for (const button of buttons) button.setAttribute('aria-pressed', String(button === selected));
    clear.hidden = search.value.length === 0;
    append(limit);
    remember();
  }
  function clearSearch(selected = active) {
    search.value = '';
    search.focus({preventScroll:true});
    showCategory(selected);
    const box = search.getBoundingClientRect();
    const headerBottom = document.getElementById('header')?.getBoundingClientRect().bottom || 0;
    if (box.top < headerBottom + 8 || box.bottom > innerHeight) search.scrollIntoView({block:'center',behavior:'instant'});
  }
  search.form.addEventListener('submit', event => event.preventDefault());
  search.addEventListener('input', () => showCategory(active));
  search.addEventListener('keydown', event => { if (event.key === 'Escape' && search.value) {event.preventDefault();clearSearch();} });
  clear.addEventListener('click', () => clearSearch());
  reset.addEventListener('click', () => clearSearch(all));
  for (const button of buttons) button.addEventListener('click', () => showCategory(button));
  load.addEventListener('click', () => {
    const previous = shown;
    append(batch()); remember();
    // If the final batch hides the button, retain keyboard focus on new content.
    if (more.hidden) {
      const first = grid.querySelectorAll(':scope > .portfolio-item')[previous];
      const link = first?.querySelector('a');
      link?.focus({preventScroll:true});
    }
  });
  const params = new URLSearchParams(location.search);
  search.value = params.get('q') || '';
  const selected = buttons.find(b => b.dataset.filter === '.' + params.get('category')) || all;
  const restored = Number(history.state?.portfolioShown);
  showCategory(selected, Number.isInteger(restored) && restored > 0 ? Math.min(restored,catalog.length) : batch());
})();