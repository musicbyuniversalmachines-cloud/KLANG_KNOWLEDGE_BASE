/* RETRO / NODES — an evolving patch of vintage hardware. */
(() => {
  "use strict";
  if (window.KLANG_RETRO_NODES_LOADED) return;
  window.KLANG_RETRO_NODES_LOADED = true;
  const range = (a,b) => a + Math.random() * (b-a);
  const clamp = (x,a,b) => Math.max(a,Math.min(b,x));
  const mix = (a,b,t) => a+(b-a)*t;
  const pick = items => items[Math.floor(Math.random()*items.length)];
  const shuffle = items => {
    const result=items.slice();
    for(let i=result.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [result[i],result[j]]=[result[j],result[i]];
    }
    return result;
  };
  const tau=Math.PI*2, ns="http://www.w3.org/2000/svg";
  const https=url=>{try{return new URL(url).protocol==="https:";}catch(_){return false;}};
  const valid=d=>d&&typeof d.NAME==="string"&&Number.isInteger(d.YEAR)&&
    typeof d.IMAGE_TITLE==="string"&&typeof d.AUTHOR==="string"&&typeof d.LICENSE==="string"&&
    https(d.IMAGE_URL)&&https(d.SOURCE_URL)&&https(d.LICENSE_URL)&&
    d.MIDI_IN===true&&d.MIDI_FACTORY===true&&d.MIDI_VERIFIED===true&&https(d.MIDI_SOURCE_URL);
  function init(root) {
    const svg=root.querySelector("[data-retro-wires]");
    const holder=root.querySelector(".retro-nodes-cards");
    const stage=root.querySelector(".retro-nodes-stage");
    const core=root.querySelector(".retro-nodes-core");
    const creditHolder=root.querySelector(".retro-nodes-credits");
    const initial=Array.from(root.querySelectorAll(".retro-node"));
    const credits=Array.from(root.querySelectorAll("[data-node-credit]"));
    const button=root.querySelector(".retro-nodes-pause");
    if(!svg||!holder||!stage||!creditHolder||initial.length!==4||credits.length!==4||!button)return;
    const media=window.matchMedia("(prefers-reduced-motion: reduce)");
    const panel=root.closest("[role=tabpanel]");
    let visible=!("IntersectionObserver" in window),paused=false,frameId=null,last=null;
    const initialAngle=-Math.PI*.79;
    let phase="settled",elapsed=0,duration=2000,signalTime=0;
    let settleTime=range(1000,4200),signalRate=range(.014,.06);
    let catalogue=[],candidates=[],pending=null,loading=false,nextID=1;
    const width=n=>({2:24,3:22,4:19,5:17}[n]||17);
    const makeState=(node,credit)=>({id:String(nextID++),node,credit,name:node.dataset.name,fromA:0,toA:0,fromR:1,toR:1,fromO:1,toO:1,fromW:19,toW:19,halfH:125});
    let nodes=initial.map((node,i)=>makeState(node,credits[i]));
    let nextNodes=nodes.slice();
    nodes.forEach((n,i)=>{n.fromA=n.toA=initialAngle+i*tau/nodes.length;});
    const edges=new Map();
    svg.replaceChildren();
    function path(cls){
      const p=document.createElementNS(ns,"path");
      p.setAttribute("class",cls);p.setAttribute("pathLength","100");svg.append(p);return p;
    }
    function moving(){return visible&&!document.hidden&&!(panel&&panel.hidden)&&!paused&&!media.matches;}
    // A second, independent clock controls the entire network composite.
    // It never resets when a node is added, removed, settled or rewired.
    // Keep attribution and the pause button outside the fading stage.
    let exposure={from:1,to:1,elapsed:0,fade:0,hold:range(1600,4600)};
    function expose(dt){
      exposure.elapsed+=dt;
      if(exposure.elapsed>=exposure.fade+exposure.hold){
        const targets=[0,.06,.18,.36,.62,.88,1].filter(v=>Math.abs(v-exposure.to)>.05);
        const target=pick(targets);
        const band=pick([[420,900],[1100,2200],[2700,4400]]);
        exposure={from:exposure.to,to:target,elapsed:0,fade:range(...band),hold:range(1100,5700)};
      }
      const u=exposure.fade?clamp(exposure.elapsed/exposure.fade,0,1):1;
      const opacity=mix(exposure.from,exposure.to,u*u*(3-2*u)).toFixed(3);
      if(stage.style.opacity!==opacity)stage.style.opacity=opacity;
    }
    function restoreExposure(){
      exposure={from:1,to:1,elapsed:0,fade:0,hold:range(1600,4600)};
      stage.style.opacity="1";
    }
    function setGraph(wanted,immediate=false){
      for(const e of edges.values()){e.fromO=e.toO;e.toO=0;e.fromB=e.toB;}
      for(const [a,b] of wanted){
        const ids=[a,b].sort(),key=ids.join(":");
        if(edges.has(key)){
          const e=edges.get(key);e.toO=1;e.toB=range(-190,190);
        }else{
          const core=ids.includes("0"),bend=range(-190,190);
          edges.set(key,{a:ids[0],b:ids[1],line:path(core?"retro-nodes-wire":"retro-nodes-wire retro-nodes-loop"),
            signal:core?path("retro-nodes-signal"):null,fromO:immediate?1:0,toO:1,fromB:bend,toB:bend,offset:range(0,100)});
        }
      }
      if(immediate)for(const e of edges.values())e.fromO=e.toO;
    }
    // A rooted random tree always connects every machine to KLANG, directly or
    // through a peer. Additional cables produce different non-tree structures.
    function topology(list){
      const ids=shuffle(list.map(n=>n.id)), links=[], visited=["0"], used=new Set();
      function connect(a,b){
        if(a===b)return;
        const key=[a,b].sort().join(":");
        if(!used.has(key)){used.add(key);links.push([a,b]);}
      }
      for(const id of ids){connect(id,Math.random()<.52?"0":pick(visited));visited.push(id);}
      for(let i=0;i<ids.length;i++)if(Math.random()<.66)connect(ids[i],pick(ids));
      return links;
    }
    setGraph(nodes.flatMap((n,i)=>[["0",n.id],[n.id,nodes[(i+1)%nodes.length].id]]),true);
    function draw(){
      const u=phase==="swish"?clamp(elapsed/duration,0,1):1;
      const t=u*u*(3-2*u),swing=phase==="swish"?Math.sin(Math.PI*u):0;
      const points=new Map([["0",{x:500,y:500,opacity:1}]]);
      nodes.forEach((n,i)=>{
        const a=mix(n.fromA,n.toA,t),r=mix(n.fromR,n.toR,t)*(1+.035*Math.sin(i*1.8+u*tau)*swing);
        const opacity=mix(n.fromO,n.toO,t),w=mix(n.fromW,n.toW,t);
        // Keep the swishing cards within the stage even on noncircular paths.
        const halfW=w*5+7;
        const x=clamp(500+Math.cos(a)*317*r,halfW,1000-halfW);
        const y=clamp(500+Math.sin(a)*310*r,n.halfH,1000-n.halfH);
        n.node.style.left=x/10+"%";n.node.style.top=y/10+"%";n.node.style.width=w+"%";
        n.node.style.opacity=String(opacity);
        n.node.style.transform="translate(-50%,-50%) rotate("+(swing*Math.sin(i*1.7+u*3)*7)+"deg) scale("+(.45+.55*opacity)+")";
        points.set(n.id,{x,y,opacity});
      });
      for(const e of edges.values()){
        const a=points.get(e.a),b=points.get(e.b);
        if(!a||!b)continue;
        const dx=b.x-a.x,dy=b.y-a.y,dist=Math.hypot(dx,dy)||1;
        const bend=(mix(e.fromB,e.toB,t)+Math.sin(u*Math.PI)*95)*Math.min(1,dist/200);
        const nx=-dy/dist*bend,ny=dx/dist*bend;
        const d=`M ${a.x} ${a.y} C ${a.x+dx*.30+nx} ${a.y+dy*.30+ny}, ${a.x+dx*.70+nx} ${a.y+dy*.70+ny}, ${b.x} ${b.y}`;
        const opacity=mix(e.fromO,e.toO,t)*Math.min(a.opacity,b.opacity);
        e.line.setAttribute("d",d);e.line.style.opacity=String(opacity*(e.signal ? .62 : .48));
        if(e.signal){e.signal.setAttribute("d",d);e.signal.style.opacity=String(opacity*.8);e.signal.style.strokeDashoffset=-((signalTime+e.offset)%100);}
      }
    }
    function loadCatalogue(){
      try{catalogue=JSON.parse(document.getElementById("retro-embedded-catalogue").textContent).filter(valid);}catch(_){}
      fetch(root.dataset.retroSrc||"RETRO.json").then(r=>{if(!r.ok)throw Error("RETRO catalogue unavailable");return r.json();})
        .then(d=>{if(Array.isArray(d)&&d.filter(valid).length>=4){catalogue=d.filter(valid);candidates=[];}}).catch(()=>{});
    }
    // Load before adding a card. Never fade in a broken photo.
    function prepare(){
      if(loading||pending||!catalogue.length||!moving())return;
      const available=d=>!nodes.some(n=>n.name===d.NAME);
      candidates=candidates.filter(available);
      if(!candidates.length)candidates=shuffle(catalogue.filter(available));
      const d=candidates.pop();if(!d)return;
      loading=true;
      const image=new Image();image.alt=d.NAME+" synthesiser";image.referrerPolicy="no-referrer";image.decoding="async";
      let timeout=window.setTimeout(()=>finish(false),8000);
      function finish(ok){window.clearTimeout(timeout);image.onload=image.onerror=null;loading=false;if(ok&&image.naturalWidth)pending={d,image};}
      image.onload=()=>finish(true);image.onerror=()=>finish(false);image.src=d.IMAGE_URL;
    }
    function addPending(){
      if(!pending)return null;
      const {d,image}=pending;pending=null;
      if(nodes.some(n=>n.name===d.NAME))return null;
      const node=document.createElement("figure");node.className="retro-node";node.dataset.name=d.NAME;
      const caption=document.createElement("figcaption");caption.textContent=d.NAME+" / "+d.YEAR;node.append(image,caption);
      const credit=document.createElement("p");credit.setAttribute("data-node-credit","");
      const source=document.createElement("a");source.href=d.SOURCE_URL;source.target="_blank";source.rel="noopener noreferrer";source.textContent=d.IMAGE_TITLE;
      const licence=document.createElement("a");licence.href=d.LICENSE_URL;licence.target="_blank";licence.rel="noopener noreferrer";licence.textContent=d.LICENSE;
      credit.append(source,document.createTextNode(" — "+d.AUTHOR+" · "),licence);
      if(d.SOURCE_CHANGES)credit.append(document.createTextNode(" · "+d.SOURCE_CHANGES));
      node.style.opacity="0";holder.append(node);creditHolder.append(credit);
      const entry=makeState(node,credit);entry.fromR=.12;entry.fromO=0;entry.fromW=width(nodes.length);
      return entry;
    }
    const wrapAngle=a=>Math.atan2(Math.sin(a),Math.cos(a));
    function polar(x,y){
      const px=(x-500)/317,py=(y-500)/310;
      return {a:Math.atan2(py,px),r:Math.hypot(px,py)};
    }
    function overlaps(a,b,pad=18){
      return Math.abs(a.x-b.x)<a.hw+b.hw+pad&&Math.abs(a.y-b.y)<a.hh+b.hh+pad;
    }
    // Sample independent positions across the stage, not angles on a circle.
    // Measure the real card height at the proposed width, then reject positions
    // that would hide KLANG, overlap another resting card, or leave the frame.
    function chooseLayout(list){
      const rect=stage?.getBoundingClientRect?.();
      const sw=rect?.width||700,sh=rect?.height||515;
      const cw=core?.offsetWidth||sw*.25,ch=core?.offsetHeight||sh*.15;
      const centre={x:500,y:500,hw:cw/sw*500,hh:ch/sh*500};
      const desired=width(list.length);
      let sizes=[];
      for(const factor of [1,.91,.82,.73]){
        const w=desired*factor;
        sizes=list.map(n=>{
          n.node.style.width=w+"%";
          const pxH=n.node.offsetHeight||sw*w/100/1.72+32;
          return {n,w,hw:w*5+8,hh:pxH/sh*500+8};
        }).sort((a,b)=>b.hh-a.hh);
        for(let attempt=0;attempt<35;attempt++){
          const placed=[];
          for(const size of sizes){
            let found=null;
            for(let sample=0;sample<110;sample++){
              const p={...size,x:range(size.hw,1000-size.hw),y:range(size.hh,1000-size.hh)};
              if(!overlaps(p,centre)&&!placed.some(q=>overlaps(p,q))){found=p;break;}
            }
            if(!found)break;
            placed.push(found);
          }
          if(placed.length===sizes.length)return placed;
        }
      }
      // Compact, irregular grid fallback for exceptionally narrow stages.
      const positions=shuffle([[160,160],[500,160],[840,160],[160,500],[840,500],[160,840],[500,840],[840,840]]);
      return sizes.map((size,i)=>({...size,x:positions[i][0],y:positions[i][1]}));
    }
    function chooseMove(){
      phase="swish";elapsed=0;const band=pick([[650,1050],[1150,1950],[2600,4300]]);
      duration=range(...band);signalRate=range(.035,.12);
      const rotation=(Math.random()<.5?-1:1)*range(Math.PI*.35,Math.PI*1.60);
      nextNodes=nodes.slice();
      const count=nodes.length;
      // Usually change the population, sometimes simply rewire the current patch.
      const options=["hold"];
      if(count>2)options.push("remove","remove");
      if(count<5&&pending)options.push("add","add","add");
      const action=pick(options);
      if(action==="remove")nextNodes.splice(Math.floor(Math.random()*count),1);
      if(action==="add"){
        const newNode=addPending();
        if(newNode){nextNodes.splice(Math.floor(Math.random()*(count+1)),0,newNode);nodes.push(newNode);}
      }
      const layout=chooseLayout(nextNodes);
      for(const n of nodes){
        n.fromA=n.toA;n.fromW=n.toW;
        const p=layout.find(item=>item.n===n);
        if(!p){n.toA=n.fromA+rotation;n.toR=.12;n.toO=0;continue;}
        const dest=polar(p.x,p.y),desired=n.fromA+rotation;
        n.toA=desired+wrapAngle(dest.a-desired);
        n.toR=dest.r;n.toO=1;n.toW=p.w;n.halfH=p.hh;
        if(n.fromO===0){n.fromA=n.toA-rotation;n.fromW=p.w;}
      }
      setGraph(topology(nextNodes));
      prepare();
    }
    function finishMove(){
      phase="settled";elapsed=0;settleTime=range(850,4600);signalRate=range(.012,.065);
      for(const n of nodes){
        if(!nextNodes.includes(n)){n.node.remove();n.credit.remove();}
        else {n.fromA=n.toA;n.fromR=n.toR;n.fromO=n.toO;n.fromW=n.toW;}
      }
      nodes=nextNodes.slice();
      for(const [key,e] of edges){
        if(e.toO===0){e.line.remove();if(e.signal)e.signal.remove();edges.delete(key);}
        else {e.fromO=e.toO;e.fromB=e.toB;}
      }
    }
    function tick(t){
      frameId=null;
      if(!moving()){last=null;return;}
      const dt=last===null?0:Math.min(t-last,50);last=t;
      elapsed+=dt;signalTime+=dt*signalRate;
      expose(dt);
      if(phase==="settled"&&elapsed>=settleTime)chooseMove();
      if(phase==="swish"&&elapsed>=duration)finishMove();
      draw();
      frameId=window.requestAnimationFrame(tick);
    }
    function sync(){
      button.hidden=media.matches;button.textContent=paused?"RESUME":"PAUSE";button.setAttribute("aria-pressed",String(paused));
      if(media.matches){restoreExposure();if(phase==="swish"){finishMove();draw();}}
      if(moving()){
        if(frameId===null){last=null;frameId=window.requestAnimationFrame(tick);prepare();}
      }else{if(frameId!==null)window.cancelAnimationFrame(frameId);frameId=null;last=null;}
    }
    button.addEventListener("click",()=>{paused=!paused;sync();});
    if(media.addEventListener)media.addEventListener("change",sync);else media.addListener(sync);
    document.addEventListener("visibilitychange",sync);
    if(panel&&"MutationObserver" in window)new MutationObserver(sync).observe(panel,{attributes:true,attributeFilter:["hidden"]});
    if("IntersectionObserver" in window)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();}).observe(root);
    loadCatalogue();draw();sync();
  }
  const start=()=>document.querySelectorAll("[data-retro-nodes]").forEach(init);
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start,{once:true});else start();
})();
