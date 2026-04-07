'use client';

import { ReactNode, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface HolographicCardProps {
  children: ReactNode;
  className?: string;
}

export default function HolographicCard({ children, className = '' }: HolographicCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), {
    stiffness: 300,
    damping: 30,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 300,
    damping: 30,
  });

  const glowX = useTransform(mouseX, [-0.5, 0.5], [0, 100]);
  const glowY = useTransform(mouseY, [-0.5, 0.5], [0, 100]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    mouseX.set((x / width - 0.5) * 2);
    mouseY.set((y / height - 0.5) * 2);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      className={`relative ${className}`}
      style={{
        transformStyle: 'preserve-3d',
        perspective: 1000,
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
    >
      {/* Main card with 3D rotation */}
      <motion.div
        className="relative w-full h-full"
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Holographic border effect */}
        <motion.div
          className="absolute inset-0 rounded-2xl opacity-0 pointer-events-none"
          style={{
            background: `
              radial-gradient(
                circle at ${glowX}% ${glowY}%,
                rgba(14, 165, 233, 0.4) 0%,
                rgba(16, 185, 129, 0.3) 25%,
                rgba(139, 92, 246, 0.2) 50%,
                transparent 70%
              )
            `,
            filter: 'blur(20px)',
          }}
          animate={{
            opacity: isHovered ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
        />

        {/* Shimmer effect */}
        <motion.div
          className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none"
          style={{
            background: `
              linear-gradient(
                110deg,
                transparent 0%,
                transparent 40%,
                rgba(255, 255, 255, 0.1) 50%,
                transparent 60%,
                transparent 100%
              )
            `,
          }}
          animate={
            isHovered
              ? {
                  x: ['-100%', '200%'],
                  transition: {
                    duration: 1.5,
                    repeat: Infinity,
                    ease: 'linear',
                  },
                }
              : { x: '-100%' }
          }
        />

        {/* Neon border */}
        <div className="absolute inset-0 rounded-2xl overflow-hidden">
          <div
            className="absolute inset-0 rounded-2xl"
            style={{
              background: `
                linear-gradient(
                  180deg,
                  rgba(14, 165, 233, 0.2) 0%,
                  rgba(16, 185, 129, 0.2) 50%,
                  rgba(139, 92, 246, 0.2) 100%
                )
              `,
              padding: '2px',
              WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
              WebkitMaskComposite: 'xor',
              maskComposite: 'exclude',
            }}
          />
        </div>

        {/* Content with glassmorphism */}
        <div
          className="relative glassmorphism rounded-2xl p-6 h-full backdrop-blur-xl"
          style={{
            transform: 'translateZ(50px)',
          }}
        >
          {children}
        </div>

        {/* Depth shadow */}
        <motion.div
          className="absolute inset-0 rounded-2xl bg-gradient-to-br from-brand-blue/10 to-brand-green/10 blur-xl"
          style={{
            transform: 'translateZ(-50px)',
          }}
          animate={{
            opacity: isHovered ? 0.6 : 0.2,
          }}
          transition={{ duration: 0.3 }}
        />
      </motion.div>

      {/* Floating particles around card on hover */}
      {isHovered && (
        <>
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-brand-blue"
              style={{
                left: '50%',
                top: '50%',
                boxShadow: '0 0 10px rgba(14, 165, 233, 0.8)',
              }}
              initial={{ x: 0, y: 0, opacity: 0 }}
              animate={{
                x: Math.cos((i / 8) * Math.PI * 2) * 100,
                y: Math.sin((i / 8) * Math.PI * 2) * 100,
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.1,
              }}
            />
          ))}
        </>
      )}
    </motion.div>
  );
}
