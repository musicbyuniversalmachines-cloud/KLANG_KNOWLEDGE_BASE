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
    scheduleNav();
  });
  steps.forEach(step => step.addEventListener('toggle', sync));
  // Replace the YouTube iframe contexts to stop playback without the YouTube API.
  // The original lazy-loading attributes and embed URLs are preserved.
  const stopYouTubeVideos = () => {
    document.querySelectorAll('iframe[src^="https://www.youtube-nocookie.com/embed/"], iframe[src^="https://www.youtube.com/embed/"]').forEach(frame => {
      frame.replaceWith(frame.cloneNode(true));
    });
  };
  // Both NEXT controls share the same lesson transition and playback reset.
  const advanceFrom = step => {
    const next = steps[steps.indexOf(step) + 1];
    const summary = next?.querySelector('summary');
    if (!summary) return;
    step.open = false;
    next.open = true;
    stopYouTubeVideos();
    sync();
    summary.focus({ preventScroll: true });
    requestAnimationFrame(() => {
      summary.scrollIntoView({ block: 'start', behavior: 'auto' });
      scheduleNav();
    });
  };
  // Floating navigation for the expanded lesson currently in the viewport.
  const floatingNav = document.createElement('aside');
  floatingNav.className = 'lesson-floating-nav';
  floatingNav.setAttribute('role', 'navigation');
  floatingNav.setAttribute('aria-label', 'Current lesson navigation');
  floatingNav.hidden = true;
  document.body.classList.add('lesson-nav-enabled');
  document.body.appendChild(floatingNav);
  let activeStep = null;
  let pendingFrame = 0;
  const jumpTo = target => {
    target.scrollIntoView({ block: 'start', behavior: 'auto' });
    scheduleNav();
  };
  const addNavButton = (label, target, title, action) => {
    const control = document.createElement('button');
    control.type = 'button';
    control.textContent = label;
    if (title) control.title = title;
    control.addEventListener('click', action || (() => jumpTo(target)));
    floatingNav.appendChild(control);
  };
  const updateNav = () => {
    const height = window.innerHeight;
    const reference = Math.min(100, height / 5);
    const visible = steps.filter(step => step.open).map(step => ({
      step, rect: step.getBoundingClientRect()
    })).filter(({ rect }) => rect.bottom > 0 && rect.top < height);
    // Prefer the open section at the reading position, then the next visible section.
    const current = visible.find(({ rect }) => rect.top <= reference && rect.bottom > reference)
      || visible.find(({ rect }) => rect.bottom > reference)
      || visible[visible.length - 1];
    const step = current ? current.step : null;
    if (step === activeStep) return;
    activeStep = step;
    floatingNav.replaceChildren();
    floatingNav.hidden = !step;
    if (!step) return;
    const summary = step.querySelector('summary');
    if (summary) addNavButton('TOP OF SECTION', summary, summary.textContent.trim());
    step.querySelectorAll('.lesson-video').forEach((video, index) => {
      const title = video.querySelector('iframe')?.title;
      addNavButton('VIDEO ' + (index + 1), video, title);
    });
    const next = steps[steps.indexOf(step) + 1];
    if (next) {
      const nextTitle = next.querySelector('summary')?.textContent.trim();
      addNavButton('NEXT', null, 'Next: ' + nextTitle, () => advanceFrom(step));
    }
  };
  function scheduleNav() {
    if (pendingFrame) return;
    pendingFrame = requestAnimationFrame(() => {
      pendingFrame = 0;
      updateNav();
    });
  }
  steps.forEach(step => step.addEventListener('toggle', scheduleNav));
  window.addEventListener('scroll', scheduleNav, { passive: true });
  window.addEventListener('resize', scheduleNav);
  window.addEventListener('pageshow', scheduleNav);
  if (typeof ResizeObserver !== 'undefined') {
    const observer = new ResizeObserver(scheduleNav);
    steps.forEach(step => observer.observe(step));
  }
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
    nextButton.addEventListener('click', () => advanceFrom(step));
    content.appendChild(nextButton);
  });
  sync();
  button.hidden = false;
  scheduleNav();
})();
