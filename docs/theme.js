{
  // Follows the visitor's system setting until they use the switch, then remembers their choice.
  const root = document.documentElement, button = document.getElementById('theme');
  const system = matchMedia('(prefers-color-scheme: dark)');
  const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : system.matches;
  const label = () => { button.querySelector('span').textContent = isDark() ? 'Light mode' : 'Dark mode'; };
  button.addEventListener('click', () => {
    root.dataset.theme = isDark() ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch {}
    label();
  });
  system.addEventListener('change', label);
  label();
}
