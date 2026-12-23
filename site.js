(() => {
  const menu = document.querySelector('details.mob');
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });
  document.addEventListener('click', e => {
    if (!menu.contains(e.target) || e.target.closest('a')) menu.open = false;
  });
  const filters = document.getElementById('filters');
  if (!filters) return;
  const [query, area, year] = ['query','area','year'].map(id => document.getElementById(id));
  const all = Array.from(document.querySelectorAll('.publication'));
  const fold = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const status = document.getElementById('status');
  const apply = () => {
    const words = fold(query.value).trim().split(/\s+/);
    let count = 0;
    all.forEach(item => {
      const match = (!year.value || year.value === item.dataset.year)
        && (!area.value || item.dataset.area.split(' ').includes(area.value))
        && words.every(word => fold(item.textContent + ' ' + item.dataset.aliases).includes(word));
      item.hidden = !match;
      if (match) count++;
    });
    status.textContent = count ? count + (count===1 ? ' '+filters.dataset.one : ' '+filters.dataset.many) : filters.dataset.empty;
  };
  filters.addEventListener('input', apply);
  filters.addEventListener('change', apply);
  filters.addEventListener('reset', () => { setTimeout(apply, 0); });
  filters.addEventListener('submit', event => {event.preventDefault(); apply();});
  filters.hidden = false;
  apply();
  window.addEventListener('pageshow',apply);
})();
