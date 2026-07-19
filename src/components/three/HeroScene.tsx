"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import type { Group, Mesh } from "three";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

function FloatingOrb() {
  const mesh = useRef<Mesh>(null);

  useFrame((state) => {
    if (!mesh.current) return;
    const t = state.clock.getElapsedTime();
    mesh.current.rotation.x = t * 0.12;
    mesh.current.rotation.y = t * 0.18;
  });

  return (
    <Float speed={1.2} rotationIntensity={0.35} floatIntensity={0.65}>
      <Sphere ref={mesh} args={[1.15, 64, 64]} scale={1.1}>
        <MeshDistortMaterial
          color="#5eead4"
          attach="material"
          distort={0.28}
          speed={1.6}
          roughness={0.15}
          metalness={0.75}
        />
      </Sphere>
    </Float>
  );
}

function Particles({ count = 100 }: { count?: number }) {
  const group = useRef<Group>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 9;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 9;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 9;
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y = state.clock.getElapsedTime() * 0.04;
  });

  return (
    <group ref={group}>
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.025}
          color="#67e8f9"
          transparent
          opacity={0.65}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

function SceneContent() {
  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 4, 2]} intensity={1.1} color="#99f6e4" />
      <pointLight position={[-3, -2, -2]} intensity={0.7} color="#67e8f9" />
      <FloatingOrb />
      <Particles />
    </>
  );
}

export default function HeroScene() {
  const reducedMotion = usePrefersReducedMotion();

  if (reducedMotion) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <div className="h-48 w-48 rounded-full bg-gradient-to-br from-accent/35 to-accent-secondary/25 blur-2xl sm:h-64 sm:w-64" />
      </div>
    );
  }

  return (
    <div className="h-full w-full" aria-hidden>
      <Canvas
        camera={{ position: [0, 0, 4.5], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <SceneContent />
        </Suspense>
      </Canvas>
    </div>
  );
}
