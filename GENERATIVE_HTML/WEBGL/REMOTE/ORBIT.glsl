precision mediump float;
uniform vec2 uResolution;
uniform float uTime;
uniform vec3 uColor;
void main(){
 vec2 p=(2.0*gl_FragCoord.xy-uResolution)/min(uResolution.x,uResolution.y);
 float ink=0.0;
 for(int i=0;i<9;i++){
  float k=float(i);
  float a=uTime*0.2+k*0.349;
  vec2 q=mat2(cos(a),-sin(a),sin(a),cos(a))*p;
  float d=abs(length(q*vec2(0.66,1.65))-0.55-k*0.025);
  ink+=0.007/(d+0.008);
 }
 float grid=0.025*step(0.975, max(abs(sin(p.x*22.0)),abs(sin(p.y*22.0))));
 gl_FragColor=vec4(vec3(0.018,0.025,0.035)+uColor*min(ink*0.55,0.95)+grid,1.0);
}