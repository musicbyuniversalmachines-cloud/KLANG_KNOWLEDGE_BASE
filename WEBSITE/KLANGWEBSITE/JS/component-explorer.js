/* Public component explorer: registered identities and indexed website derivatives.
   No private data. The curated static gallery remains the offline fallback. */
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
  const dialog = document.getElementById("klang-explorer-dialog");
  if (!dialog) return;
  const detailName = dialog.querySelector("[data-explorer-title]");
  const detailCopy = dialog.querySelector("[data-explorer-description]");
  const detailCategory = dialog.querySelector("[data-explorer-category]");
  const detailImages = dialog.querySelector("[data-explorer-images]");
  const detailStatus = dialog.querySelector("[data-explorer-status]");
  const detailViews = dialog.querySelector("[data-explorer-views]");
  const viewSelect = dialog.querySelector("[data-explorer-view]");
  const fitButton = dialog.querySelector("[data-explorer-fit]");
  const fullButton = dialog.querySelector("[data-explorer-full]");
  const paneControls = dialog.querySelector("[data-explorer-panes]");
  const componentButton = dialog.querySelector("[data-explorer-component]");
  const inspectorButton = dialog.querySelector("[data-explorer-inspector]");
  const RAW = "https://raw.githubusercontent.com/musicbyuniversalmachines-cloud/KLANG_KNOWLEDGE_BASE/main/";
  const SITE = "WEBSITE/KLANGWEBSITE/IMAGES_KLANG/";
  const endpoint = path => RAW + path.split("/").map(encodeURIComponent).join("/");
  const fileOK = name => typeof name === "string" && /^[A-Za-z0-9_ .-]+\.(png|jpe?g|webp)$/i.test(name);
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
  const excluded = new Set(["WXUYamahaFB01CCBlock","WXUYamahaFB01FMBlock","WXUMiniSynthFB01SpectralGestureSurfaceView","WXUMidiGuideGenericSynthCCBlock","WXUMidiGuideGenericSynthPlayer","WXUGeneralMidiDrumPlayerProcess","WXUIntegraSynthCCBlock","WXUMU128PartSynthCCBlock","WXURolandTR08CCBlock","WXUVolcaDrumPartSynthCCBlock"]);
  const overrides = {
    WXUMiniSimpleTimerTriggerSurface: "Repeating timed trigger events.",
    WXUMiniSimplePPQTriggerSurface: "Clock-synchronised pulse triggers."
  };
  let all = [], category = "All", limit = 16, active = null, detailGeneration = 0, viewGeneration = 0;
  let remoteManifest = false, captures = [], inspectors = [], selectedView = "", mode = "fit", pane = "component";
  const histories = new Map();
  async function getURL(url) {
    const r = await fetch(url, {credentials:"omit", signal:AbortSignal.timeout(15000)});
    if (!r.ok) throw Error("HTTP " + r.status);
    return r.json();
  }
  const get = path => getURL(endpoint(path));
  async function manifest() {
    try {
      const data = await getURL("IMAGES_KLANG/MASTER_IMAGE_INDEX.json");
      if (!Array.isArray(data.records) || data.schemaVersion !== 1) throw Error("Invalid image index");
      return data;
    } catch {
      remoteManifest = true;
      const data = await get(SITE+"MASTER_IMAGE_INDEX.json");
      if (!Array.isArray(data.records) || data.schemaVersion !== 1) throw Error("Invalid image index");
      return data;
    }
  }
  // Original captures are mirrored under the host's website image directory.
  // GitHub remains authoritative and is the fallback when a host image fails.
  function originalSources(ref, filename, sha) {
    const path="KLANG_IMAGES/"+ref+"/"+filename;
    const version=/^[a-f0-9]{40}$/.test(sha||"") ? "?v="+sha.slice(0,12) : "";
    return ["IMAGES_KLANG/"+path.split("/").map(encodeURIComponent).join("/")+version,endpoint(path)+version];
  }
  function history(ref) {
    if (!histories.has(ref)) histories.set(ref, get("KLANG_IMAGES/" + ref + "/IMAGE_HISTORY.json").catch(() => null));
    return histories.get(ref);
  }
  // Task 2 keeps Inspector captures separate from canvas image history.
  // Fetch current public metadata on open; do not infer a view from filenames.
  async function inspectorHistory(ref) {
    try {
      const r=await fetch(endpoint("KLANG_IMAGES/"+ref+"/INSPECTOR/INSPECTOR_HISTORY.json"),
        {credentials:"omit",cache:"no-store",signal:AbortSignal.timeout(15000)});
      if(!r.ok)return null;
      return await r.json();
    } catch { return null; }
  }
  function inspectorMatches(c,row) {
    return c.captureKind==="INSPECTOR" && c.registeredClass===row.cls && c.visualClass===row.ref &&
      (row.hardwareProfileId?c.hardwareProfileId===row.hardwareProfileId:!c.hardwareProfileId) &&
      (!row.hardwareModule||!c.moduleType||c.moduleType===row.hardwareModule) &&
      fileOK(c.filename) && /^[a-f0-9]{40}$/.test(c.gitBlobSha||"");
  }
  function inspectorCaptures(h,row) {
    if(h?.schemaVersion!==1||h.captureCategory!=="INSPECTOR"||h.visualClass!==row.ref||
       h.registeredClass!==row.cls||!Array.isArray(h.captures))return [];
    const seen=new Set();
    return h.captures.filter(c=>inspectorMatches(c,row)&&!seen.has(c.filename)&&seen.add(c.filename))
      .sort((a,b)=>(Number.isFinite(a.scrollOrder)?a.scrollOrder:Infinity)-(Number.isFinite(b.scrollOrder)?b.scrollOrder:Infinity)||a.filename.localeCompare(b.filename,undefined,{numeric:true}));
  }
  function updatePaneControls() {
    paneControls.hidden=inspectors.length===0;
    componentButton.setAttribute("aria-pressed",String(pane==="component"));
    inspectorButton.setAttribute("aria-pressed",String(pane==="inspector"));
    viewSelect.replaceChildren();
    if(pane==="inspector"){
      for(const [i,c] of inspectors.entries()){
        const label=c.scrollPosition==="UPPER"?"Upper view":c.scrollPosition==="LOWER"?"Lower view":"Inspector view "+(i+1);
        viewSelect.append(new Option(label,c.filename));
      }
      selectedView=inspectors.some(c=>c.filename===selectedView)?selectedView:inspectors[0]?.filename||"";
      detailViews.hidden=inspectors.length<2;
    }else{
      viewSelect.append(new Option("Primary view",""));
      for(const [i,c] of captures.entries())viewSelect.append(new Option(["Circle","XY Lissajous"].includes(c.variant)?c.variant:"View "+(i+2),c.filename));
      detailViews.hidden=captures.length===0;
    }
    viewSelect.value=selectedView;
  }
  function usable(c, row) {
    return c.registeredClass === row.cls && (row.hardwareProfileId ? c.hardwareProfileId === row.hardwareProfileId : !c.hardwareProfileId) && fileOK(c.filename) && c.displayMode === "DARK_MODE" &&
      c.qualityStatus !== "NEEDS_CLEAN_CAPTURE" && !/^(FULL|INSPECTOR|MENU)/i.test(c.filename);
  }
  function validVariant(v, kind) {
    return v && fileOK(v.filename) && v.filename.endsWith(kind+".png") &&
      /^[a-f0-9]{40}$/.test(v.gitBlobSha) && Number.isInteger(v.width) && v.width>0 &&
      Number.isInteger(v.height) && v.height>0;
  }
  function variantSources(v) {
    const version = "?v="+v.gitBlobSha.slice(0,12);
    const remote = endpoint(SITE+v.filename)+version;
    return remoteManifest ? [remote] : ["IMAGES_KLANG/"+encodeURIComponent(v.filename)+version,remote];
  }
  function makeImage(sources, alt, onload, onerror) {
    const image = node("img");
    const urls = [...new Set(sources.filter(Boolean))];
    let i = 0;
    image.alt = alt; image.loading = "lazy"; image.decoding = "async";
    image.addEventListener("load",()=>onload?.(image));
    image.addEventListener("error", () => {
      if (++i < urls.length) { image.src=urls[i]; return; }
      image.replaceWith(node("span","klang-explorer-unavailable","Image unavailable"));
      onerror?.();
    });
    if (urls.length) image.src=urls[0];
    return image;
  }
  function imageBox(row) {
    const box = node("div","klang-behaviour-image");
    const img = makeImage(row.sources,"");
    img.width=320;img.height=220;
    box.append(img);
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
  function renderDetail() {
    const row=active;
    if(!row) return;
    const ticket=++viewGeneration;
    const inspector=pane==="inspector"?inspectors.find(c=>c.filename===selectedView)||inspectors[0]:null;
    const original=pane==="component"&&selectedView&&captures.find(c=>c.filename===selectedView);
    const v=pane==="component"?(row.master?.variants[mode==="full"?"FULL":"MEDIUM"]||(mode==="fit"?row.medium:null)):null;
    // Alternative captures have no derived manifest files: request only the selected one.
    // Original-sized images (including chosen alternate captures) use the
    // HOST MIRROR first. FIT retains the optimized MEDIUM pipeline.
    let sources=inspector?originalSources(row.ref+"/INSPECTOR",inspector.filename,inspector.gitBlobSha):
      original?originalSources(row.ref,original.filename,original.gitBlobSha):
      v&&mode==="full"?[...originalSources(row.ref,row.master.sourcePath.split("/").pop(),row.master.sourceGitBlobSha),...variantSources(v)]:
      v?[...variantSources(v),...(row.primary?originalSources(row.ref,row.primary.filename,row.primary.gitBlobSha):[]),...row.sources]:
      row.primary?[...originalSources(row.ref,row.primary.filename,row.primary.gitBlobSha),...(mode==="fit"?row.sources:[])]:row.sources;
    fitButton.setAttribute("aria-pressed",String(mode==="fit"));
    fullButton.setAttribute("aria-pressed",String(mode==="full"));
    fullButton.disabled=!inspector&&!v&&!original&&!row.primary;
    detailImages.classList.toggle("is-native",mode==="full");
    detailStatus.textContent="Loading image…";
    const img=makeImage(sources,row.name+(inspector?" — Inspector":""),
      image=>{if(ticket===viewGeneration&&active===row)detailStatus.textContent=image.naturalWidth+" × "+image.naturalHeight+" px"+(mode==="full"?" · original size":"")+(inspector?.coverage?.startsWith("PARTIAL")?" · partial Inspector capture":"");},
      ()=>{if(ticket===viewGeneration&&active===row)detailStatus.textContent="Image unavailable";});
    img.loading="eager";
    detailImages.replaceChildren(img);
    detailImages.scrollTop=0;detailImages.scrollLeft=0;
  }
  async function openDetail(row) {
    active = row;
    const gen = ++detailGeneration;
    captures=[];inspectors=[];selectedView="";mode="fit";pane="component";
    detailName.textContent = row.name;
    detailCategory.textContent=row.category;
    detailCopy.textContent = row.description || (row.group && row.group !== "PROCESSES" ? row.group : "");
    updatePaneControls();
    dialog.showModal();
    renderDetail();
    // Separate asynchronous lookups: an absent normal history must not suppress a registered Inspector.
    const ihPending=inspectorHistory(row.ref).then(ih=>{
      if(gen!==detailGeneration||active!==row||!dialog.open)return;
      inspectors=inspectorCaptures(ih,row);
      updatePaneControls();
    });
    const h = await history(row.ref);
    if (gen !== detailGeneration || active !== row || !dialog.open || !h) return;
    // Current hardware MASTERs may supersede a reviewed primary capture,
    // but only when the registered class and exact hardware profile agree.
    if(row.primary){
      const promoted=row.hardwareProfileId?(h.mastersByHardwareProfileAndStyle?.[row.hardwareProfileId]?.DARK_MODE||h.mastersByComponentAndStyle?.[row.cls]?.DARK_MODE):
        h.mastersByComponentAndStyle?.[row.cls]?.DARK_MODE;
      const exact=(h.captures||[]).find(c=>usable(c,row)&&c.filename===promoted?.filename&&c.gitBlobSha===promoted?.gitBlobSha);
      if(exact&&(exact.filename!==row.primary.filename||exact.gitBlobSha!==row.primary.gitBlobSha)){
        row.primary={filename:exact.filename,gitBlobSha:exact.gitBlobSha};row.medium=null;renderDetail();
      }
    }
    const primary=row.primary?.filename||row.master?.sourcePath.split("/").pop();
    captures=(h.captures||[]).filter(c=>usable(c,row)&&c.filename!==primary);
    const seen = new Set();
    captures=captures.filter(c=>!seen.has(c.filename)&&seen.add(c.filename));
    if(pane==="component")updatePaneControls();
    await ihPending;
  }
  // The pictured hardware cards use the same dialog, not a separate viewer.
  // Their exact profile/module/class/ref/capture bindings were derived from
  // SUPPORTED_SYNTHS.json; the pinned reviewed image works without metadata fetch.
  for(const tile of document.querySelectorAll("[data-hardware-profile]")){
    const d=tile.dataset, image=tile.querySelector("img");
    if(!refOK(d.hardwareProfile)||!refOK(d.hardwareClass)||!refOK(d.hardwareRef)||
       !fileOK(d.hardwareFile)||!/^[a-f0-9]{40}$/.test(d.hardwareSha||"")||
       !["CC_BLOCK","DRUM_PLAYER","GENERAL","SYSEX_FX","SYSEX_EQ","SYSEX_VOICE"].includes(d.hardwareModule))continue;
    tile.addEventListener("click",()=>openDetail({
      cls:d.hardwareClass,ref:d.hardwareRef,hardwareModule:d.hardwareModule,
      hardwareProfileId:d.hardwareModule==="GENERAL"?null:d.hardwareProfile,
      category:d.hardwareModule.startsWith("SYSEX_")?"Supported Synths — SysEx Control":d.hardwareModule==="CC_BLOCK"?"Supported Synths — CC Control":"Drum Renderers",
      name:tile.querySelector(".klang-behaviour-name")?.textContent||"",
      description:tile.querySelector(".klang-behaviour-description")?.textContent||"",
      primary:{filename:d.hardwareFile,gitBlobSha:d.hardwareSha},
      medium:fileOK(d.hardwareMedium)&&d.hardwareMedium.endsWith("MEDIUM.png")?{filename:d.hardwareMedium,gitBlobSha:d.hardwareSha}:null,
      sources:[image?.getAttribute("src")].filter(Boolean)
    }));
  }
  componentButton.addEventListener("click",()=>{if(pane!=="component"){pane="component";selectedView="";mode="fit";updatePaneControls();renderDetail()}});
  inspectorButton.addEventListener("click",()=>{if(active&&inspectors.length&&pane!=="inspector"){pane="inspector";selectedView="";mode="fit";updatePaneControls();renderDetail()}});
  viewSelect.addEventListener("change",()=>{selectedView=viewSelect.value;mode="fit";renderDetail()});
  fitButton.addEventListener("click",()=>{if(mode!=="fit"){mode="fit";renderDetail()}});
  fullButton.addEventListener("click",()=>{if(mode!=="full"&&!fullButton.disabled){mode="full";renderDetail()}});
  search.addEventListener("input",()=>{limit=16;render()});
  more.addEventListener("click",()=>{limit+=16;render()});
  dialog.querySelector("[data-explorer-close]").addEventListener("click",()=>dialog.close());
  dialog.addEventListener("close",()=>{active=null;++detailGeneration;++viewGeneration;detailImages.replaceChildren()});
  async function init() {
    try {
      const [registry,index,assets]=await Promise.all([get("KLANG_COMPONENT_REGISTRY.json"),get("KLANG_COMPONENT_IMAGE_INDEX.json"),manifest()]);
      const masters=new Map();
      for(const m of assets.records){
        if(m.displayMode!=="DARK_MODE"||m.hardwareProfileId||!refOK(m.registeredClass)||!refOK(m.visualClass)||
           !["THUMB","MEDIUM","FULL"].every(k=>validVariant(m.variants?.[k],k))||
           typeof m.sourcePath!=="string"||!m.sourcePath.startsWith("KLANG_IMAGES/"+m.visualClass+"/")||
           !fileOK(m.sourcePath.split("/").pop()))continue;
        masters.set(m.registeredClass,m);
      }
      const rows=[];
      for(const c of registry.components){
        const ref=index.components[c.class]?.imageRef, cat=categories[c.type];
        if(!cat||excluded.has(c.class)||!refOK(ref))continue;
        const m=masters.get(c.class),master=m?.visualClass===ref?m:null;
        // Shared visual classes are resolved by registered identity, not by latest capture.
        const local=existing.get(ref);
        const knownLocal=local && (ref!=="WXUTimeLineProcessMorphBaseView" || c.class==="WXCalculatorSineWave") ? local : null;
        if(!master&&!knownLocal)continue;
        const sources=master?variantSources(master.variants.THUMB):[knownLocal.src];
        if(knownLocal)sources.push(knownLocal.src);
        rows.push({cls:c.class,name:c.name,category:cat,group:c.menuGroup,ref,master,
          description:overrides[c.class]||knownLocal?.description||"",sources});
      }
      if(!rows.length)throw Error("No public component thumbnails");
      all=rows.sort((a,b)=>["Surfaces","Processes","Modulation","Events"].indexOf(a.category)-["Surfaces","Processes","Modulation","Events"].indexOf(b.category)||a.name.localeCompare(b.name));
      renderFilters();render();root.hidden=false;fallback.hidden=true;
    }catch(error){console.warn("Component explorer using existing gallery:",error);}
  }
  if("IntersectionObserver" in window){
    const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){observer.disconnect();init()}},{rootMargin:"650px"});
    observer.observe(fallback);
  }else init();
})();
