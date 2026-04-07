'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial, Sphere, Box, Torus } from '@react-three/drei';
import * as THREE from 'three';
import { useReducedMotion } from '@/lib/hooks/useReducedMotion';

// Particle Field
function ParticleField() {
  const pointsRef = useRef<THREE.Points>(null);
  const prefersReducedMotion = useReducedMotion();

  const particleCount = 3000;
  const positions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const radius = 20;
      const x = (Math.random() - 0.5) * radius;
      const z = (Math.random() - 0.5) * radius;
      const y = (Math.random() - 0.5) * 10;

      pos[i3] = x;
      pos[i3 + 1] = y;
      pos[i3 + 2] = z;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (!pointsRef.current || prefersReducedMotion) return;
    const time = state.clock.getElapsedTime();
    pointsRef.current.rotation.y = time * 0.03;
  });

  return (
    <Points ref={pointsRef} positions={positions} stride={3}>
      <PointMaterial
        transparent
        color="#0EA5E9"
        size={0.03}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
}

// Central Sphere
function CentralSphere() {
  const meshRef = useRef<THREE.Mesh>(null);
  const prefersReducedMotion = useReducedMotion();

  useFrame((state) => {
    if (!meshRef.current || prefersReducedMotion) return;
    const time = state.clock.getElapsedTime();
    meshRef.current.rotation.y = time * 0.2;
    meshRef.current.rotation.x = Math.sin(time * 0.1) * 0.2;
  });

  return (
    <Sphere ref={meshRef} args={[2, 64, 64]}>
      <meshStandardMaterial
        color="#10B981"
        emissive="#10B981"
        emissiveIntensity={0.5}
        wireframe
        transparent
        opacity={0.3}
      />
    </Sphere>
  );
}

// Floating Cubes
function FloatingCubes() {
  const cubes = useMemo(() => {
    const positions: [number, number, number][] = [
      [-4, 2, -3],
      [4, -2, -2],
      [-3, -3, 2],
      [5, 1, -4],
    ];
    return positions;
  }, []);

  return (
    <>
      {cubes.map((pos, i) => (
        <FloatingCube key={i} position={pos} index={i} />
      ))}
    </>
  );
}

function FloatingCube({ position, index }: { position: [number, number, number]; index: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const prefersReducedMotion = useReducedMotion();

  useFrame((state) => {
    if (!meshRef.current || prefersReducedMotion) return;
    const time = state.clock.getElapsedTime();
    meshRef.current.rotation.x = time * 0.3 + index;
    meshRef.current.rotation.y = time * 0.2 + index;
    meshRef.current.position.y = position[1] + Math.sin(time + index) * 0.5;
  });

  return (
    <Box ref={meshRef} args={[0.5, 0.5, 0.5]} position={position}>
      <meshStandardMaterial
        color={index % 2 === 0 ? "#0EA5E9" : "#10B981"}
        emissive={index % 2 === 0 ? "#0EA5E9" : "#10B981"}
        emissiveIntensity={0.8}
        wireframe
      />
    </Box>
  );
}

// Torus Ring
function TorusRing() {
  const torusRef = useRef<THREE.Mesh>(null);
  const prefersReducedMotion = useReducedMotion();

  useFrame((state) => {
    if (!torusRef.current || prefersReducedMotion) return;
    const time = state.clock.getElapsedTime();
    torusRef.current.rotation.x = time * 0.2;
    torusRef.current.rotation.y = time * 0.3;
  });

  return (
    <Torus ref={torusRef} args={[3, 0.2, 16, 100]}>
      <meshStandardMaterial
        color="#0EA5E9"
        emissive="#0EA5E9"
        emissiveIntensity={1}
        wireframe
        transparent
        opacity={0.5}
      />
    </Torus>
  );
}

// Grid Helper
function GridPlane() {
  const gridRef = useRef<THREE.GridHelper>(null);

  return (
    <gridHelper
      ref={gridRef}
      args={[30, 30, '#0EA5E9', '#10B981']}
      position={[0, -4, 0]}
    />
  );
}

export default function ProfessionalHero() {
  return (
    <div className="w-full h-full min-h-screen">
      <Canvas
        camera={{ position: [0, 3, 15], fov: 55 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.2} />
        <spotLight position={[10, 10, 10]} angle={0.3} penumbra={1} intensity={1.5} color="#0EA5E9" />
        <spotLight position={[-10, 10, -10]} angle={0.3} penumbra={1} intensity={1.5} color="#10B981" />
        <pointLight position={[0, 5, 0]} intensity={1} color="#0EA5E9" />

        <ParticleField />
        <CentralSphere />
        <TorusRing />
        <FloatingCubes />
        <GridPlane />

        <fog attach="fog" args={['#000000', 15, 35]} />
      </Canvas>
    </div>
  );
}
