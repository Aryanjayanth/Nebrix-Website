import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment, MeshDistortMaterial, Sparkles } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";
import { useMobile } from "@/hooks/use-mobile";
import { CanvasWrapper } from "./CanvasWrapper";

const BRAND = "#e11d48";
const GLOW = "#ff3d6e";

const SpinBox = ({ position, color, size = 1, speed = 0.4 }: {
  position: [number, number, number]; color: string; size?: number; speed?: number;
}) => {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    if (!ref.current) return;
    ref.current.rotation.x += dt * speed;
    ref.current.rotation.y += dt * speed * 0.7;
  });
  return (
    <Float speed={1.5} rotationIntensity={0.6} floatIntensity={1.2}>
      <mesh ref={ref} position={position} castShadow>
        <boxGeometry args={[size, size, size]} />
        <meshStandardMaterial
          color={color}
          metalness={0.6}
          roughness={0.25}
          emissive={color}
          emissiveIntensity={0.35}
        />
      </mesh>
    </Float>
  );
};

interface BlobProps {
  geometryDetail?: number;
}

const Blob = ({ geometryDetail = 16 }: BlobProps) => {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((s) => {
    if (!ref.current) return;
    ref.current.rotation.y = s.clock.elapsedTime * 0.15;
  });
  return (
    <mesh ref={ref} position={[0, 0, -2]}>
      <icosahedronGeometry args={[1.6, geometryDetail]} />
      <MeshDistortMaterial
        color={BRAND}
        emissive={GLOW}
        emissiveIntensity={0.4}
        distort={0.45}
        speed={1.6}
        metalness={0.7}
        roughness={0.15}
      />
    </mesh>
  );
};

export const HeroScene = () => {
  const { isMobile } = useMobile();
  
  // Mobile-optimized settings
  const geometryDetail = isMobile ? 8 : 16;
  const particleCount = isMobile ? 20 : 60;
  const sparkleSize = isMobile ? 1 : 2;
  const dprRange: [number, number] = isMobile ? [1, 1] : [1, 1.5];
  const useAntialias = !isMobile;
  
  return (
    <CanvasWrapper>
      <Canvas
        camera={{ position: [0, 0, 6], fov: 50 }}
        dpr={dprRange}
        gl={{ antialias: useAntialias, alpha: true }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.4} />
          <pointLight position={[5, 5, 5]} intensity={1.2} color={GLOW} />
          <pointLight position={[-5, -3, 2]} intensity={0.8} color={BRAND} />
          <directionalLight position={[0, 6, 4]} intensity={0.5} />

          <Blob geometryDetail={geometryDetail} />
          {!isMobile && <SpinBox position={[-2.6, 1.4, 1]} color={BRAND} size={0.8} />}
          {!isMobile && <SpinBox position={[2.8, -1.2, 0.5]} color={GLOW} size={0.6} speed={0.6} />}
          {!isMobile && <SpinBox position={[2.2, 1.8, -1]} color="#ffffff" size={0.4} speed={0.8} />}
          <SpinBox position={[-2.4, -1.6, -0.8]} color={BRAND} size={0.5} speed={0.5} />
          <SpinBox position={[0, 2.5, -1.5]} color={GLOW} size={0.45} speed={0.7} />

          <Sparkles count={particleCount} scale={8} size={sparkleSize} speed={0.4} color={GLOW} />
          <Environment preset="night" />
        </Suspense>
      </Canvas>
    </CanvasWrapper>
  );
};
