precision mediump float;
uniform vec2 uResolution;
uniform float uTime;
uniform vec3 uColor;
void main(){
 vec2 p=(2.0*gl_FragCoord.xy-uResolution)/min(uResolution.x,uResolution.y);
 vec2 a=vec2(-0.52,0.15*sin(uTime)),b=vec2(0.52,0.15*cos(uTime));
 float w=sin(26.0*length(p-a)-uTime*2.0)+sin(26.0*length(p-b)-uTime*2.0);
 float lines=1.0-smoothstep(0.04,0.2,abs(w));
 float glow=pow(abs(w)*0.5,3.0)*0.24;
 gl_FragColor=vec4(vec3(0.018,0.025,0.035)+uColor*(lines*0.62+glow),1.0);
}