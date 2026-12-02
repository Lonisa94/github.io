const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('#menu');
toggle.addEventListener('click', () => { const open = toggle.getAttribute('aria-expanded') === 'true'; toggle.setAttribute('aria-expanded', String(!open)); toggle.setAttribute('aria-label', open ? 'Открыть меню' : 'Закрыть меню'); menu.hidden = open; });
menu.addEventListener('click', event => { if (event.target.closest('a')) { menu.hidden = true; toggle.setAttribute('aria-expanded', 'false'); toggle.setAttribute('aria-label', 'Открыть меню'); } });

// Do not offer the current page as a navigation destination.
const currentPage = location.pathname.split('/').pop() || 'index.html';
for (const link of menu.querySelectorAll('a')) {
  if (link.getAttribute('href') === currentPage) link.hidden = true;
}
