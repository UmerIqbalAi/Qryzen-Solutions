'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial, Torus, Icosahedron, MeshTransmissionMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { useReducedMotion } from '@/lib/hooks/useReducedMotion';
import { useScroll } from '@/lib/hooks/useScroll';

// Particle Wave Field
function ParticleWave() {
  const pointsRef = useRef<THREE.Points>(null);
  const prefersReducedMotion = useReducedMotion();

  const particleCount = 5000;
  const positions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const radius = 15;
      const x = (Math.random() - 0.5) * radius;
      const z = (Math.random() - 0.5) * radius;
      const y = Math.sin(x * 0.3) * Math.cos(z * 0.3) * 2;

      pos[i3] = x;
      pos[i3 + 1] = y;
      pos[i3 + 2] = z;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (!pointsRef.current || prefersReducedMotion) return;
    const time = state.clock.getElapsedTime();
    const positions = pointsRef.current.geometry.attributes.position.array as Float32Array;

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const x = positions[i3];
      const z = positions[i3 + 2];
      positions[i3 + 1] = Math.sin(x * 0.3 + time) * Math.cos(z * 0.3 + time) * 2;
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true;
    pointsRef.current.rotation.y = time * 0.05;
  });

  return (
    <Points ref={pointsRef} positions={positions} stride={3}>
      <PointMaterial
        transparent
        color="#00D9FF"
        size={0.05}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
}

// Glowing Torus
function GlowingTorus({ position, color }: { position: [number, number, number]; color: string }) {
  const torusRef = useRef<THREE.Mesh>(null);
  const prefersReducedMotion = useReducedMotion();

  useFrame((state) => {
    if (!torusRef.current || prefersReducedMotion) return;
    const time = state.clock.getElapsedTime();
    torusRef.current.rotation.x = time * 0.3;
    torusRef.current.rotation.y = time * 0.2;
  });

  return (
    <Torus ref={torusRef} args={[2, 0.3, 16, 100]} position={position}>
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={2}
        transparent
        opacity={0.6}
        wireframe
      />
    </Torus>
  );
}

// Floating Icosahedrons
function FloatingIcosahedron({ position, size }: { position: [number, number, number]; size: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const prefersReducedMotion = useReducedMotion();

  useFrame((state) => {
    if (!meshRef.current || prefersReducedMotion) return;
    const time = state.clock.getElapsedTime();
    meshRef.current.rotation.x = time * 0.5;
    meshRef.current.rotation.y = time * 0.3;
    meshRef.current.position.y = position[1] + Math.sin(time + position[0]) * 0.5;
  });

  return (
    <Icosahedron ref={meshRef} args={[size, 1]} position={position}>
      <meshStandardMaterial
        color="#B44BFF"
        emissive="#B44BFF"
        emissiveIntensity={1.5}
        transparent
        opacity={0.7}
        wireframe
      />
    </Icosahedron>
  );
}

// Central Crystal
function CentralCrystal() {
  const meshRef = useRef<THREE.Mesh>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();

  useFrame((state) => {
    if (!meshRef.current || prefersReducedMotion) return;
    const time = state.clock.getElapsedTime();
    meshRef.current.rotation.y = time * 0.2;
    meshRef.current.rotation.x = Math.sin(time * 0.1) * 0.2;

    const scale = 1 + Math.sin(time) * 0.1;
    meshRef.current.scale.set(scale, scale, scale);
  });

  return (
    <Icosahedron ref={meshRef} args={[2, 0]}>
      <MeshTransmissionMaterial
        backside
        samples={16}
        resolution={256}
        transmission={0.95}
        roughness={0.1}
        thickness={1.5}
        ior={1.5}
        chromaticAberration={0.5}
        anisotropy={0.5}
        distortion={0.5}
        distortionScale={0.5}
        temporalDistortion={0.5}
        color="#FF006B"
      />
    </Icosahedron>
  );
}

// Laser Grid
function LaserGrid() {
  const gridRef = useRef<THREE.GridHelper>(null);
  const prefersReducedMotion = useReducedMotion();

  useFrame((state) => {
    if (!gridRef.current || prefersReducedMotion) return;
    const time = state.clock.getElapsedTime();
    gridRef.current.position.y = -3 + Math.sin(time * 0.5) * 0.5;
  });

  return (
    <gridHelper
      ref={gridRef}
      args={[20, 20, '#00D9FF', '#00D9FF']}
      position={[0, -3, 0]}
    />
  );
}

export default function UltraHero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="w-full h-full min-h-screen">
      <Canvas
        camera={{ position: [0, 2, 12], fov: 60 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        {/* Dramatic Lighting */}
        <ambientLight intensity={0.1} />
        <spotLight position={[10, 10, 10]} angle={0.3} penumbra={1} intensity={2} color="#00D9FF" castShadow />
        <spotLight position={[-10, 10, -10]} angle={0.3} penumbra={1} intensity={2} color="#B44BFF" castShadow />
        <pointLight position={[0, 5, 0]} intensity={1.5} color="#FF006B" />

        {/* 3D Elements */}
        <ParticleWave />
        <CentralCrystal />
        <LaserGrid />

        <GlowingTorus position={[-4, 0, -2]} color="#00D9FF" />
        <GlowingTorus position={[4, 0, -2]} color="#FF006B" />

        <FloatingIcosahedron position={[-5, 2, 0]} size={0.5} />
        <FloatingIcosahedron position={[5, -2, 0]} size={0.7} />
        <FloatingIcosahedron position={[0, 4, -3]} size={0.4} />
        <FloatingIcosahedron position={[-3, -3, 2]} size={0.6} />
        <FloatingIcosahedron position={[6, 1, -4]} size={0.5} />

        {/* Fog for depth */}
        <fog attach="fog" args={['#000000', 10, 30]} />
      </Canvas>
    </div>
  );
}
