precision mediump float;
uniform vec2 uResolution;
uniform float uTime;
uniform vec3 uColor;
void main(){
 vec2 p=(2.0*gl_FragCoord.xy-uResolution)/min(uResolution.x,uResolution.y);
 vec2 g=p*12.0;
 vec2 cell=floor(g);
 vec2 local=fract(g)-0.5;
 float v=0.5+0.5*sin(length(cell)*0.85-uTime*2.0+sin(cell.x*0.6+cell.y*0.3));
 float r=0.06+0.32*v;
 float dotLight=1.0-smoothstep(r,r+0.045,length(local));
 float ring=1.0-smoothstep(0.015,0.045,abs(length(local)-r));
 gl_FragColor=vec4(vec3(0.018,0.025,0.035)+uColor*(dotLight*v*0.65+ring*0.2),1.0);
}