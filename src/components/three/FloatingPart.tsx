import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";

const Part = () => {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((s) => {
    if (!ref.current) return;
    ref.current.rotation.y = s.clock.elapsedTime * 0.5;
    ref.current.rotation.x = Math.sin(s.clock.elapsedTime * 0.6) * 0.2;
  });
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1.5}>
      <mesh ref={ref} castShadow>
        <boxGeometry args={[1.6, 1.6, 1.6]} />
        <meshStandardMaterial
          color="#e11d48"
          emissive="#ff3d6e"
          emissiveIntensity={0.5}
          metalness={0.7}
          roughness={0.2}
        />
      </mesh>
      {/* studs */}
      {[
        [-0.4, 0.85, -0.4], [0.4, 0.85, -0.4],
        [-0.4, 0.85, 0.4], [0.4, 0.85, 0.4],
      ].map((p, i) => (
        <mesh key={i} position={p as [number, number, number]}>
          <cylinderGeometry args={[0.18, 0.18, 0.18, 24]} />
          <meshStandardMaterial color="#ff3d6e" emissive="#ff3d6e" emissiveIntensity={0.6} metalness={0.6} roughness={0.3} />
        </mesh>
      ))}
    </Float>
  );
};

export const FloatingPart = () => {
  return (
    <Canvas camera={{ position: [3, 2, 3.5], fov: 45 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: true }}>
      <Suspense fallback={null}>
        <ambientLight intensity={0.5} />
        <pointLight position={[4, 4, 4]} intensity={1.4} color="#ff3d6e" />
        <pointLight position={[-3, -2, 2]} intensity={0.6} color="#e11d48" />
        <Part />
        <Environment preset="night" />
      </Suspense>
    </Canvas>
  );
};
