/* Public component explorer: public GitHub image/registry sources only.
   Existing curated gallery remains the offline fallback. */
(() => {
  "use strict";
  const root = document.getElementById("component-explorer");
  if (!root) return;
  const fallback = document.getElementById("component-explorer-fallback");
  const grid = root.querySelector("[data-explorer-grid]");
  const search = root.querySelector("input");
  const filters = root.querySelector("[data-explorer-filters]");
  const count = root.querySelector("[data-explorer-count]");
  const more = root.querySelector("[data-explorer-more]");
  const dialog = root.querySelector("dialog");
  const detailName = dialog.querySelector("[data-explorer-title]");
  const detailCopy = dialog.querySelector("[data-explorer-description]");
  const detailImages = dialog.querySelector("[data-explorer-images]");
  const RAW = "https://raw.githubusercontent.com/musicbyuniversalmachines-cloud/KLANG_KNOWLEDGE_BASE/main/";
  const endpoint = path => RAW + path.split("/").map(encodeURIComponent).join("/");
  const fileOK = name => typeof name === "string" && /^[^/\\]+\.(png|jpe?g|webp)$/i.test(name);
  const refOK = name => typeof name === "string" && /^[A-Za-z0-9_]+$/.test(name);
  const node = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  const existing = new Map();
  for (const figure of fallback.querySelectorAll("figure")) {
    const image = figure.querySelector("img");
    const ref = image?.getAttribute("src")?.split("/").pop()?.replace(/THUMB\.png$/, "");
    if (ref) existing.set(ref, {
      name: figure.querySelector(".klang-behaviour-name")?.textContent,
      description: figure.querySelector(".klang-behaviour-description")?.textContent,
      src: image.getAttribute("src")
    });
  }
  const categories = {SURFACE:"Surfaces", PROCESS:"Processes", EVENT:"Modulation", MORPHER:"Modulation", MODULE_EVENT:"Events", KLANG:"Events"};
  const excluded = new Set(["WXUYamahaFB01CCBlock","WXUYamahaFB01FMBlock","WXUMiniSynthFB01SpectralGestureSurfaceView"]);
  // Existing website descriptions are retained by matching the visual class;
  // registry names are authoritative, including Simple Trigger / Simple Pulse.
  const overrides = {
    WXUMiniSimpleTimerTriggerSurface: "Repeating timed trigger events.",
    WXUMiniSimplePPQTriggerSurface: "Clock-synchronised pulse triggers."
  };
  let all = [], category = "All", limit = 16, active = null, detailGeneration = 0;
  const histories = new Map();
  async function get(path) {
    const r = await fetch(endpoint(path), {credentials:"omit", signal:AbortSignal.timeout(15000)});
    if (!r.ok) throw Error("HTTP " + r.status);
    return r.json();
  }
  const imagePath = (ref, filename) => endpoint("KLANG_IMAGES/" + ref + "/" + filename);
  function history(ref) {
    if (!histories.has(ref)) histories.set(ref, get("KLANG_IMAGES/" + ref + "/IMAGE_HISTORY.json").catch(() => null));
    return histories.get(ref);
  }
  function matches(c, row) { return !c.registeredClass || c.registeredClass === row.cls; }
  function usable(c, row) {
    return matches(c,row) && fileOK(c.filename) && c.displayMode === "DARK_MODE" &&
      c.qualityStatus !== "NEEDS_CLEAN_CAPTURE" && !/^(FULL|INSPECTOR|MENU)/i.test(c.filename);
  }
  function makeImage(src, alt, fallbackSrc) {
    const image = node("img");
    image.src = src; image.alt = alt; image.loading = "lazy"; image.decoding = "async";
    image.addEventListener("error", () => {
      if (fallbackSrc && image.getAttribute("src") !== fallbackSrc) {
        image.src = fallbackSrc; return;
      }
      image.replaceWith(node("span","klang-explorer-unavailable","Image unavailable"));
    });
    return image;
  }
  function imageBox(row) {
    const box = node("div","klang-behaviour-image");
    box.append(makeImage(row.src,"",row.fallback?.src));
    return box;
  }
  function card(row) {
    const tile = node("button","klang-behaviour-tile klang-explorer-card");
    tile.type = "button";
    tile.append(imageBox(row));
    const caption = node("div","klang-explorer-caption");
    caption.append(node("span","klang-behaviour-name",row.name));
    if (row.description) caption.append(node("span","klang-behaviour-description",row.description));
    else if (row.group && row.group !== "PROCESSES") caption.append(node("span","klang-behaviour-description",row.group));
    tile.append(caption);tile.addEventListener("click",()=>openDetail(row));return tile;
  }
  function render() {
    const query = search.value.trim().toLowerCase();
    const rows = all.filter(row => (category === "All" || row.category === category) &&
      (!query || [row.name,row.category,row.group,row.description].join(" ").toLowerCase().includes(query)));
    grid.replaceChildren(...rows.slice(0,limit).map(card));
    if (!rows.length) grid.append(node("p","klang-explorer-empty","No matching components."));
    count.textContent = rows.length + (rows.length === 1 ? " component" : " components");
    more.hidden = rows.length <= limit;
  }
  function renderFilters() {
    const names = ["All", ...["Surfaces","Processes","Modulation","Events"].filter(name => all.some(r=>r.category===name))];
    filters.replaceChildren(...names.map(name=>{
      const b=node("button","",name);b.type="button";b.setAttribute("aria-pressed",String(name===category));
      b.addEventListener("click",()=>{category=name;limit=16;for(const peer of filters.children)peer.setAttribute("aria-pressed",String(peer===b));render();});return b;
    }));
  }
  function detailImage(src, row, label, fallbackSrc) {
    const figure = node("figure","klang-explorer-detail-figure");
    const img = makeImage(src,row.name,fallbackSrc);img.loading="eager";
    figure.append(img);if(label)figure.append(node("figcaption","",label));return figure;
  }
  async function openDetail(row) {
    active = row;
    const gen = ++detailGeneration;
    detailName.textContent = row.name;
    detailCopy.textContent = row.description || (row.group && row.group !== "PROCESSES" ? row.group : row.category);
    detailImages.replaceChildren(detailImage(row.src,row,"",row.fallback?.src));
    dialog.showModal();
    const h = await history(row.ref);
    if (gen !== detailGeneration || active !== row || !dialog.open || !h) return;
    const captures = (h.captures || []).filter(c=>usable(c,row));
    const master = h.mastersByComponentAndStyle?.[row.cls]?.DARK_MODE;
    const preferred = captures.find(c=>c.filename===master?.filename);
    const ordered = [preferred,...captures.filter(c=>c!==preferred)].filter(Boolean);
    const shown = new Set();
    const variants = ordered.filter(c=>!shown.has(c.filename)&&shown.add(c.filename));
    if (variants.length) {
      detailImages.replaceChildren(...variants.map(c=>detailImage(imagePath(row.ref,c.filename),row,
        variants.length > 1 ? (["Circle","XY Lissajous"].includes(c.variant) ? c.variant : "View " + (variants.indexOf(c)+1)) : "",row.fallback?.src)));
    }
  }
  search.addEventListener("input",()=>{limit=16;render()});
  more.addEventListener("click",()=>{limit+=16;render()});
  dialog.querySelector("button").addEventListener("click",()=>dialog.close());
  dialog.addEventListener("close",()=>{active=null;++detailGeneration});
  async function init() {
    try {
      const [registry,index,styles]=await Promise.all([get("KLANG_COMPONENT_REGISTRY.json"),get("KLANG_COMPONENT_IMAGE_INDEX.json"),get("KLANG_IMAGES/IMAGE_STYLE_INDEX.json")]);
      const byRef=new Map();
      for(const [path,meta] of Object.entries(styles.images)){
        const slash=path.indexOf("/"),ref=path.slice(0,slash),filename=path.slice(slash+1);
        if(meta.displayMode!=="DARK_MODE"||!fileOK(filename)||/^(FULL|INSPECTOR|MENU)/i.test(filename))continue;
        if(!byRef.has(ref))byRef.set(ref,[]);
        byRef.get(ref).push(filename);
      }
      const rows=[];
      for(const c of registry.components){
        const ref=index.components[c.class]?.imageRef, cat=categories[c.type];
        // Hardware-specific synths and drum renderers retain their own existing sections.
        // No placeholders, shared-family guesses or development-only CLASSIC cards.
        if(!cat||excluded.has(c.class)||!refOK(ref))continue;
        const local=existing.get(ref),images=byRef.get(ref)||[];
        if(!images.length&&!local)continue;
        const sorted=images.slice().sort((a,b)=>b.localeCompare(a,undefined,{numeric:true}));
        rows.push({cls:c.class,name:c.name,category:cat,group:c.menuGroup,ref,fallback:local,
          description:overrides[c.class]||local?.description||"",
          src:sorted.length?imagePath(ref,sorted[0]):local.src, files:sorted});
      }
      // Resolve multiple candidates to owner-designated master when recorded.
      await Promise.all(rows.filter(row=>row.files.length>1).map(async row=>{
        const h=await history(row.ref),master=h?.mastersByComponentAndStyle?.[row.cls]?.DARK_MODE;
        if(master&&row.files.includes(master.filename))row.src=imagePath(row.ref,master.filename);
      }));
      if(!rows.length)throw Error("No public component captures");
      all=rows.sort((a,b)=>["Surfaces","Processes","Modulation","Events"].indexOf(a.category)-["Surfaces","Processes","Modulation","Events"].indexOf(b.category)||a.name.localeCompare(b.name));
      renderFilters();render();root.hidden=false;fallback.hidden=true;
    }catch(error){console.warn("Component explorer using existing gallery:",error);}
  }
  // Defer external fetches until visitors approach the gallery.
  if("IntersectionObserver" in window){
    const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){observer.disconnect();init()}},{rootMargin:"650px"});
    observer.observe(fallback);
  }else init();
})();
