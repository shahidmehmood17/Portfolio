import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import { ShaderMaterial, Vector3, Vector2, MathUtils } from "three";

const vertexShader = `
varying vec2 coord;
varying vec2 screenUV;
uniform vec2 tilt;
uniform float time;
void main(){
 coord=uv;

 // Keep the neck anchored and revolve the facial relief around the skull.
 vec2 p=uv-vec2(.5,.56);
 float weight=smoothstep(.135,.42,uv.y);
 float yaw=tilt.x*.235*weight;
 float pitch=tilt.y*.145*weight;
 float roll=-.023*tilt.x*weight;
 vec2 q=p/vec2(.335,.48);
 float cranium=.203*pow(max(0.,1.-dot(q,q)),1.18);
 vec2 bridge=(p-vec2(0.,-.049))/vec2(.075,.152);
 float nose=.038*exp(-dot(bridge,bridge));
 vec2 socket=(abs(p)-vec2(.094,.05))/vec2(.069,.05);
 float depth=cranium+nose-.013*exp(-dot(socket,socket))+.026;
 vec3 v=vec3(p,depth);
 v.xz=mat2(cos(yaw),-sin(yaw),sin(yaw),cos(yaw))*v.xz;
 v.yz=mat2(cos(pitch),-sin(pitch),sin(pitch),cos(pitch))*v.yz;
 v.xy=mat2(cos(roll),sin(roll),-sin(roll),cos(roll))*v.xy;
 v.y+=.008*sin(time*1.55);
 screenUV=(v.xy+vec2(0.,.06))*.873+vec2(.5,.514);
 gl_Position=vec4(screenUV*2.-1.,-v.z,1.);
}`;
const fragmentShader = `
varying vec2 coord;
varying vec2 screenUV;
uniform sampler2D atlas;
uniform vec3 path[16];
uniform float time;
uniform float openFace;

uniform vec2 tilt;
void main(){
 vec2 p=coord;
 float d=2.;
 for(int i=0;i<15;i++){
  vec3 a=path[i],b=path[i+1];
  vec2 v=b.xy-a.xy;
  float t=clamp(dot(screenUV-a.xy,v)/max(dot(v,v),.000001),0.,1.);
  vec3 c=mix(a,b,t);
  float brush=length((screenUV-c.xy)*vec2(.8,1.))-c.z;
  float h=max(.0,.024-abs(d-brush));
  d=min(d,brush)-h*h/.096;
 }

 d=min(d,length(p-.5)-openFace);
 d+=.002*sin(p.x*87.+time*2.)*sin(p.y*72.-time*2.);

 // Sample the two portraits at registered eye centers. Each occupies half of the atlas.
 vec2 eye=(vec2(abs(p.x-.5),p.y)-vec2(.093,.609))/vec2(.053,.026);
 float iris=1.-smoothstep(.45,1.,length(eye));
 vec2 gaze=tilt*vec2(.0065,.0038)*iris;
 vec2 sampleUV=p-gaze;
 vec4 robot=texture2D(atlas,vec2(.5+.5*(sampleUV.x-.035),sampleUV.y));
 vec4 person=texture2D(atlas,vec2(.5*(sampleUV.x+.046),sampleUV.y-.004));
 float mask=smoothstep(-.032,.032,d);
 float rim=1.-smoothstep(.30,.54,openFace);
 mask=mix(mask,1.,rim*(1.-person.a));
 vec4 color=mix(person,robot,mask);
 float glint=exp(-abs(p.x-.53+tilt.x*.23+(p.y-.5)*.28)*26.);
 color.rgb+=vec3(.76,.88,1.)*glint*mix(.03,.125,mask);
 color.rgb*=1.+.18*tilt.x*(p.x-.5)+.13*tilt.y*(p.y-.5);
 color.rgb+=vec3(.18,.48,1.)*(.52*exp(-abs(d)*260.)+.13*exp(-abs(d)*47.));
 gl_FragColor=color;
}`;

