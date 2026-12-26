// Analytic studio reflections keep the metal independent of remote environment maps.
export const vertexShader = `
varying vec3 n,v;
varying vec2 st;
void main(){
vec4 p=modelViewMatrix*vec4(position,1.);
n=normalMatrix*normal; v=-p.xyz; st=uv;
gl_Position=projectionMatrix*p;
}`;
export const fragmentShader = `
varying vec3 n,v;
varying vec2 st;
uniform float lightX;
float band(float d,float w,float blur){return 1.-smoothstep(w,w+blur,abs(d));}
void main(){
vec3 N=normalize(n), V=normalize(v);
vec3 R=reflect(-V,N);
float x=R.x,y=R.y,z=R.z;
float a=y+.34*x-.16*z+lightX;
float b=x-.24*y+.3*z;
float f=pow(1.-abs(dot(N,V)),3.);
float lum=.047+.21*pow(.5+.5*y,2.)+.48*band(a-.55,.05,.34)+.39*band(a-.4,.14,.018)
+.64*band(b+.76,.018,.11)+.38*band(b+.76,.02,.018)
+.74*band(a+.5,.012,.18)*(.55-.45*z)
+.38*band(a+.46,.015,.012)+.78*band(b-.84,.035,.05)
+.48*band(z+.94,.02,.09)+.55*f;
float line=st.y*98.;
float grain=fract(sin(dot(gl_FragCoord.xy,vec2(41.23,79.54)))*43758.545);
lum*=.96+.065*cos(6.283*line)*(1.-smoothstep(.14,.6,fwidth(line)));
vec3 col=vec3(.95,.97,1.)*lum;
float edge=band(a+.81,.014,.078)*smoothstep(-.3,.75,x)+band(b-.48,.009,.014)*smoothstep(.05,.65,-y);
col=mix(col,vec3(.81,1.,.025),edge*.96);
gl_FragColor=vec4(col+(grain-.5)*.049,1.);
}`;
