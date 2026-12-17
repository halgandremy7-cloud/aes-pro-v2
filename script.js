// En-tête : transparent sur la photo, blanc dès qu'on défile
const header = document.querySelector('.site-header');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// Menu mobile
const toggle = document.querySelector('.nav-toggle');
const menu = document.getElementById('menu');
if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    header.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  });
  menu.addEventListener('click', e => {
    if (e.target.closest('a')) {
      menu.classList.remove('open');
      header.classList.remove('menu-open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
}

// Services de l'accueil : le panneau survolé s'ouvre
const panels = document.querySelectorAll('.panel');
panels.forEach(p => {
  const activate = () => {
    panels.forEach(o => o.classList.toggle('is-active', o === p));
  };
  p.addEventListener('mouseenter', activate);
  p.addEventListener('focus', activate);
});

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
