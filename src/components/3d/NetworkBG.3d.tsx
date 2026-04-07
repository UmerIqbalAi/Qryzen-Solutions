'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';
import { useReducedMotion } from '@/lib/hooks/useReducedMotion';

interface NetworkNode {
  position: THREE.Vector3;
  velocity: THREE.Vector3;
}

function NetworkNodes() {
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.Group>(null);
  const prefersReducedMotion = useReducedMotion();

  const nodeCount = 50;

  // Create nodes with initial positions and velocities
  const nodes = useMemo(() => {
    const result: NetworkNode[] = [];
    for (let i = 0; i < nodeCount; i++) {
      result.push({
        position: new THREE.Vector3(
          (Math.random() - 0.5) * 10,
          (Math.random() - 0.5) * 10,
          (Math.random() - 0.5) * 5
        ),
        velocity: new THREE.Vector3(
          (Math.random() - 0.5) * 0.02,
          (Math.random() - 0.5) * 0.02,
          (Math.random() - 0.5) * 0.01
        ),
      });
    }
    return result;
  }, []);

  const positions = useMemo(() => {
    const pos = new Float32Array(nodeCount * 3);
    nodes.forEach((node, i) => {
      pos[i * 3] = node.position.x;
      pos[i * 3 + 1] = node.position.y;
      pos[i * 3 + 2] = node.position.z;
    });
    return pos;
  }, [nodes]);

  useFrame(() => {
    if (!pointsRef.current || prefersReducedMotion) return;

    const positionAttribute = pointsRef.current.geometry.attributes.position;
    const positions = positionAttribute.array as Float32Array;

    // Update node positions
    nodes.forEach((node, i) => {
      node.position.add(node.velocity);

      // Bounce off boundaries
      if (Math.abs(node.position.x) > 5) node.velocity.x *= -1;
      if (Math.abs(node.position.y) > 5) node.velocity.y *= -1;
      if (Math.abs(node.position.z) > 2.5) node.velocity.z *= -1;

      positions[i * 3] = node.position.x;
      positions[i * 3 + 1] = node.position.y;
      positions[i * 3 + 2] = node.position.z;
    });

    positionAttribute.needsUpdate = true;
  });

  // Create connection lines between nearby nodes
  const connections = useMemo(() => {
    const lines: Array<{ start: THREE.Vector3; end: THREE.Vector3 }> = [];
    const maxDistance = 2;

    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const distance = nodes[i].position.distanceTo(nodes[j].position);
        if (distance < maxDistance) {
          lines.push({
            start: nodes[i].position.clone(),
            end: nodes[j].position.clone(),
          });
        }
      }
    }

    return lines.slice(0, 100); // Limit lines for performance
  }, [nodes]);

  return (
    <>
      {/* Network nodes */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={nodeCount}
            array={positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.1}
          color="#00ff88"
          transparent
          opacity={0.8}
          sizeAttenuation
        />
      </points>

      {/* Connection lines */}
      <group ref={linesRef}>
        {connections.map((connection, i) => (
          <Line
            key={i}
            points={[connection.start, connection.end]}
            color="#00ff88"
            lineWidth={1}
            transparent
            opacity={0.2}
          />
        ))}
      </group>
    </>
  );
}

export default function NetworkBG() {
  return (
    <div className="absolute inset-0 w-full h-full">
      <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
        <ambientLight intensity={0.3} />
        <NetworkNodes />
      </Canvas>
    </div>
  );
}
