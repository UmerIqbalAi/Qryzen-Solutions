'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface CardProps {
  title: string;
  children: ReactNode;
  index?: number;
}

export default function Card({ title, children, index = 0 }: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glassmorphism rounded-xl p-6 backdrop-blur-lg bg-white/80 border border-soft-black/10 hover:border-brand-green transition-all duration-300 shadow-lg"
    >
      <h3 className="text-2xl font-bold text-soft-black mb-4 flex items-center gap-2">
        <span className="text-brand-green">▸</span>
        {title}
      </h3>
      <div className="text-soft-black/80">{children}</div>
    </motion.div>
  );
}
