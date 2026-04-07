'use client';

import { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Stars, Float } from '@react-three/drei';
import * as THREE from 'three';
import { useReducedMotion } from '@/lib/hooks/useReducedMotion';
import { useScroll } from '@/lib/hooks/useScroll';

// DNA Helix Strands
function DNAHelix() {
  const groupRef = useRef<THREE.Group>(null);
  const prefersReducedMotion = useReducedMotion();

  const points = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const radius = 2.5;
    const height = 8;
    const segments = 100;

    for (let i = 0; i < segments; i++) {
      const t = (i / segments) * Math.PI * 4;
      const y = (i / segments) * height - height / 2;
      pts.push(
        new THREE.Vector3(
          Math.cos(t) * radius,
          y,
          Math.sin(t) * radius
        )
      );
    }
    return pts;
  }, []);

  useFrame((state) => {
    if (!groupRef.current || prefersReducedMotion) return;
    const time = state.clock.getElapsedTime();
    groupRef.current.rotation.y = time * 0.2;
  });

  return (
    <group ref={groupRef}>
      {points.map((point, i) => (
        <mesh key={i} position={point}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial
            color="#10b981"
            emissive="#10b981"
            emissiveIntensity={0.5}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
      ))}
    </group>
  );
}

// Orbiting Particles
function OrbitingRings() {
  const rings = useRef<THREE.Group>(null);
  const prefersReducedMotion = useReducedMotion();

  const particleCount = 3;
  const particlesPerRing = 50;

  useFrame((state) => {
    if (!rings.current || prefersReducedMotion) return;
    const time = state.clock.getElapsedTime();
    rings.current.rotation.y = time * 0.1;
    rings.current.rotation.x = Math.sin(time * 0.2) * 0.3;
  });

  return (
    <group ref={rings}>
      {Array.from({ length: particleCount }).map((_, ringIndex) => {
        const radius = 3 + ringIndex * 0.8;
        return (
          <group key={ringIndex} rotation={[0, 0, (ringIndex * Math.PI) / 3]}>
            {Array.from({ length: particlesPerRing }).map((_, i) => {
              const angle = (i / particlesPerRing) * Math.PI * 2;
              return (
                <mesh
                  key={i}
                  position={[
                    Math.cos(angle) * radius,
                    Math.sin(angle) * radius * 0.2,
                    Math.sin(angle) * radius,
                  ]}
                >
                  <sphereGeometry args={[0.05, 8, 8]} />
                  <meshStandardMaterial
                    color={ringIndex % 2 === 0 ? '#10b981' : '#3b82f6'}
                    emissive={ringIndex % 2 === 0 ? '#10b981' : '#3b82f6'}
                    emissiveIntensity={0.6}
                  />
                </mesh>
              );
            })}
          </group>
        );
      })}
    </group>
  );
}

// Central animated sphere
function CentralSphere() {
  const meshRef = useRef<THREE.Mesh>(null);
  const prefersReducedMotion = useReducedMotion();

  useFrame((state) => {
    if (!meshRef.current || prefersReducedMotion) return;
    const time = state.clock.getElapsedTime();
    meshRef.current.rotation.y = time * 0.3;
    meshRef.current.rotation.z = Math.sin(time * 0.2) * 0.1;
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <Sphere ref={meshRef} args={[1.8, 64, 64]}>
        <MeshDistortMaterial
          color="#10b981"
          emissive="#10b981"
          emissiveIntensity={0.4}
          distort={0.4}
          speed={2}
          roughness={0.2}
          metalness={0.8}
        />
      </Sphere>
    </Float>
  );
}

// Scroll-responsive camera
function ScrollCamera() {
  const { scrollY } = useScroll();
  const { camera } = useThree();
  const prefersReducedMotion = useReducedMotion();

  useFrame(() => {
    if (prefersReducedMotion) return;
    const scrollFactor = Math.min(scrollY / 500, 1);
    camera.position.z = 10 - scrollFactor * 3;
    camera.position.y = scrollFactor * 2;
  });

  return null;
}

export default function AdvancedHeroGlobe() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="w-full h-full min-h-[600px] md:min-h-[800px]">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#10b981" />
        <pointLight position={[-10, -10, -10]} intensity={0.8} color="#3b82f6" />
        <spotLight
          position={[0, 10, 0]}
          angle={0.3}
          penumbra={1}
          intensity={1}
          color="#10b981"
        />

        <Stars
          radius={100}
          depth={50}
          count={5000}
          factor={4}
          saturation={0}
          fade
          speed={1}
        />

        <CentralSphere />
        <DNAHelix />
        <OrbitingRings />

        {!prefersReducedMotion && <ScrollCamera />}
      </Canvas>
    </div>
  );
}
