(() => {
  const tools = document.querySelector('.lesson-tools');
  if (!tools) return;
  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.className = 'gs-button wtf-trigger';
  trigger.textContent = 'WTF';
  trigger.title = 'When Text Fails';
  trigger.setAttribute('aria-haspopup', 'dialog');
  tools.appendChild(trigger);

  const dialog = document.createElement('dialog');
  dialog.className = 'wtf-dialog';
  dialog.setAttribute('aria-labelledby', 'wtf-title');
  dialog.innerHTML = '<canvas aria-hidden="true"></canvas><div class="wtf-message"><p>WE WILL BE WORKING ON THIS</p><h2 id="wtf-title">WHEN TEXT FAILS</h2></div><button type="button" class="gs-button wtf-close" autofocus>CLOSE</button><a class="wtf-credit" href="https://cataas.com/" target="_blank" rel="noopener noreferrer">Cat images: Cat as a Service</a>';
  document.body.appendChild(dialog);
  const canvas = dialog.querySelector('canvas'), ctx = canvas.getContext('2d');
  const close = dialog.querySelector('.wtf-close');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const layers = [], rand = (a,b) => a + Math.random()*(b-a);
  let frame=0, last=0, w=1, h=1, lastRequest=-Infinity, pending=false, serial=0, burst=1, burstUntil=0;
  let seed=null;
  const running = () => dialog.open && !reduced.matches && !document.hidden && !!ctx;
  function draw() {
    if (!ctx || !dialog.open) return;
    ctx.fillStyle='#080808';ctx.fillRect(0,0,w,h);
    for (const l of layers) {
      const size=Math.min(w,h)*l.size, ratio=l.img.naturalWidth/l.img.naturalHeight;
      if (!ratio) continue;
      const iw=ratio>=1?size:size*ratio, ih=ratio>=1?size/ratio:size;
      ctx.save();ctx.translate(w/2,h/2);ctx.rotate(l.angle);ctx.globalAlpha=l.alpha;
      ctx.drawImage(l.img,-iw/2,-ih/2,iw,ih);ctx.restore();
    }
  }
  function resize() {
    if (!ctx || !dialog.open) return;
    const rect=canvas.getBoundingClientRect(), dpr=Math.min(window.devicePixelRatio||1,2);
    w=Math.max(1,rect.width);h=Math.max(1,rect.height);
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);draw();
  }
  function add(img) {
    if(layers.length>=32) layers.shift();
    layers.push({img,angle:rand(-Math.PI,Math.PI),speed:rand(-.65,.65),size:rand(.28,.78),alpha:rand(.25,.9)});
    draw();
  }
  function loadSeed() {
    if (seed) return;
    seed=new Image();
    seed.onload=()=>{if(!layers.length)add(seed);};
    seed.src='../IMAGES_KITTEN/Cheerful%20Crayon%20Kitten%20with%20Heart.png';
    if(seed.complete&&seed.naturalWidth&&!layers.length)add(seed);
  }
  function requestCat(now) {
    if(pending||now-lastRequest<5000)return;
    pending=true;lastRequest=now;
    const img=new Image();let done=false;
    const settle=ok=>{if(done)return;done=true;clearTimeout(timeout);pending=false;if(ok&&img.naturalWidth&&dialog.open)add(img);};
    const timeout=setTimeout(()=>settle(false),12000);
    img.onload=()=>settle(true);img.onerror=()=>settle(false);
    img.src='https://cataas.com/cat?width=480&height=480&t='+Date.now()+'-'+(++serial);
  }
  function tick(now) {
    frame=0;if(!running())return;
    const dt=last?Math.min((now-last)/1000,.05):0;last=now;
    if(now>burstUntil){burst=1;if(Math.random()<dt*.055){burst=rand(3,12);burstUntil=now+rand(500,1800);}}
    layers.forEach(l=>l.angle+=l.speed*dt*burst);
    requestCat(now);draw();frame=requestAnimationFrame(tick);
  }
  function sync() {
    if(running()&&!frame){last=0;frame=requestAnimationFrame(tick);}
    else if(!running()&&frame){cancelAnimationFrame(frame);frame=0;last=0;}
  }
  trigger.addEventListener('click', ()=>{
    if(dialog.open)return;
    // Avoid audio from a lesson continuing behind the modal.
    document.querySelectorAll('.lesson-video iframe').forEach(f=>f.replaceWith(f.cloneNode(true)));
    dialog.showModal();document.body.classList.add('wtf-open');
    loadSeed();resize();sync();close.focus({preventScroll:true});
  });
  close.addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>{
    document.body.classList.remove('wtf-open');
    sync();trigger.focus({preventScroll:true});
  });
  window.addEventListener('resize',resize);
  document.addEventListener('visibilitychange',sync);
  reduced.addEventListener('change',sync);
})();
