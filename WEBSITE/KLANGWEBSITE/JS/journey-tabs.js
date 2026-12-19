/*
 * KLANG website — shared editorial journey tabs.
 *
 * Add data-journey to a section or article. Inside it:
 *   <div class="journey-tabs" role="tablist" aria-label="Your topics">
 *     <button type="button" role="tab" id="example-tab-a"
 *       aria-controls="example-panel-a" aria-selected="true" tabindex="0">A</button>
 *     <button type="button" role="tab" id="example-tab-b"
 *       aria-controls="example-panel-b" aria-selected="false" tabindex="-1">B</button>
 *   </div>
 *   <div class="journey-panel" id="example-panel-a" role="tabpanel"
 *     aria-labelledby="example-tab-a" tabindex="0">First content</div>
 *   <div class="journey-panel" id="example-panel-b" role="tabpanel"
 *     aria-labelledby="example-tab-b" tabindex="0" hidden>Second content</div>
 *
 * Use page-unique IDs and the shared journey styles in CSS/website.css.
 * Any hash link to a panel or something inside it opens the relevant tab.
 * Other page scripts may manage media or forms; this controller only toggles
 * visibility and pauses videos when their panels become hidden.
 */
(() => {
  const controllers = [];

  document.querySelectorAll('[data-journey]').forEach(root => {
    const owns = element => element.closest('[data-journey]') === root;
    const tablist = Array.from(root.querySelectorAll('.journey-tabs[role="tablist"]')).find(owns);
    if (!tablist) return;

    const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'))
      .filter(tab => tab.closest('[role="tablist"]') === tablist);
    if (!tabs.length) return;

    const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
    if (panels.some(panel => !panel || !root.contains(panel) || !owns(panel) ||
        panel.getAttribute('role') !== 'tabpanel') || new Set(panels).size !== panels.length) return;

    function select(index, focus = false) {
      if (index < 0 || index >= tabs.length) return;
      tabs.forEach((tab, i) => {
        const active = i === index;
        const wasHidden = panels[i].hidden;
        tab.setAttribute('aria-selected', String(active));
        tab.tabIndex = active ? 0 : -1;
        panels[i].hidden = !active;
        if (!active && !wasHidden) panels[i].querySelectorAll('video').forEach(video => video.pause());
      });
      if (focus) tabs[index].focus();
    }

    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => select(i));
      tab.addEventListener('keydown', event => {
        let next;
        if (event.key === 'ArrowRight') next = (i + 1) % tabs.length;
        else if (event.key === 'ArrowLeft') next = (i + tabs.length - 1) % tabs.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = tabs.length - 1;
        else return;
        event.preventDefault();
        select(next, true);
      });
    });

    const selected = tabs.findIndex(tab => tab.getAttribute('aria-selected') === 'true');
    select(selected < 0 ? 0 : selected);
    controllers.push({ tabs, panels, select });
  });

  function followHash() {
    if (!location.hash) return;
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); }
    catch (_) { return; }
    const target = document.getElementById(id);
    if (!target) return;

    let revealed = false;
    controllers.forEach(({ tabs, panels, select }) => {
      let index = panels.findIndex(panel => panel === target || panel.contains(target));
      if (index < 0) index = tabs.findIndex(tab => tab === target || tab.contains(target));
      if (index < 0) return;
      select(index);
      revealed = true;
    });
    if (revealed) requestAnimationFrame(() => target.scrollIntoView({ block:'start' }));
  }

  window.addEventListener('hashchange', followHash);
  followHash();
})();
