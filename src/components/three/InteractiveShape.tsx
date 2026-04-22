import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment, MeshDistortMaterial } from "@react-three/drei";
import { Suspense, useRef, useState } from "react";
import * as THREE from "three";
import { useMobile } from "@/hooks/use-mobile";
import { CanvasWrapper } from "./CanvasWrapper";

export type Shape = "box" | "sphere" | "torus" | "cone" | "octa" | "cylinder" | "knot";

const Mesh = ({ shape, hovered }: { shape: Shape; hovered: boolean }) => {
  const { isMobile } = useMobile();
  const ref = useRef<THREE.Mesh>(null);
  const geometryDetail = isMobile ? 16 : 32;
  
  useFrame((_, dt) => {
    if (!ref.current) return;
    const speed = hovered ? 2.2 : 0.6;
    ref.current.rotation.x += dt * speed * 0.7;
    ref.current.rotation.y += dt * speed;
    const target = hovered ? 1.15 : 1;
    ref.current.scale.lerp(new THREE.Vector3(target, target, target), 0.1);
  });
  return (
    <Float speed={hovered ? 3 : 1.5} rotationIntensity={0.4} floatIntensity={0.8}>
      <mesh ref={ref}>
        {shape === "box" && <boxGeometry args={[1.2, 1.2, 1.2]} />}
        {shape === "sphere" && <sphereGeometry args={[0.85, geometryDetail, geometryDetail]} />}
        {shape === "torus" && <torusGeometry args={[0.7, 0.26, geometryDetail/2, geometryDetail]} />}
        {shape === "cone" && <coneGeometry args={[0.8, 1.4, geometryDetail]} />}
        {shape === "octa" && <octahedronGeometry args={[0.95, 0]} />}
        {shape === "cylinder" && <cylinderGeometry args={[0.6, 0.6, 1.3, geometryDetail]} />}
        {shape === "knot" && <torusKnotGeometry args={[0.6, 0.2, geometryDetail*3, geometryDetail/2]} />}
        {!isMobile ? (
          <MeshDistortMaterial
            color="#e11d48"
            emissive="#ff3d6e"
            emissiveIntensity={hovered ? 0.9 : 0.45}
            metalness={0.75}
            roughness={0.2}
            distort={hovered ? 0.35 : 0.12}
            speed={hovered ? 3 : 1.2}
          />
        ) : (
          <meshStandardMaterial
            color="#e11d48"
            emissive="#ff3d6e"
            emissiveIntensity={hovered ? 0.6 : 0.3}
            metalness={0.75}
            roughness={0.2}
          />
        )}
      </mesh>
    </Float>
  );
};

export const InteractiveShape = ({ shape }: { shape: Shape }) => {
  const { isMobile, isTouch } = useMobile();
  const [hovered, setHovered] = useState(false);
  const dprRange: [number, number] = isMobile ? [1, 1] : [1, 1.5];
  const useAntialias = !isMobile;
  
  const handlePointerEnter = () => setHovered(true);
  const handlePointerLeave = () => setHovered(false);
  const handleTouchStart = () => setHovered(true);
  const handleTouchEnd = () => setHovered(false);
  
  return (
    <div
      className="w-full h-full"
      onPointerEnter={!isTouch ? handlePointerEnter : undefined}
      onPointerLeave={!isTouch ? handlePointerLeave : undefined}
      onTouchStart={isTouch ? handleTouchStart : undefined}
      onTouchEnd={isTouch ? handleTouchEnd : undefined}
    >
      <Canvas 
        camera={{ position: [0, 0, 3], fov: 45 }} 
        dpr={dprRange} 
        gl={{ alpha: true, antialias: useAntialias }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <pointLight position={[3, 3, 3]} intensity={1.5} color="#ff3d6e" />
          <pointLight position={[-3, -2, 2]} intensity={0.7} color="#e11d48" />
          <Mesh shape={shape} hovered={hovered} />
          <Environment preset="night" />
        </Suspense>
      </Canvas>
    </div>
  );
};
