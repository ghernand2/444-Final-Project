// Accessible disclosure menus for the primary navigation.
(() => {
  const buttons = document.querySelectorAll('.primary-nav .has-menu > button');

  const setOpen = (button, open) => {
    button.setAttribute('aria-expanded', String(open));
    document.getElementById(button.getAttribute('aria-controls')).hidden = !open;
  };
  const closeAll = () => buttons.forEach((b) => setOpen(b, false));

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const willOpen = button.getAttribute('aria-expanded') !== 'true';
      closeAll();
      setOpen(button, willOpen);
    });
  });

  // Escape closes the menu and returns focus to its button.
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const open = [...buttons].find((b) => b.getAttribute('aria-expanded') === 'true');
    if (open) { setOpen(open, false); open.focus(); }
  });

  // Click outside closes menus.
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.has-menu')) closeAll();
  });
})();