export default function Identity({
  paused,
  reveal,
  show,
}: {
  paused: boolean;
  reveal: boolean;
  show: (v: boolean) => void;
}) {
  const atlas = useTexture("/images/duality.webp");
  const shader = useRef<ShaderMaterial>(null);
  const { gl, invalidate, setDpr } = useThree();
  const input = useRef({
    x: 0.5,
    y: 0.5,
    frames: 0,
    slow: 0,

    velocity: new Vector2(),
    age: 5,
    held: false,
  });
  const uniforms = useMemo(
    () => ({
      atlas: { value: atlas },
      path: {
        value: Array.from({ length: 16 }, () => new Vector3(0.5, 0.5, -0.1)),
      },
      time: { value: 0 },
      tilt: { value: new Vector2() },
      openFace: { value: -0.1 },
    }),
    [atlas],
  );
  useEffect(() => {
    const el = gl.domElement.closest(".stage") as HTMLElement,
      m = input.current;
    const move = (e: PointerEvent) => {
      if (paused) return;
      const r = el.getBoundingClientRect();
      m.x = (e.clientX - r.left) / r.width;
      m.y = 1 - (e.clientY - r.top) / r.height;
      if (m.x >= 0 && m.x <= 1 && m.y >= 0 && m.y <= 1) {
        m.age = 0;

        if (e.type === "pointerdown") m.held = true;
      }
    };
    const reset = () => {
      m.x = 0.5;
      m.y = 0.5;
      m.held = false;
    };
    const release = (e: PointerEvent) => {
      m.held = false;
      if (e.pointerType !== "mouse") reset();
    };
    const lost = () => show(false);
    window.addEventListener("pointermove", move);
    el.addEventListener("pointerdown", move);
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", reset);
    document.documentElement.addEventListener("pointerleave", reset);
    window.addEventListener("blur", reset);
    gl.domElement.addEventListener("webglcontextlost", lost);
    invalidate();
    return () => {
      window.removeEventListener("pointermove", move);
      el.removeEventListener("pointerdown", move);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", reset);
      document.documentElement.removeEventListener("pointerleave", reset);
      window.removeEventListener("blur", reset);
      gl.domElement.removeEventListener("webglcontextlost", lost);
    };
  }, [gl, invalidate, show, paused]);
  useFrame((_, delta) => {
    const u = shader.current!.uniforms,
      m = input.current;
    if (++m.frames === 2) show(true);
    if (paused && m.frames > 2) return;
    if (delta > 0.034 && delta < 0.16 && ++m.slow === 18) setDpr(0.9);
    const dt = Math.min(delta, 0.09);
    u.time.value += dt;
    const trail: Vector3[] = u.path.value,
      tilt: Vector2 = u.tilt.value;
    // Critically damped angular motion. The gaze eases out near the screen edges.
    for (const axis of ["x", "y"] as const) {
      const target = Math.tanh((m[axis] - 0.5) * (axis === "x" ? 2.45 : 2.1));
      const w = axis === "x" ? 12 : 10,
        offset = tilt[axis] - target,
        k = m.velocity[axis] + w * offset,
        falloff = Math.exp(-w * dt);
      tilt[axis] = target + (offset + k * dt) * falloff;
      m.velocity[axis] = (m.velocity[axis] - w * k * dt) * falloff;
    }
    if (!m.held) m.age += dt;
    const head = trail[0];
    // Keep the path in screen space so rotation cannot pull the brush away from the cursor.
    if (m.age < 0.13 && m.x >= 0 && m.x <= 1 && m.y >= 0 && m.y <= 1) {
      if (head.z < 0) {
        for (const v of trail) v.set(m.x, m.y, -0.1);
        head.z = 0;
      }
      head.x = MathUtils.damp(head.x, m.x, 29, dt);
      head.y = MathUtils.damp(head.y, m.y, 29, dt);
    }
    const size = 0.17 - 0.25 * MathUtils.smootherstep(m.age, 0.22, 1.65);
    head.z = MathUtils.damp(head.z, size, 18, dt);
    for (let i = trail.length - 1; i > 0; i--) {
      const point = trail[i];
      point.lerp(trail[i - 1], 1 - Math.exp(-dt * 21));
      point.z = Math.max(-0.1, point.z - dt * 0.17);
    }

    u.openFace.value = MathUtils.damp(
      u.openFace.value,
      reveal ? 0.85 : -0.1,
      reveal ? 5 : 2.4,
      dt,
    );
    if (!paused || m.frames < 3) invalidate();
  });
  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[1, 1, 112, 112]} />
      <shaderMaterial
        transparent
        ref={shader}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
      />
    </mesh>
  );
}
