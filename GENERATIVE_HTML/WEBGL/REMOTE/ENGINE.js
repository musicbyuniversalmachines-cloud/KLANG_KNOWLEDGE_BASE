export async function mount(root,base){
 const load=async name=>{const r=await fetch(new URL(name,base),{cache:"no-cache"});if(!r.ok)throw Error(name+": HTTP "+r.status);return r.text();};
 const cfg=JSON.parse(await load("SCENES.json"));
 const node=(parent,tag,label,cls)=>{const e=document.createElement(tag);if(label)e.textContent=label;if(cls)e.className=cls;parent.appendChild(e);return e;};
 root.replaceChildren();
 const style=node(root,"style");
 style.textContent=`
 .kg-remote{background:#101316;color:#ddd;padding:22px;box-sizing:border-box;font:12px/1.5 monospace;}
 .kg-remote h2{font-size:17px;letter-spacing:2px;color:#efa65d;margin:0 0 6px;}
 .kg-remote p{margin:4px 0 16px;color:#aaa;}
 .kg-controls{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0;}
 .kg-controls button{font:inherit;color:#ddd;background:#20262c;border:1px solid #525b63;padding:7px 12px;cursor:pointer;}
 .kg-controls button[aria-pressed=true]{color:#ffc17f;border-color:#efa65d;}
 .kg-grid{display:grid;gap:12px;}
 .kg-tile{min-width:0;border:1px solid #363f46;background:#080d13;padding:10px;}
 .kg-tile canvas{display:block;width:100%;height:clamp(180px,24vw,340px);}
 .kg-tile h3{margin:0 0 8px;color:#ccc;font:inherit;letter-spacing:1px;}
 .kg-tile p{margin:8px 0 0;font-size:11px;}
 `;
 const panel=node(root,"section","","kg-remote");node(panel,"h2",cfg.title);node(panel,"p",cfg.subtitle);
 const controls=node(panel,"div","","kg-controls");const grid=node(panel,"div","","kg-grid");
 const status=node(panel,"p","Loading shaders...");
 const scenes=cfg.scenes;
 const sources=await Promise.all(scenes.map(s=>load(s.shader)));
 const vertex="attribute vec2 aPosition; void main(){gl_Position=vec4(aPosition,0.0,1.0);}";
 let active=[],generation=0,buttons=[];
 function makeScene(scene,index){
  const tile=node(grid,"article","","kg-tile");node(tile,"h3",scene.title);
  const canvas=node(tile,"canvas");canvas.setAttribute("aria-label",scene.description);node(tile,"p",scene.description);
  const gl=canvas.getContext("webgl",{alpha:false,antialias:false});
  if(!gl)throw Error("WebGL unavailable");
  function compile(type,src){const sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS)){const msg=gl.getShaderInfoLog(sh);gl.deleteShader(sh);throw Error(msg);}return sh;}
  const vs=compile(gl.VERTEX_SHADER,vertex),fs=compile(gl.FRAGMENT_SHADER,sources[index]);
  const program=gl.createProgram();gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);
  gl.deleteShader(vs);gl.deleteShader(fs);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  const pos=gl.getAttribLocation(program,"aPosition");gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);
  const res=gl.getUniformLocation(program,"uResolution"),time=gl.getUniformLocation(program,"uTime"),color=gl.getUniformLocation(program,"uColor");
  gl.uniform3fv(color,scene.color);
  return {draw(t){if(gl.isContextLost())return;const d=Math.min(devicePixelRatio||1,1.5);const w=Math.max(1,Math.round(canvas.clientWidth*d)),h=Math.max(1,Math.round(canvas.clientHeight*d));if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}gl.viewport(0,0,w,h);gl.uniform2f(res,w,h);gl.uniform1f(time,t*scene.speed);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);},dispose(){gl.deleteBuffer(buf);gl.deleteProgram(program);gl.getExtension("WEBGL_lose_context")?.loseContext();}};
 }
 function show(ids,label){
  generation++;active.forEach(x=>x.dispose());active=[];grid.replaceChildren();
  grid.style.gridTemplateColumns=ids.length===1?"minmax(0,1fr)":"repeat(auto-fit,minmax(min(100%,220px),1fr))";
  buttons.forEach(b=>b.el.setAttribute("aria-pressed",String(b.label===label)));
  try{for(const id of ids){const i=scenes.findIndex(s=>s.id===id);if(i<0)continue;active.push(makeScene(scenes[i],i));}status.textContent=active.length+" live WebGL studies / source: GitHub";}catch(e){status.textContent="WebGL error: "+e.message;}
  const token=generation,start=performance.now();
  function frame(now){if(token!==generation||!root.isConnected)return;active.forEach(x=>x.draw((now-start)/1000));if(active.length)requestAnimationFrame(frame);}
  requestAnimationFrame(frame);
 }
 function button(label,ids){const el=node(controls,"button",label);el.type="button";el.onclick=()=>show(ids,label);buttons.push({el,label});}
 button("ALL",scenes.map(s=>s.id));scenes.forEach(s=>button(s.title,[s.id]));
 show(cfg.display||scenes.map(s=>s.id),cfg.display?.length===1?scenes.find(s=>s.id===cfg.display[0])?.title:"ALL");
}
