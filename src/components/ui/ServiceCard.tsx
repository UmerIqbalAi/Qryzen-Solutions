'use client';

import { motion } from 'framer-motion';
import type { Service } from '@/types';

interface ServiceCardProps {
  service: Service;
  index: number;
}

const iconSVGs: Record<string, JSX.Element> = {
  code: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  ),
  chat: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  ),
  eye: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
  integration: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  ),
  cloud: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
    </svg>
  ),
  automation: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="3" />
      <path d="M12 1v6m0 6v6m-9-9h6m6 0h6" />
    </svg>
  ),
};

export default function ServiceCard({ service, index }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -15 }}
      className="group relative glassmorphism rounded-3xl p-8 hover:shadow-2xl transition-all duration-500 border border-white/5 overflow-hidden card-3d scan-line"
    >
      {/* Hover Glow Effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/10 to-brand-green/10" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Icon Container */}
        <div className="mb-6 relative">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-brand-blue/20 to-brand-green/20 flex items-center justify-center text-brand-blue group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 border border-white/10">
            <div className="w-10 h-10">
              {iconSVGs[service.iconType] || iconSVGs.code}
            </div>
          </div>
          {/* Floating particles */}
          <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-brand-blue blur-sm animate-pulse-glow" />
          <div className="absolute -bottom-1 -left-1 w-3 h-3 rounded-full bg-brand-green blur-sm animate-pulse-glow" style={{ animationDelay: '0.5s' }} />
        </div>

        {/* Title */}
        <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-brand-blue transition-colors duration-300">
          {service.name}
        </h3>

        {/* Description */}
        <p className="text-gray-400 mb-6 leading-relaxed">
          {service.shortDescription}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mb-6">
          {service.technologies.slice(0, 3).map((tech, i) => (
            <span
              key={tech}
              className="text-xs font-semibold px-3 py-1.5 rounded-full bg-gradient-to-r from-brand-blue/10 to-brand-green/10 text-brand-blue border border-brand-blue/20 hover:border-brand-blue/50 transition-colors"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Learn More */}
        <div className="flex items-center gap-2 text-brand-blue font-semibold group-hover:gap-4 transition-all cursor-pointer">
          <span>Explore Service</span>
          <svg className="w-5 h-5 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </div>
      </div>

      {/* Animated border gradient */}
      <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none border border-brand-blue/50" />
    </motion.div>
  );
}
