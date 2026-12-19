/* RETRO: randomised archive of credited photographs. No photo processing. */
(() => {
  "use strict";
  if (window.KLANG_RETRO_LOADED) return;
  window.KLANG_RETRO_LOADED = true;
  const HOLD_MIN = 8000;
  const HOLD_RANGE = 4000;
  const FADE_OUT = 440;
  const LOAD_TIMEOUT = 8000;
  const sleep = ms => new Promise(resolve => window.setTimeout(resolve, ms));

  function shuffled(list) {
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function isHttps(value) {
    try { return new URL(value).protocol === "https:"; }
    catch (_) { return false; }
  }

  function valid(entry) {
    return entry && typeof entry.NAME === "string" && Number.isInteger(entry.YEAR) &&
      typeof entry.AUTHOR === "string" && typeof entry.IMAGE_TITLE === "string" &&
      typeof entry.LICENSE === "string" && isHttps(entry.IMAGE_URL) &&
      isHttps(entry.SOURCE_URL) && isHttps(entry.LICENSE_URL);
  }

  // Load before fading; leave the current image and its credit visible on error.
  function preload(entry) {
    return new Promise((resolve, reject) => {
      const image = new Image();
      const timer = window.setTimeout(() => finish(false), LOAD_TIMEOUT);
      function finish(ok) {
        window.clearTimeout(timer);
        image.onload = null;
        image.onerror = null;
        if (ok && image.naturalWidth > 0) resolve(image);
        else reject(new Error("RETRO image unavailable"));
      }
      image.referrerPolicy = "no-referrer";
      image.decoding = "async";
      image.alt = entry.NAME + " synthesiser";
      image.className = "klang-retro-photo";
      image.onload = () => finish(true);
      image.onerror = () => finish(false);
      image.src = entry.IMAGE_URL;
    });
  }

  function init(root) {
    let photo = root.querySelector(".klang-retro-photo");
    const name = root.querySelector(".klang-retro-name");
    const author = root.querySelector(".klang-retro-author");
    const title = root.querySelector(".klang-retro-source");
    const licence = root.querySelector(".klang-retro-licence");
    const changes = root.querySelector(".klang-retro-changes");
    const pauseControl = root.querySelector(".klang-retro-pause");
    if (!photo || !name || !author || !title || !licence || !changes || !pauseControl) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const panel = root.closest("[role=tabpanel]");
    let inView = false;
    let paused = false;
    let busy = false;
    let first = true;
    let timer = null;
    let catalogue = null;
    let bag = [];
    let current = root.dataset.initialName || "";

    function visible() {
      return inView && !document.hidden && !(panel && panel.hidden);
    }

    function canRotate() {
      return visible() && !paused && !motion.matches;
    }

    function clearTimer() {
      if (timer !== null) window.clearTimeout(timer);
      timer = null;
    }

    function updateControl() {
      pauseControl.hidden = motion.matches;
      pauseControl.textContent = paused ? "RESUME" : "PAUSE";
      pauseControl.setAttribute("aria-pressed", String(paused));
      pauseControl.setAttribute("aria-label", paused ? "Resume RETRO image rotation" : "Pause RETRO image rotation");
    }

    function schedule(delay = HOLD_MIN + Math.random() * HOLD_RANGE) {
      clearTimer();
      if (canRotate() && !busy) {
        timer = window.setTimeout(() => {
          timer = null;
          void advance();
        }, delay);
      }
    }

    function sync() {
      updateControl();
      if (!visible() || paused) { clearTimer(); return; }
      if (busy) return;
      if (first) { void advance(); return; }
      if (!canRotate()) { clearTimer(); return; }
      if (timer === null) schedule();
    }

    function nextEntry(entries) {
      if (bag.length === 0) {
        bag = shuffled(entries);
        // Avoid repeating the last machine across a reshuffle.
        if (bag.length > 1 && bag[0].NAME === current) {
          [bag[0], bag[1]] = [bag[1], bag[0]];
        }
      }
      return bag.shift();
    }

    function show(entry, image) {
      // Swap the photo and all attribution together.
      photo.replaceWith(image);
      photo = image;
      name.textContent = entry.NAME + " / " + entry.YEAR;
      author.textContent = entry.AUTHOR;
      title.textContent = "SOURCE";
      title.title = entry.IMAGE_TITLE;
      title.setAttribute("aria-label", "Photo source: " + entry.IMAGE_TITLE);
      title.href = entry.SOURCE_URL;
      licence.textContent = entry.LICENSE;
      licence.href = entry.LICENSE_URL;
      changes.textContent = entry.SOURCE_CHANGES || "";
      changes.hidden = !entry.SOURCE_CHANGES;
      current = entry.NAME;
    }

    async function advance() {
      if (busy || !visible() || (!first && !canRotate())) return;
      busy = true;
      let failed = false;
      try {
        if (catalogue === null) {
          // The JSON file is authoritative. The embedded snapshot keeps the
          // installation running during partial host uploads or network errors.
          try {
            const controller = new AbortController();
            const timeout = window.setTimeout(() => controller.abort(), 4000);
            let json;
            try {
              const response = await fetch(root.dataset.retroSrc, {credentials:"same-origin", cache:"no-cache", signal:controller.signal});
              if (!response.ok) throw new Error("RETRO catalogue unavailable");
              json = await response.json();
            } finally { window.clearTimeout(timeout); }
            catalogue = Array.isArray(json) ? json.filter(valid) : [];
            if (catalogue.length === 0) throw new Error("RETRO catalogue is empty");
          } catch (error) {
            const embedded = document.getElementById("retro-embedded-catalogue");
            const json = embedded ? JSON.parse(embedded.textContent) : [];
            catalogue = Array.isArray(json) ? json.filter(valid) : [];
            if (catalogue.length === 0) throw error;
            console.warn("RETRO: using embedded catalogue snapshot");
          }
        }
        const attempted = new Set();
        // On a failed external image, try another without showing a broken frame.
        for (let i = 0; i < catalogue.length * 2 && attempted.size < catalogue.length; i++) {
          if (!visible() || paused || (!first && motion.matches)) break;
          const entry = nextEntry(catalogue);
          if (attempted.has(entry.NAME)) continue;
          attempted.add(entry.NAME);
          if (entry.NAME === current && catalogue.length > 1) continue;
          let loaded;
          try { loaded = await preload(entry); }
          catch (_) { continue; }
          if (!visible() || paused || (!first && motion.matches)) break;
          if (!motion.matches) {
            root.classList.add("is-switching");
            await sleep(FADE_OUT);
            if (!visible() || paused || (!first && motion.matches)) break;
          }
          show(entry, loaded);
          // Commit the zero-opacity style before starting the fade back in.
          if (!motion.matches) void loaded.offsetWidth;
          first = false;
          return;
        }
        failed = true;
      } catch (error) {
        console.warn("RETRO:", error);
        if (catalogue && catalogue.length === 0) catalogue = null;
        failed = true;
      } finally {
        root.classList.remove("is-switching");
        busy = false;
        if (failed && first && motion.matches) first = false;
        schedule(failed ? 20000 : undefined);
      }
    }

    pauseControl.addEventListener("click", () => {
      paused = !paused;
      clearTimer();
      sync();
    });
    document.addEventListener("visibilitychange", sync);
    if (motion.addEventListener) motion.addEventListener("change", sync);
    else if (motion.addListener) motion.addListener(sync);
    if (panel && "MutationObserver" in window) {
      new MutationObserver(sync).observe(panel, {attributes:true, attributeFilter:["hidden"]});
    }
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(entries => {
        inView = entries.some(entry => entry.isIntersecting);
        sync();
      }, {threshold:0});
      observer.observe(root);
    } else {
      inView = true;
      sync();
    }
    updateControl();
  }

  function boot() {
    document.querySelectorAll("[data-retro]").forEach(init);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot, {once:true});
  else boot();
})();
