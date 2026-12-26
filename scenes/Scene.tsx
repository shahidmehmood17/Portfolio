import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { RoundedBox, useTexture } from "@react-three/drei";
import { useRef, useEffect, useMemo } from "react";
import * as THREE from "three";
import Identity from "./Identity";

type Props = {
  ratio: number;
  book: boolean;
  paused: boolean;
  reveal: boolean;
  cover?: string;
  show: (v: boolean) => void;
};
function Cover({ url, width }: { url: string; width: number }) {
  const map = useTexture(url);
  return (
    <mesh position={[0, 0, 0.302]}>
      <planeGeometry args={[width, 4.65]} />
      <meshBasicMaterial map={map} toneMapped={false} />
    </mesh>
  );
}
function Volume({ cover, ratio }: { cover?: string; ratio: number }) {
  const width = ratio * 4.65;
  const paper = useMemo(() => {
    const d = new Uint8Array(256 * 4);
    for (let i = 0; i < 256; i++) {
      const c = 192 + Math.sin(i * 97) * 32;
      d.set([c, c - 10, c - 28, 255], i * 4);
    }
    const m = new THREE.DataTexture(d, 256, 1);
    m.needsUpdate = true;
    return m;
  }, []);
  useEffect(() => () => paper.dispose(), [paper]);
  return (
    <>
      <ambientLight intensity={1.2} />
      <directionalLight position={[4, 5, 6]} intensity={2.5} />
      <pointLight position={[-4, 1, 1]} color="#ff1420" intensity={35} />
      <mesh>
        <boxGeometry args={[width - 0.1, 4.53, 0.49]} />
        <meshStandardMaterial map={paper} />
      </mesh>
      {[-0.27, 0.27].map((z) => (
        <RoundedBox
          key={z}
          args={[width, 4.65, 0.06]}
          radius={0.025}
          position={[0, 0, z]}
        >
          <meshStandardMaterial color="#282326" />
        </RoundedBox>
      ))}
      <RoundedBox
        args={[0.16, 4.65, 0.6]}
        radius={0.065}
        position={[-width / 2 + 0.04, 0, 0]}
      >
        <meshStandardMaterial color="#221c1f" />
      </RoundedBox>
      {cover ? (
        <Cover width={width} url={cover} />
      ) : (
        <mesh position={[-1.31, 0, 0.301]}>
          <planeGeometry args={[0.024, 4.6]} />
          <meshStandardMaterial color="#100e0e" />
        </mesh>
      )}
    </>
  );
}
function Object3D({ ratio, cover, show }: Props) {
  const ref = useRef<THREE.Group>(null),
    motion = useRef({ x: 0, y: 0 });
  const frames = useRef(0);
  const { invalidate, gl } = useThree();
  useEffect(() => {
    const canvas = gl.domElement;
    const lost = () => show(false);
    const restored = () => {
      frames.current = 0;
      invalidate();
    };
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", restored);
    return () => {
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", restored);
    };
  }, [gl, show, invalidate]);

  useFrame(({ camera }, delta) => {
    const m = motion.current,
      g = ref.current!;
    if (++frames.current === 2) show(true);
    const lerp = (a: number, b: number) =>
      frames.current === 1
        ? b
        : THREE.MathUtils.damp(a, b, 8, Math.min(delta, 0.05));
    const rx = -0.09 + m.y * 0.39,
      ry = -0.38 + m.x * 0.58;
    g.rotation.set(lerp(g.rotation.x, rx), lerp(g.rotation.y, ry), -0.08);
    camera.position.z = 8.65 * Math.max(1, ratio);
    if (
      Math.abs(g.rotation.y - ry) + Math.abs(g.rotation.x - rx) > 0.001 ||
      frames.current < 3
    )
      invalidate();
  });
  return (
    <group
      ref={ref}
      onPointerMove={(event) => {
        if (event.pointerType === "touch") return;
        event.stopPropagation();
        motion.current.x = event.pointer.x;
        motion.current.y = -event.pointer.y * 0.5;
        invalidate();
      }}
      onPointerOut={() => {
        motion.current.x = 0;
        motion.current.y = 0;
        invalidate();
      }}
    >
      <Volume ratio={ratio} cover={cover} />
    </group>
  );
}
export default function Scene(props: Props) {
  return (
    <Canvas
      frameloop="demand"
      camera={{ fov: 37, position: [0, 0, 14.1] }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
    >
      {props.book ? <Object3D {...props} /> : <Identity {...props} />}
    </Canvas>
  );
}
