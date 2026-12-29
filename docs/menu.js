{
  // Small screens: the button opens and closes the menu. Esc, a link or a tap outside closes it.
  const button = document.getElementById('menu'), nav = document.getElementById('nav');
  const set = open => { nav.classList.toggle('open', open); button.setAttribute('aria-expanded', open); };
  const isOpen = () => nav.classList.contains('open');
  button.addEventListener('click', () => set(!isOpen()));
  document.addEventListener('click', event => {
    if (isOpen() && !button.contains(event.target) && (!nav.contains(event.target) || event.target.closest('a'))) set(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && isOpen()) { set(false); button.focus(); }
  });
}
