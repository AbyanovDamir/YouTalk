const header = document.querySelector('.site-header');
const burgerButton = document.querySelector('.site-header__burger');
const menu = document.querySelector('.site-header__menu');

if (header && burgerButton && menu) {
  const closeMenu = () => {
    header.classList.remove('site-header--open');
    burgerButton.setAttribute('aria-expanded', 'false');
  };

  burgerButton.addEventListener('click', () => {
    const isOpen = header.classList.toggle('site-header--open');
    burgerButton.setAttribute('aria-expanded', String(isOpen));
  });

  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMenu();
    }
  });
}
