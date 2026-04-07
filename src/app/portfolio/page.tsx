'use client';

import { Suspense, useState } from 'react';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';
import portfolioData from '@/data/portfolio.json';
import type { PortfolioProject } from '@/types';

const ProjectCarousel3D = dynamic(
  () => import('@/components/3d/ProjectCarousel.3d'),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[400px] md:h-[500px] flex items-center justify-center">
        <div className="text-brand-green">Loading Projects...</div>
      </div>
    ),
  }
);

const projects = portfolioData as PortfolioProject[];

interface ProjectModalProps {
  project: PortfolioProject;
  onClose: () => void;
}

function ProjectModal({ project, onClose }: ProjectModalProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-soft-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="bg-pure-white rounded-2xl p-8 max-w-3xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-start mb-6">
          <h2 className="text-3xl font-bold text-soft-black">
            {project.title}
          </h2>
          <button
            onClick={onClose}
            className="text-soft-black hover:text-brand-green text-2xl"
            aria-label="Close modal"
          >
            ×
          </button>
        </div>

        <p className="text-soft-black/70 mb-6 leading-relaxed">
          {project.description}
        </p>

        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-bold text-soft-black mb-3 flex items-center gap-2">
              <span className="text-brand-green">▸</span>
              Technologies
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="bg-brand-green/10 text-brand-green px-3 py-1 rounded-full text-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold text-soft-black mb-3 flex items-center gap-2">
              <span className="text-brand-green">▸</span>
              Key Outcomes
            </h3>
            <ul className="space-y-2">
              {project.outcomes.map((outcome, i) => (
                <li key={i} className="text-soft-black/70 flex items-start gap-2">
                  <span className="text-brand-green mt-1">✓</span>
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex gap-4 text-sm text-soft-black/60">
            <span>
              <strong>Start:</strong>{' '}
              {new Date(project.startDate).toLocaleDateString()}
            </span>
            <span>
              <strong>End:</strong>{' '}
              {new Date(project.endDate).toLocaleDateString()}
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function PortfolioPage() {
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);

  return (
    <main className="min-h-screen bg-pure-white">
      {/* Hero Section */}
      <section className="py-20 px-4 text-center bg-soft-black/5">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-soft-black mb-6">
            Our <span className="text-brand-green">Portfolio</span>
          </h1>
          <p className="text-lg md:text-xl text-soft-black/70">
            Real projects, real results. See how we've helped businesses
            transform with AI and modern development.
          </p>
        </div>
      </section>

      {/* 3D Carousel Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-soft-black mb-12 text-center">
            Featured Projects
          </h2>
          <Suspense
            fallback={
              <div className="text-center text-brand-green">Loading...</div>
            }
          >
            <ProjectCarousel3D />
          </Suspense>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 px-4 bg-soft-black/5">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-soft-black mb-12 text-center">
            Case Studies
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.03, y: -5 }}
                onClick={() => setSelectedProject(project)}
                className="bg-pure-white rounded-xl p-6 border-2 border-soft-black/10 hover:border-brand-green transition-all cursor-pointer shadow-lg"
              >
                <h3 className="text-xl font-bold text-soft-black mb-3">
                  {project.title}
                </h3>
                <p className="text-soft-black/70 text-sm mb-4 line-clamp-3">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.services.slice(0, 2).map((service) => (
                    <span
                      key={service}
                      className="text-xs bg-brand-green/10 text-brand-green px-2 py-1 rounded"
                    >
                      {service}
                    </span>
                  ))}
                </div>
                <button className="text-brand-green font-semibold hover:underline text-sm">
                  View Details →
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-soft-black mb-6">
            Let's Build Your Success Story
          </h2>
          <p className="text-lg text-soft-black/70 mb-8">
            Ready to see similar results for your business? Let's talk about
            your project.
          </p>
          <a
            href="/contact"
            className="inline-block rounded-lg bg-brand-green px-10 py-4 font-semibold text-soft-black transition-all hover:scale-105 hover:shadow-lg text-lg"
          >
            Start Your Project
          </a>
        </div>
      </section>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </main>
  );
}
