import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useRef } from "react";
import * as THREE from "three";

type Shape = "box" | "sphere" | "torus" | "cone" | "octa" | "cylinder";

const Mesh = ({ shape }: { shape: Shape }) => {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    if (!ref.current) return;
    ref.current.rotation.x += dt * 0.6;
    ref.current.rotation.y += dt * 0.8;
  });
  return (
    <mesh ref={ref}>
      {shape === "box" && <boxGeometry args={[1.1, 1.1, 1.1]} />}
      {shape === "sphere" && <sphereGeometry args={[0.75, 32, 32]} />}
      {shape === "torus" && <torusGeometry args={[0.6, 0.22, 16, 48]} />}
      {shape === "cone" && <coneGeometry args={[0.7, 1.2, 32]} />}
      {shape === "octa" && <octahedronGeometry args={[0.85, 0]} />}
      {shape === "cylinder" && <cylinderGeometry args={[0.55, 0.55, 1.1, 32]} />}
      <meshStandardMaterial
        color="#e11d48"
        emissive="#ff3d6e"
        emissiveIntensity={0.5}
        metalness={0.6}
        roughness={0.25}
      />
    </mesh>
  );
};

export const MiniIcon = ({ shape }: { shape: Shape }) => {
  return (
    <Canvas camera={{ position: [0, 0, 2.6], fov: 45 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: true }}>
      <Suspense fallback={null}>
        <ambientLight intensity={0.6} />
        <pointLight position={[2, 2, 2]} intensity={1.2} color="#ff3d6e" />
        <pointLight position={[-2, -1, 1]} intensity={0.5} color="#e11d48" />
        <Mesh shape={shape} />
      </Suspense>
    </Canvas>
  );
};
