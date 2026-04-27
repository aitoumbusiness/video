import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Environment } from "@react-three/drei";
import * as THREE from "three";

const FilmRing = ({ radius, tube, color, speed, tilt }: { radius: number; tube: number; color: string; speed: number; tilt: number }) => {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    if (!ref.current) return;
    ref.current.rotation.x += dt * speed * 0.4;
    ref.current.rotation.y += dt * speed;
  });
  return (
    <mesh ref={ref} rotation={[tilt, 0, 0]}>
      <torusGeometry args={[radius, tube, 24, 120]} />
      <meshStandardMaterial color={color} metalness={0.7} roughness={0.25} />
    </mesh>
  );
};

const Blob = () => {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.18;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
  });
  return (
    <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.8}>
      <mesh ref={ref}>
        <icosahedronGeometry args={[1.05, 32]} />
        <MeshDistortMaterial
          color="#f4a261"
          distort={0.42}
          speed={1.6}
          roughness={0.2}
          metalness={0.6}
        />
      </mesh>
    </Float>
  );
};

export const HeroScene = ({ className = "" }: { className?: string }) => (
  <div className={className}>
    <Canvas
      camera={{ position: [0, 0, 4.4], fov: 50 }}
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.35} />
        <directionalLight position={[3, 4, 5]} intensity={1.4} color="#ffd9a8" />
        <directionalLight position={[-4, -2, -3]} intensity={0.6} color="#2ec4b6" />
        <Blob />
        <FilmRing radius={1.85} tube={0.018} color="#f4a261" speed={0.25} tilt={1.1} />
        <FilmRing radius={2.25} tube={0.012} color="#2ec4b6" speed={-0.18} tilt={-0.7} />
        <FilmRing radius={2.7} tube={0.008} color="#ffffff" speed={0.12} tilt={0.4} />
        <Environment preset="city" />
      </Suspense>
    </Canvas>
  </div>
);
