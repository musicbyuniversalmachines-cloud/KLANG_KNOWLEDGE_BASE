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
  // Replace the YouTube iframe contexts to stop playback without the YouTube API.
  // The original lazy-loading attributes and embed URLs are preserved.
  const stopYouTubeVideos = () => {
    document.querySelectorAll('iframe[src^="https://www.youtube-nocookie.com/embed/"], iframe[src^="https://www.youtube.com/embed/"]').forEach(frame => {
      frame.replaceWith(frame.cloneNode(true));
    });
  };
  // Add navigation inside every lesson except the final one.
  steps.slice(0, -1).forEach((step, index) => {
    const content = step.querySelector('.lesson-content');
    const next = steps[index + 1];
    const summary = next.querySelector('summary');
    if (!content || !summary) return;
    const nextButton = document.createElement('button');
    nextButton.type = 'button';
    nextButton.className = 'gs-button lesson-next';
    nextButton.textContent = 'NEXT';
    nextButton.setAttribute('aria-label', 'Next: ' + summary.textContent.trim());
    nextButton.setAttribute('aria-controls', next.id);
    nextButton.addEventListener('click', () => {
      step.open = false;
      next.open = true;
      stopYouTubeVideos();
      sync();
      summary.focus({ preventScroll: true });
      requestAnimationFrame(() => {
        summary.scrollIntoView({ block: 'start', behavior: 'auto' });
      });
    });
    content.appendChild(nextButton);
  });
  sync();
  button.hidden = false;
})();
