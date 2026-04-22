import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment, OrbitControls, ContactShadows } from "@react-three/drei";
import { Suspense, useRef, useState } from "react";
import * as THREE from "three";
import { useMobile } from "@/hooks/use-mobile";
import { CanvasWrapper } from "./CanvasWrapper";

const Brick = () => {
  const { isMobile, isTouch } = useMobile();
  const ref = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);

  useFrame((_, dt) => {
    if (!ref.current) return;
    const targetScale = clicked ? 1.25 : hovered ? 1.08 : 1;
    ref.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.12);
  });

  const color = clicked ? "#ffffff" : "#e11d48";
  const emissive = clicked ? "#ff3d6e" : hovered ? "#ff3d6e" : "#e11d48";

  const handlePointerEnter = (e: any) => { 
    e.stopPropagation(); 
    setHovered(true); 
    if (!isTouch) document.body.style.cursor = "pointer"; 
  };
  
  const handlePointerLeave = () => { 
    setHovered(false); 
    if (!isTouch) document.body.style.cursor = "auto"; 
  };
  
  const handleClick = (e: any) => { 
    e.stopPropagation(); 
    setClicked((v) => !v); 
  };

  const handleTouchStart = (e: any) => {
    e.stopPropagation();
    setHovered(true);
  };

  const handleTouchEnd = (e: any) => {
    e.stopPropagation();
    setHovered(false);
    setClicked((v) => !v);
  };

  return (
    <Float speed={1.5} rotationIntensity={0.4} floatIntensity={1}>
      <group
        ref={ref}
        onPointerEnter={isTouch ? undefined : handlePointerEnter}
        onPointerLeave={isTouch ? undefined : handlePointerLeave}
        onClick={isTouch ? undefined : handleClick}
      >
        <mesh castShadow>
          <boxGeometry args={[2, 1, 2]} />
          <meshStandardMaterial
            color={color}
            emissive={emissive}
            emissiveIntensity={hovered ? 0.7 : 0.35}
            metalness={0.7}
            roughness={0.22}
          />
        </mesh>
        {[
          [-0.55, 0.6, -0.55], [0.55, 0.6, -0.55],
          [-0.55, 0.6, 0.55], [0.55, 0.6, 0.55],
        ].map((p, i) => (
          <mesh key={i} position={p as [number, number, number]} castShadow>
            <cylinderGeometry args={[0.22, 0.22, 0.22, isMobile ? 16 : 28]} />
            <meshStandardMaterial
              color={color}
              emissive={emissive}
              emissiveIntensity={hovered ? 0.8 : 0.4}
              metalness={0.7}
              roughness={0.25}
            />
          </mesh>
        ))}
      </group>
    </Float>
  );
};

export const InteractivePart = () => {
  const { isMobile, isTouch } = useMobile();
  const dprRange: [number, number] = isMobile ? [1, 1] : [1, 1.5];
  const useAntialias = !isMobile;
  const useShadows = !isMobile;
  const useContactShadows = !isMobile;
  
  return (
    <CanvasWrapper>
      <div 
        className="w-full h-full"
        onTouchStart={isTouch ? (e) => {
          // Simple touch handling for mobile
          const brick = e.currentTarget.querySelector('canvas');
          if (brick) {
            (brick as any).click();
          }
        } : undefined}
      >
        <Canvas 
          shadows={useShadows} 
          camera={{ position: [3.5, 2.5, 3.5], fov: 45 }} 
          dpr={dprRange} 
          gl={{ alpha: true, antialias: useAntialias }}
        >
          <Suspense fallback={null}>
            <ambientLight intensity={0.5} />
            <pointLight position={[4, 5, 4]} intensity={1.5} color="#ff3d6e" />
            <pointLight position={[-3, -2, 2]} intensity={0.7} color="#e11d48" />
            <directionalLight position={[2, 6, 3]} intensity={0.6} castShadow />
            <Brick />
            {useContactShadows && (
              <ContactShadows position={[0, -1.2, 0]} opacity={0.5} scale={8} blur={2.4} far={3} />
            )}
            <Environment preset="night" />
            <OrbitControls
              enablePan={false}
              enableZoom={false}
              autoRotate
              autoRotateSpeed={1.2}
              minPolarAngle={Math.PI / 3}
              maxPolarAngle={Math.PI / 1.8}
            />
          </Suspense>
        </Canvas>
      </div>
    </CanvasWrapper>
  );
};
