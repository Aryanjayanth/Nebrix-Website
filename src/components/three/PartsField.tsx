import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";
import { useMobile } from "@/hooks/use-mobile";
import { CanvasWrapper } from "./CanvasWrapper";

const COLORS = ["#e11d48", "#ff3d6e", "#ffffff", "#e11d48"];

const Cluster = () => {
  const { isMobile } = useMobile();
  const group = useRef<THREE.Group>(null);
  const items = useMemo(() => {
    const itemCount = isMobile ? 8 : 14;
    return Array.from({ length: itemCount }).map((_, i) => ({
      pos: [
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 5,
        (Math.random() - 0.5) * 4,
      ] as [number, number, number],
      size: 0.3 + Math.random() * 0.6,
      color: COLORS[i % COLORS.length],
      speed: 0.4 + Math.random() * 0.6,
    }));
  }, [isMobile]);
  useFrame((s) => {
    if (!group.current) return;
    group.current.rotation.y = s.clock.elapsedTime * 0.05;
  });
  return (
    <group ref={group}>
      {items.map((it, i) => (
        <Float key={i} speed={it.speed} rotationIntensity={0.8} floatIntensity={1.5}>
          <mesh position={it.pos}>
            <boxGeometry args={[it.size, it.size, it.size]} />
            <meshStandardMaterial
              color={it.color}
              emissive={it.color}
              emissiveIntensity={0.3}
              metalness={0.6}
              roughness={0.3}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
};

export const PartsField = () => {
  const { isMobile } = useMobile();
  const dprRange: [number, number] = isMobile ? [1, 1] : [1, 1.5];
  const useAntialias = !isMobile;
  
  return (
    <CanvasWrapper>
      <Canvas 
        camera={{ position: [0, 0, 7], fov: 55 }} 
        dpr={dprRange} 
        gl={{ alpha: true, antialias: useAntialias }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.4} />
          <pointLight position={[5, 5, 5]} intensity={1} color="#ff3d6e" />
          <pointLight position={[-5, -3, 2]} intensity={0.6} color="#e11d48" />
          <Cluster />
          <Environment preset="night" />
        </Suspense>
      </Canvas>
    </CanvasWrapper>
  );
};
