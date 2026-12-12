(() => {
const root=document.querySelector('[data-machine-conversation]:not([data-initialized])');
if(!root)return;
root.dataset.initialized='true';
const canvas=root.querySelector('canvas');
const gl=canvas.getContext('webgl',{alpha:false,antialias:false});
if(!gl){root.style.background='#111';return;}
const vs='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const fs='precision mediump float;uniform vec2 resolution;uniform sampler2D cells;void main(){vec2 uv=gl_FragCoord.xy/resolution;vec3 base=vec3(.012);vec3 outc=base;if(uv.y>.24){vec2 g=vec2(uv.x,(uv.y-.24)/.76)*vec2(36.,6.);vec2 f=fract(g);vec3 c=texture2D(cells,(floor(g)+.5)/vec2(72.,8.)).rgb;float edge=smoothstep(.04,.085,min(min(f.x,1.-f.x),min(f.y,1.-f.y)));outc+=edge*(vec3(.025)+c*(.82+.18*exp(-5.*length(f-.5))));}else if(uv.y>.06 && uv.y<.19){float x=uv.x*72.;float y=(uv.y-.06)/.13;float row=step(.47,y);vec3 c=texture2D(cells,vec2((floor(x)+.5)/72.,(6.5+row)/8.)).rgb;float e=smoothstep(.06,.13,min(fract(x),1.-fract(x)));float band=1.-smoothstep(.12,.22,abs(y-.70));band+=.65*(1.-smoothstep(.055,.11,abs(y-.21)));outc+=e*band*(vec3(.022)+c);}gl_FragColor=vec4(outc,1.);}';
function compile(type,source){const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s;}
const program=gl.createProgram();gl.attachShader(program,compile(gl.VERTEX_SHADER,vs));gl.attachShader(program,compile(gl.FRAGMENT_SHADER,fs));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));gl.useProgram(program);
const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const p=gl.getAttribLocation(program,'p');gl.enableVertexAttribArray(p);gl.vertexAttribPointer(p,2,gl.FLOAT,false,0,0);
const resolution=gl.getUniformLocation(program,'resolution');
const texture=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,texture);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.uniform1i(gl.getUniformLocation(program,'cells'),0);
const palette=[[255,48,20],[255,91,20],[255,149,25],[255,210,45],[180,205,40],[62,195,84],[33,195,165],[40,160,230],[70,100,245],[130,72,230],[205,58,198],[238,50,115]];
const count=576,pixels=new Uint8Array(count*4),levels=new Float32Array(count),holds=new Float32Array(count),targets=new Float32Array(count);
for(let i=0;i<count;i++)pixels[i*4+3]=255;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let visible=true,raf=0,start=null,last=null,index=0,cycle=-1,data=null;
function resize(){const r=canvas.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);const w=Math.max(1,Math.round(r.width*d)),h=Math.max(1,Math.round(r.height*d));if(w!==canvas.width||h!==canvas.height){canvas.width=w;canvas.height=h;}gl.viewport(0,0,w,h);gl.uniform2f(resolution,w,h);}
function draw(){resize();for(let i=0;i<count;i++){let row=Math.floor(i/72),col=i%72;let c=palette[row<6?Math.floor(col/3)%12:Math.floor(col/6)%12];for(let k=0;k<3;k++)pixels[i*4+k]=Math.round(c[k]*levels[i]*.62);}gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,72,8,0,gl.RGBA,gl.UNSIGNED_BYTE,pixels);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);}
function trigger(e,t){const note=Math.max(0,Math.min(127,e.note|0)),pitch=note%12,oct=Math.max(0,Math.min(5,Math.floor(note/12)-3));let i;if(e.source==='ufo'){const col=pitch*6+oct;const row=6+(oct%2);i=row*72+col;}else{const col=pitch*3+oct%3;i=oct*72+col;}targets[i]=Math.max(targets[i],Math.min(1,e.velocity/127));holds[i]=Math.max(holds[i],t+Math.max(.12,e.duration));}
function frame(now){raf=0;if(!root.isConnected||!visible||document.hidden||reduced.matches||!data)return;if(start===null){start=now;last=now;}const dt=Math.min(.1,(now-last)/1000);last=now;const elapsed=(now-start)/1000,c=Math.floor(elapsed/data.duration),t=elapsed%data.duration;if(c!==cycle){cycle=c;index=0;holds.fill(0);targets.fill(0);levels.fill(0);}while(index<data.events.length&&data.events[index].t<=t){const e=data.events[index++];if(t-e.t<.8)trigger(e,t);}for(let i=0;i<count;i++){if(t>holds[i])targets[i]=0;levels[i]+=(targets[i]-levels[i])*(1-Math.exp(-dt*(targets[i]>levels[i]?5:2.8)));}draw();raf=requestAnimationFrame(frame);}
function stop(){if(raf)cancelAnimationFrame(raf);raf=0;start=null;last=null;cycle=-1;}
function resume(){if(!root.isConnected||!data)return;if(reduced.matches){stop();levels.fill(0);for(let i=0;i<count;i++)if((i*17)%31<3)levels[i]=.4;draw();return;}if(visible&&!document.hidden&&!raf)raf=requestAnimationFrame(frame);}
new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)resume();else stop();}).observe(root);
new ResizeObserver(()=>draw()).observe(canvas);
document.addEventListener('visibilitychange',()=>document.hidden?stop():resume());reduced.addEventListener('change',resume);
fetch(root.dataset.events,{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('Event data unavailable');return r.json();}).then(v=>{if(!(v.duration>0)||!Array.isArray(v.events))throw Error('Invalid event data');data=v;data.events.sort((a,b)=>a.t-b.t);resume();}).catch(e=>{console.warn('KLANG divider:',e);draw();});
draw();
})();