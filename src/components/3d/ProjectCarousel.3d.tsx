'use client';

import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Box, Text } from '@react-three/drei';
import * as THREE from 'three';
import { useReducedMotion } from '@/lib/hooks/useReducedMotion';

interface ProjectBoxProps {
  position: [number, number, number];
  rotation: [number, number, number];
  color: string;
  index: number;
}

function ProjectBox({ position, rotation, color, index }: ProjectBoxProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const prefersReducedMotion = useReducedMotion();

  useFrame((state) => {
    if (!meshRef.current || prefersReducedMotion) return;
    const time = state.clock.getElapsedTime();
    meshRef.current.rotation.y = rotation[1] + time * 0.3;
    meshRef.current.position.y = position[1] + Math.sin(time + index) * 0.2;
  });

  return (
    <Box ref={meshRef} position={position} args={[1.5, 1.5, 1.5]}>
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.2}
        transparent
        opacity={0.8}
      />
    </Box>
  );
}

export default function ProjectCarousel3D() {
  return (
    <div className="w-full h-[400px] md:h-[500px]">
      <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, 0, 5]} intensity={0.5} />

        <ProjectBox
          position={[-3, 0, 0]}
          rotation={[0, 0, 0]}
          color="#00ff88"
          index={0}
        />
        <ProjectBox
          position={[0, 0, 0]}
          rotation={[0, Math.PI / 4, 0]}
          color="#00dd77"
          index={1}
        />
        <ProjectBox
          position={[3, 0, 0]}
          rotation={[0, Math.PI / 2, 0]}
          color="#00bb66"
          index={2}
        />
      </Canvas>
    </div>
  );
}
