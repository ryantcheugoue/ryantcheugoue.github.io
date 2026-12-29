{
  // Selecting a stop on the career map opens its pop-up. Esc, Close or a click outside closes it.
  document.querySelectorAll('.station').forEach(stop => {
    stop.setAttribute('aria-haspopup', 'dialog');
    stop.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey) return;
      event.preventDefault();
      document.getElementById('popup-' + stop.dataset.job).showModal();
    });
  });
  document.querySelectorAll('dialog').forEach(popup => popup.addEventListener('click', event => {
    if (event.target === popup) popup.close();
  }));
}
