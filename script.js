// Menu mobile
const toggle = document.querySelector('.nav-toggle');
const menu = document.getElementById('menu');
if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  });
  menu.addEventListener('click', e => {
    if (e.target.closest('.sub a, .site-nav > a')) {
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
}

// Réalisations : filtre par type de travaux
const filters = document.querySelectorAll('.tabs button');
const tiles = document.querySelectorAll('.tile');
filters.forEach(b => b.addEventListener('click', () => {
  filters.forEach(o => o.setAttribute('aria-pressed', o === b));
  tiles.forEach(t => { t.hidden = b.dataset.filter !== 'all' && t.dataset.cat !== b.dataset.filter; });
}));

// Réalisations : agrandir une photo
if (tiles.length) {
  const dialog = document.createElement('dialog');
  dialog.className = 'lightbox';
  dialog.innerHTML = '<button type="button" aria-label="Fermer">×</button><img alt="">';
  document.body.appendChild(dialog);
  const big = dialog.querySelector('img');
  tiles.forEach(t => t.addEventListener('click', () => {
    big.src = t.dataset.full;
    big.alt = t.querySelector('img').alt;
    dialog.showModal();
  }));
  dialog.addEventListener('click', () => dialog.close());
}
