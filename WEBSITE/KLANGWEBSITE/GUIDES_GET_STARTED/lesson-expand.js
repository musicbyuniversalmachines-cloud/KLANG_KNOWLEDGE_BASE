(() => {
  const button = document.querySelector('.lesson-expand-all');
  const steps = Array.from(document.querySelectorAll('.lesson-step'));
  if (!button || !steps.length) return;
  const allOpen = () => steps.every(step => step.open);
  const sync = () => {
    button.textContent = allOpen() ? 'COLLAPSE ALL' : 'EXPAND ALL';
  };
  button.addEventListener('click', () => {
    const open = !allOpen();
    steps.forEach(step => { step.open = open; });
    sync();
  });
  steps.forEach(step => step.addEventListener('toggle', sync));
  sync();
  button.hidden = false;
})();
