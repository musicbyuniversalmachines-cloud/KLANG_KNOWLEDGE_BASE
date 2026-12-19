/* RETRO: animated views of credited photographs. Source files remain unchanged. */
(() => {
  "use strict";
  if (window.KLANG_RETRO_LOADED) return;
  window.KLANG_RETRO_LOADED = true;
  const range = (min,max) => min + Math.random() * (max-min);
  const choose = items => items[Math.floor(Math.random() * items.length)];
  const GLITCHES = ["tracking", "split", "tape", "dropout", "smear", "roll"];
  // Different shots have different temporal character, including occasional long holds.
  function shotTime() {
    const band = choose([[3200,5400],[6500,11500],[16000,32000]]);
    return Math.round(range(band[0],band[1]));
  }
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
      entry.MIDI_IN === true && entry.MIDI_FACTORY === true && entry.MIDI_VERIFIED === true && typeof entry.AUTHOR === "string" && typeof entry.IMAGE_TITLE === "string" &&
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

  function init(root, syncData = () => {}) {
    let photo = root.querySelector(".klang-retro-photo");
    const name = root.querySelector(".klang-retro-name");
    const author = root.querySelector(".klang-retro-author");
    const title = root.querySelector(".klang-retro-source");
    const licence = root.querySelector(".klang-retro-licence");
    const changes = root.querySelector(".klang-retro-changes");
    const pauseControl = root.querySelector(".retro-nodes-pause");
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
    let dwell = shotTime();
    let lastGlitch = "";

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
      pauseControl.setAttribute("aria-label", paused ? "Resume RETRO animations" : "Pause RETRO animations");
    }

    function schedule(delay = dwell) {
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
      if (canRotate()) root.classList.remove("is-paused");
      else root.classList.add("is-paused");
      syncData(canRotate());
      if (!visible() || paused || motion.matches) { clearTimer(); return; }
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

    // Random endpoints are safe inside the crop: translation cannot uncover an edge.
    // A random midpoint changes speed during the same camera move.
    function camera(image) {
      dwell = shotTime();
      const state = () => {
        const scale = range(1.035,1.72);
        const limit = (scale-1)*34;
        return {x:range(8,92),y:range(12,88),tx:range(-limit,limit),ty:range(-limit,limit),scale};
      };
      const a=state(), c=state(), speed=choose([.06,.17,.38,.69,.91]);
      const b={};
      for (const key of ["x","y","tx","ty","scale"]) b[key]=a[key]+(c[key]-a[key])*speed;
      for (const [label,point] of [["a",a],["b",b],["c",c]]) {
        image.style.setProperty("--retro-pos-"+label,point.x.toFixed(2)+"% "+point.y.toFixed(2)+"%");
        image.style.setProperty("--retro-transform-"+label,"translate("+point.tx.toFixed(2)+"%, "+point.ty.toFixed(2)+"%) scale("+point.scale.toFixed(3)+")");
      }
      image.style.setProperty("--retro-shot",Math.round(dwell+range(400,1400))+"ms");
      image.classList.add("is-moving");
    }

    function transition() {
      const modes=GLITCHES.filter(mode=>mode!==lastGlitch);
      lastGlitch=choose(modes);
      root.dataset.glitch=lastGlitch;
      const band=choose([[560,850],[1000,1450],[1800,2450]]);
      const duration=Math.round(range(...band));
      root.style.setProperty("--retro-glitch-time",duration+"ms");
      root.style.setProperty("--retro-out",Math.round(duration*.76)+"ms");
      root.style.setProperty("--retro-in",Math.round(range(480,2300))+"ms");
      return duration;
    }

    function setGlitchPhoto(image) {
      // Use the same credited URL as the currently displayed photograph.
      root.style.setProperty("--retro-glitch-photo","url("+JSON.stringify(image.src)+")");
    }

    function show(entry, image) {
      // Swap the photo and all attribution together.
      if (!motion.matches) {
        camera(image);
        const opacity=Math.random()<.30 ? 1 : choose([.18,.28,.42,.58,.76]);
        root.style.setProperty("--retro-background-opacity",String(opacity));
        root.style.setProperty("--retro-opacity-time",Math.round(range(650,2200))+"ms");
      } else dwell=shotTime();
      photo.replaceWith(image);
      photo = image;
      setGlitchPhoto(image);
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
            const duration=transition();
            root.classList.add("is-switching");
            await sleep(duration);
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
    setGlitchPhoto(photo);
    if (!motion.matches) camera(photo);
    sync();
  }


  // Layer 3 is decorative data, not captured or transmitted MIDI.
  // Synthetic messages use F0 / 7D / 7-bit data / F7 framing.
  function initDataLayer(root) {
    const layer = root.querySelector(".klang-retro-data-layer");
    if (!layer || layer.dataset.ready) return () => {};
    layer.dataset.ready = "true";
    const tracks=[];
    const hex = n => n.toString(16).toUpperCase().padStart(2,"0");
    const byte = () => hex(Math.floor(Math.random()*128));
    const packet = () => ["F0","7D",...Array.from({length:8+Math.floor(Math.random()*7)},byte),"F7"].join(" ");
    // Different positions, rates, phases and directions; muted by the layer CSS.
    const lanes = [
      {axis:"horizontal",pos:10,speed:116,reverse:false,opacity:.62},
      {axis:"horizontal",pos:34,speed:83,reverse:true,opacity:.88},
      {axis:"horizontal",pos:61,speed:145,reverse:false,opacity:.66,accent:true},
      {axis:"horizontal",pos:86,speed:97,reverse:true,opacity:.76},
      {axis:"vertical",pos:43,speed:85,reverse:false,opacity:.52},
      {axis:"vertical",pos:71,speed:61,reverse:true,opacity:.81,accent:true},
      {axis:"vertical",pos:91,speed:113,reverse:false,opacity:.65}
    ];
    for (const config of lanes) {
      const lane = document.createElement("div");
      lane.className = "retro-hex-lane retro-hex-lane--"+config.axis+(config.accent?" retro-hex-lane--accent":"");
      lane.style.setProperty("--lane-position",config.pos+"%");
      lane.style.setProperty("--lane-duration",config.speed+"s");
      lane.style.setProperty("--lane-direction",config.reverse?"reverse":"normal");
      lane.style.setProperty("--lane-delay",-Math.random()*config.speed+"s");
      lane.style.setProperty("--lane-opacity",String(config.opacity));
      const track=document.createElement("div");
      track.className="retro-hex-track";
      const group=document.createElement("div");
      group.className="retro-hex-group";
      if (config.axis==="horizontal") {
        group.textContent=Array.from({length:10},packet).join("     ");
      } else {
        for(let p=0;p<26;p++){
          const bytes=packet().split(" ");
          for(let i=0;i<bytes.length;i+=5){
            const row=document.createElement("span");
            row.className="retro-hex-row";
            row.textContent=bytes.slice(i,i+5).join(" ");
            group.append(row);
          }
        }
      }
      // Equal-length copies keep both directions looping without a visible jump.
      track.append(group,group.cloneNode(true));
      lane.append(track);
      layer.append(lane);
      tracks.push(track);
    }
    let active=false, shown=true, timer=null;
    function jitterSpeeds() {
      for (const track of tracks) {
        const speed=choose([.38,.62,.9,1.25,1.8,2.4]);
        for (const animation of (track.getAnimations?.() || [])) {
          if (animation.updatePlaybackRate) animation.updatePlaybackRate(speed);
          else animation.playbackRate=speed;
        }
      }
    }
    function schedule() {
      if (!active) return;
      const delay=shown ? range(2200,3800) : range(1400,2700);
      timer=window.setTimeout(()=>{
        timer=null;
        if (!active) return;
        shown=!shown;
        root.classList.toggle("is-hex-hidden",!shown);
        if (shown) jitterSpeeds();
        schedule();
      },Math.round(delay));
    }
    return running=>{
      if (running===active) return;
      active=running;
      if (timer!==null) { window.clearTimeout(timer); timer=null; }
      if (active) { if (shown) jitterSpeeds(); schedule(); }
    };
  }

  function boot() {
    document.querySelectorAll("[data-retro-layers]").forEach(root => { init(root, initDataLayer(root)); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot, {once:true});
  else boot();
})();
