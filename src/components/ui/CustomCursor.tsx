'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

export default function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 200 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  const trailRefs = useRef<Array<{ x: number; y: number }>>([]);
  const [trails, setTrails] = useState<Array<{ x: number; y: number; id: number }>>([]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setIsVisible(true);
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      // Add trail effect
      const newTrail = { x: e.clientX, y: e.clientY, id: Date.now() };
      setTrails((prev) => [...prev.slice(-8), newTrail]);

      // Check if hovering over interactive element
      const target = e.target as HTMLElement;
      const isInteractive =
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.classList.contains('cursor-pointer') ||
        window.getComputedStyle(target).cursor === 'pointer';

      setIsHovering(!!isInteractive);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [cursorX, cursorY]);

  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
    // Don't show custom cursor on touch devices
    return null;
  }

  return (
    <>
      {/* Hide default cursor */}
      <style jsx global>{`
        * {
          cursor: none !important;
        }
      `}</style>

      {/* Trail effects */}
      {trails.map((trail, index) => (
        <motion.div
          key={trail.id}
          className="fixed pointer-events-none z-[9999] w-2 h-2 rounded-full"
          style={{
            left: trail.x,
            top: trail.y,
            x: '-50%',
            y: '-50%',
            background: `radial-gradient(circle, rgba(14, 165, 233, ${
              0.5 - index * 0.05
            }), transparent)`,
          }}
          initial={{ scale: 1, opacity: 1 }}
          animate={{ scale: 0, opacity: 0 }}
          transition={{ duration: 0.6 }}
        />
      ))}

      {/* Main cursor */}
      <motion.div
        className="fixed pointer-events-none z-[10000] mix-blend-difference"
        style={{
          left: cursorXSpring,
          top: cursorYSpring,
          x: '-50%',
          y: '-50%',
          opacity: isVisible ? 1 : 0,
        }}
      >
        {/* Outer glow ring */}
        <motion.div
          className="absolute inset-0 rounded-full border-2"
          style={{
            borderColor: 'rgba(14, 165, 233, 0.8)',
            boxShadow: '0 0 20px rgba(14, 165, 233, 0.6)',
          }}
          animate={{
            width: isHovering ? 50 : 32,
            height: isHovering ? 50 : 32,
            x: isHovering ? -25 : -16,
            y: isHovering ? -25 : -16,
          }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        />

        {/* Inner dot */}
        <motion.div
          className="absolute bg-brand-blue rounded-full"
          style={{
            boxShadow: '0 0 10px rgba(14, 165, 233, 0.8)',
          }}
          animate={{
            width: isHovering ? 8 : 6,
            height: isHovering ? 8 : 6,
            x: isHovering ? 21 : 13,
            y: isHovering ? 21 : 13,
          }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        />

        {/* Pulsing effect when hovering */}
        {isHovering && (
          <motion.div
            className="absolute rounded-full border border-brand-green"
            initial={{ width: 50, height: 50, x: -25, y: -25, opacity: 0.8 }}
            animate={{
              width: 70,
              height: 70,
              x: -35,
              y: -35,
              opacity: 0,
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
              ease: 'easeOut',
            }}
          />
        )}
      </motion.div>
    </>
  );
}
