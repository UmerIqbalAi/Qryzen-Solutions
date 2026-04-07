'use client';

import { Suspense } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import ServiceCard from '@/components/ui/ServiceCard';
import servicesData from '@/data/services.json';
import type { Service } from '@/types';

const ProfessionalHero = dynamic(() => import('@/components/3d/ProfessionalHero.3d'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full min-h-screen flex items-center justify-center bg-dark">
      <div className="text-brand-blue animate-pulse text-xl">Loading...</div>
    </div>
  ),
});

const services = servicesData as Service[];

export default function Home() {
  return (
    <main className="min-h-screen bg-dark text-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center">
        {/* Grid Pattern */}
        <div className="grid-pattern absolute inset-0 opacity-20" />

        {/* 3D Scene */}
        <div className="absolute inset-0 z-0">
          <Suspense fallback={<div className="w-full h-full bg-dark" />}>
            <ProfessionalHero />
          </Suspense>
        </div>

        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-dark/40 to-dark z-[1] pointer-events-none" />

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="inline-block mb-8"
            >
              <div className="glassmorphism px-8 py-3 rounded-full border border-brand-blue/30">
                <span className="text-brand-blue font-semibold text-sm tracking-widest uppercase">
                  AI-Powered Development
                </span>
              </div>
            </motion.div>

            {/* Main Heading - Better Aligned */}
            <h1 className="text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black mb-8 leading-[1.1] tracking-tight">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                <span className="block text-white">Engineering</span>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
              >
                <span className="block gradient-text text-glow">Intelligent Solutions</span>
              </motion.div>
            </h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="text-xl md:text-2xl text-gray-300 mb-14 max-w-3xl mx-auto font-light leading-relaxed"
            >
              Transform your business with cutting-edge AI, full-stack development,
              and cloud innovation
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.1 }}
              className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-20"
            >
              <motion.a
                href="/contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group px-12 py-5 bg-gradient-to-r from-brand-blue to-brand-green text-white font-bold rounded-xl text-lg flex items-center gap-3 blue-glow hover:shadow-2xl transition-all"
              >
                <span>Start Your Project</span>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </motion.a>

              <motion.a
                href="/portfolio"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-12 py-5 glassmorphism border border-brand-blue/50 text-white font-bold rounded-xl text-lg hover:border-brand-blue transition-all"
              >
                View Portfolio
              </motion.a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.3 }}
              className="grid grid-cols-3 gap-8 md:gap-16 max-w-4xl mx-auto"
            >
              {[
                { value: '50+', label: 'Projects Delivered' },
                { value: '98%', label: 'Client Satisfaction' },
                { value: '30+', label: 'AI Models Deployed' },
              ].map((stat, i) => (
                <div key={i} className="relative group">
                  <div className="glassmorphism p-6 rounded-2xl hover:scale-105 transition-all border border-brand-blue/30 animated-border">
                    <div className="text-4xl md:text-5xl font-black gradient-text mb-2">
                      {stat.value}
                    </div>
                    <div className="text-sm text-gray-400 font-medium uppercase tracking-wide">
                      {stat.label}
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="flex flex-col items-center gap-2"
          >
            <div className="w-[2px] h-12 bg-gradient-to-b from-brand-blue to-transparent" />
            <div className="w-2 h-2 rounded-full bg-brand-blue blue-glow" />
          </motion.div>
        </motion.div>
      </section>

      {/* Services Section */}
      <section className="relative py-32 px-6 bg-gradient-to-b from-dark via-dark-900 to-dark">
        <div className="absolute inset-0 grid-pattern opacity-10" />

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <div className="inline-block mb-6 glassmorphism px-8 py-3 rounded-full border border-brand-green/30">
              <span className="text-brand-green font-semibold text-sm tracking-widest uppercase">
                Our Expertise
              </span>
            </div>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-black mb-6 leading-tight">
              Comprehensive <span className="gradient-text">AI Solutions</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Enterprise-grade technology stack designed for maximum impact and measurable results
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 px-6 bg-dark overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-blue/10 via-transparent to-brand-green/10 opacity-50" />

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-black mb-6 leading-tight">
              Ready to Transform <br className="hidden md:block" />
              <span className="gradient-text">Your Business?</span>
            </h2>
            <p className="text-2xl text-gray-300 mb-12 font-light max-w-2xl mx-auto">
              Let's build something extraordinary together
            </p>

            <motion.a
              href="/contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-4 px-16 py-7 bg-gradient-to-r from-brand-blue to-brand-green text-white font-bold text-xl rounded-full blue-glow hover:shadow-2xl transition-all"
            >
              <span>Start Your Project</span>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </motion.a>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
