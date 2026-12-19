/* RETRO / NODES — independent of the slideshow and the journey tabs. */
(() => {
  "use strict";
  if (window.KLANG_RETRO_NODES_LOADED) return;
  window.KLANG_RETRO_NODES_LOADED = true;
  const range = (a,b) => a + Math.random() * (b-a);
  const clamp = (x,a,b) => Math.max(a,Math.min(b,x));
  const tau = Math.PI * 2;
  const ns = "http://www.w3.org/2000/svg";
  const https = url => { try { return new URL(url).protocol === "https:"; } catch (_) { return false; } };
  const valid = d => d && typeof d.NAME === "string" && Number.isInteger(d.YEAR) &&
    typeof d.IMAGE_TITLE === "string" && typeof d.AUTHOR === "string" && typeof d.LICENSE === "string" &&
    https(d.IMAGE_URL) && https(d.SOURCE_URL) && https(d.LICENSE_URL);
  function init(root) {
    const svg = root.querySelector("[data-retro-wires]");
    const nodes = Array.from(root.querySelectorAll(".retro-node"));
    const credits = Array.from(root.querySelectorAll("[data-node-credit]"));
    const button = root.querySelector(".retro-nodes-pause");
    if (!svg || nodes.length !== 4 || credits.length !== 4 || !button) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const panel = root.closest("[role=tabpanel]");
    let visible = !("IntersectionObserver" in window), paused = false, frameId = null, last = null;
    let angle = -Math.PI * .79, startAngle = angle, target = angle, phase = "settled", elapsed = 0, duration = 2000, signalTime = 0;
    let cycles = 0, catalogue = [], pending = null, loading = false;
    let candidates = [];
    const names = nodes.map(node => node.dataset.name);
    function path(cls) {
      const p = document.createElementNS(ns,"path");
      p.setAttribute("class",cls);
      p.setAttribute("pathLength","100");
      svg.append(p);
      return p;
    }
    svg.replaceChildren();
    const loops = nodes.map(() => path("retro-nodes-wire retro-nodes-loop"));
    const spokes = nodes.map(() => path("retro-nodes-wire"));
    const signals = nodes.map(() => path("retro-nodes-signal"));
    function moving() { return visible && !document.hidden && !(panel && panel.hidden) && !paused && !media.matches; }
    function draw() {
      const u = phase === "swish" ? clamp(elapsed/duration,0,1) : 0;
      const swing = phase === "swish" ? Math.sin(Math.PI*u) : 0;
      const points = nodes.map((node,i) => {
        const a = angle+i*tau/4;
        const rad = 1+.035*Math.sin(i*1.8+u*tau)*swing;
        const x = 500+Math.cos(a)*317*rad, y = 500+Math.sin(a)*310*rad;
        node.style.left = x/10+"%";
        node.style.top = y/10+"%";
        node.style.transform = "translate(-50%,-50%) rotate("+(swing*Math.sin(i*1.7+u*3)*7)+"deg)";
        return {x,y,a};
      });
      points.forEach((p,i) => {
        const n = points[(i+1)%points.length], b = n.a, a = p.a;
        const bulge = 165+90*swing;
        loops[i].setAttribute("d",`M ${p.x} ${p.y} C ${p.x-Math.cos(a)*bulge-Math.sin(a)*210} ${p.y-Math.sin(a)*bulge+Math.cos(a)*210}, ${n.x-Math.cos(b)*bulge+Math.sin(b)*210} ${n.y-Math.sin(b)*bulge-Math.cos(b)*210}, ${n.x} ${n.y}`);
        const bend = (105+200*swing)*(i%2?1:-1);
        const d = `M 500 500 C ${500-Math.sin(a)*bend} ${500+Math.cos(a)*bend}, ${p.x-Math.cos(a)*100+Math.sin(a)*bend} ${p.y-Math.sin(a)*100-Math.cos(a)*bend}, ${p.x} ${p.y}`;
        spokes[i].setAttribute("d",d);
        signals[i].setAttribute("d",d);
        signals[i].style.strokeDashoffset = -((signalTime+i*19)%100);
      });
    }
    function chooseMove() {
      startAngle = angle;
      target = angle + (Math.random()<.5?-1:1)*(Math.PI/2*(Math.random()<.65?1:2)+range(-.18,.18));
      duration = range(1150,2200);
      elapsed = 0;
      phase = "swish";
    }
    function loadCatalogue() {
      const fallback = document.getElementById("retro-embedded-catalogue");
      try { catalogue = JSON.parse(fallback.textContent).filter(valid); } catch (_) {}
      fetch(root.dataset.retroSrc || "RETRO.json").then(r => {
        if (!r.ok) throw new Error("RETRO catalogue unavailable");
        return r.json();
      }).then(data => { if (Array.isArray(data) && data.filter(valid).length >= 4) { catalogue = data.filter(valid); candidates = []; } }).catch(()=>{});
    }
    function refill() {
      candidates = catalogue.filter(d=>!names.includes(d.NAME));
      for (let i=candidates.length-1;i>0;i--) {
        const j = Math.floor(Math.random()*(i+1));
        [candidates[i],candidates[j]] = [candidates[j],candidates[i]];
      }
    }
    // Preload a different machine between cycles. Do not alter the current node
    // or its attribution until the replacement photo is ready and the patch settles.
    function prepare() {
      if (loading || pending || !catalogue.length) return;
      if (!candidates.length) refill();
      const d = candidates.pop();
      if (!d || names.includes(d.NAME)) return;
      loading = true;
      const image = new Image();
      image.alt = d.NAME+" synthesiser"; image.referrerPolicy = "no-referrer"; image.decoding = "async";
      let timeout = window.setTimeout(()=>finish(false),8000);
      function finish(ok) {
        window.clearTimeout(timeout); image.onload = image.onerror = null; loading = false;
        if (ok && image.naturalWidth) pending = {d,image};
      }
      image.onload = ()=>finish(true); image.onerror = ()=>finish(false); image.src = d.IMAGE_URL;
    }
    function applyPending() {
      if (!pending) return;
      const {d,image} = pending;
      pending = null;
      if (names.includes(d.NAME)) return;
      const i = Math.floor(Math.random()*nodes.length), n = nodes[i], c = credits[i];
      n.querySelector("img").replaceWith(image);
      n.querySelector("figcaption").textContent = d.NAME+" / "+d.YEAR;
      n.dataset.name = d.NAME; names[i] = d.NAME;
      const source = document.createElement("a");
      source.href=d.SOURCE_URL; source.target="_blank"; source.rel="noopener noreferrer"; source.textContent=d.IMAGE_TITLE;
      const license = document.createElement("a");
      license.href=d.LICENSE_URL; license.target="_blank"; license.rel="noopener noreferrer"; license.textContent=d.LICENSE;
      c.replaceChildren(source,document.createTextNode(" — "+d.AUTHOR+" · "),license);
      if (d.SOURCE_CHANGES) c.append(document.createTextNode(" · "+d.SOURCE_CHANGES));
    }
    function tick(t) {
      frameId = null;
      if (!moving()) { last=null; return; }
      const dt = last===null?0:Math.min(t-last,50); last=t;
      elapsed += dt;
      signalTime += dt/(phase==="swish"?20:35);
      if (phase==="settled" && elapsed>=2000) chooseMove();
      if (phase==="swish") {
        const u=clamp(elapsed/duration,0,1);
        angle=startAngle+(target-startAngle)*u*u*(3-2*u);
        if (u>=1) {
          angle=target; phase="settled"; elapsed=0; cycles++;
          if (cycles%3===0) { applyPending(); prepare(); }
        }
      }
      draw();
      frameId=window.requestAnimationFrame(tick);
    }
    function sync() {
      button.hidden = media.matches;
      button.textContent = paused ? "RESUME" : "PAUSE";
      button.setAttribute("aria-pressed",String(paused));
      if (moving()) {
        if (frameId===null) { last=null; frameId=window.requestAnimationFrame(tick); }
      } else {
        if (frameId!==null) window.cancelAnimationFrame(frameId);
        frameId=null; last=null;
      }
    }
    button.addEventListener("click",()=>{paused=!paused; sync();});
    if (media.addEventListener) media.addEventListener("change",sync);
    else media.addListener(sync);
    document.addEventListener("visibilitychange",sync);
    if (panel && "MutationObserver" in window) new MutationObserver(sync).observe(panel,{attributes:true,attributeFilter:["hidden"]});
    if ("IntersectionObserver" in window) new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();}).observe(root);
    loadCatalogue(); draw(); sync();
  }
  const start=()=>document.querySelectorAll("[data-retro-nodes]").forEach(init);
  if (document.readyState==="loading") document.addEventListener("DOMContentLoaded",start,{once:true});
  else start();
})();
