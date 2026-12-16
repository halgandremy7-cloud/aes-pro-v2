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
    if (e.target.closest('a')) { menu.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }
  });
}

// Galerie : agrandir une photo
const buttons = document.querySelectorAll('.gallery button');
if (buttons.length) {
  const dialog = document.createElement('dialog');
  dialog.className = 'lightbox';
  dialog.innerHTML = '<button type="button" aria-label="Fermer">×</button><img alt="">';
  document.body.appendChild(dialog);
  const big = dialog.querySelector('img');
  buttons.forEach(b => b.addEventListener('click', () => {
    big.src = b.dataset.full;
    big.alt = b.querySelector('img').alt;
    dialog.showModal();
  }));
  dialog.addEventListener('click', () => dialog.close());
}
