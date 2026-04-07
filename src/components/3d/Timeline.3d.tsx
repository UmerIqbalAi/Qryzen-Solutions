'use client';

import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, Box, Line } from '@react-three/drei';
import * as THREE from 'three';
import { useReducedMotion } from '@/lib/hooks/useReducedMotion';

interface TimelineNodeProps {
  position: [number, number, number];
  index: number;
}

function TimelineNode({ position, index }: TimelineNodeProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const prefersReducedMotion = useReducedMotion();

  useFrame((state) => {
    if (!meshRef.current || prefersReducedMotion) return;
    const time = state.clock.getElapsedTime();
    meshRef.current.position.y = position[1] + Math.sin(time + index) * 0.1;
  });

  return (
    <Sphere ref={meshRef} position={position} args={[0.15, 16, 16]}>
      <meshStandardMaterial
        color="#00ff88"
        emissive="#00ff88"
        emissiveIntensity={0.5}
      />
    </Sphere>
  );
}

function TimelineLine() {
  const points = [];
  for (let i = 0; i < 5; i++) {
    points.push(new THREE.Vector3(-2 + i * 1, 0, 0));
  }

  return (
    <Line
      points={points}
      color="#00ff88"
      lineWidth={2}
      transparent
      opacity={0.6}
    />
  );
}

export default function Timeline3D() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="w-full h-[300px] md:h-[400px]">
      <Canvas camera={{ position: [0, 2, 5], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />

        <TimelineLine />
        <TimelineNode position={[-2, 0, 0]} index={0} />
        <TimelineNode position={[-1, 0, 0]} index={1} />
        <TimelineNode position={[0, 0, 0]} index={2} />
        <TimelineNode position={[1, 0, 0]} index={3} />
        <TimelineNode position={[2, 0, 0]} index={4} />
      </Canvas>
    </div>
  );
}
