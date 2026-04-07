'use client';

import { motion } from 'framer-motion';
import servicesData from '@/data/services.json';
import type { Service } from '@/types';

const services = servicesData as Service[];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-pure-white">
      {/* Hero Section */}
      <section className="py-20 px-4 text-center bg-soft-black/5">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-soft-black mb-6">
            Our <span className="text-brand-green">Services</span>
          </h1>
          <p className="text-lg md:text-xl text-soft-black/70">
            Comprehensive AI and development solutions tailored to your business
            needs
          </p>
        </div>
      </section>

      {/* Services Detailed Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto space-y-16">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={`flex flex-col ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              } gap-8 items-center`}
            >
              {/* Icon/Visual */}
              <div className="flex-shrink-0 w-full md:w-1/3">
                <div className="aspect-square bg-gradient-to-br from-brand-green/20 to-brand-green/5 rounded-2xl flex items-center justify-center text-8xl">
                  {service.iconType === 'code' && '💻'}
                  {service.iconType === 'chat' && '💬'}
                  {service.iconType === 'eye' && '👁️'}
                  {service.iconType === 'integration' && '🔗'}
                  {service.iconType === 'cloud' && '☁️'}
                  {service.iconType === 'automation' && '⚙️'}
                </div>
              </div>

              {/* Content */}
              <div className="flex-1">
                <h2 className="text-3xl md:text-4xl font-bold text-soft-black mb-4">
                  {service.name}
                </h2>
                <p className="text-lg text-soft-black/70 mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Technologies */}
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-soft-black mb-3 flex items-center gap-2">
                    <span className="text-brand-green">▸</span>
                    Technologies
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {service.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="bg-brand-green/10 text-brand-green px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Use Cases */}
                <div>
                  <h3 className="text-xl font-semibold text-soft-black mb-3 flex items-center gap-2">
                    <span className="text-brand-green">▸</span>
                    Use Cases
                  </h3>
                  <ul className="space-y-2">
                    {service.useCases.map((useCase) => (
                      <li
                        key={useCase}
                        className="text-soft-black/70 flex items-start gap-2"
                      >
                        <span className="text-brand-green mt-1">✓</span>
                        <span>{useCase}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-brand-green/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-soft-black mb-6">
            Need a Custom Solution?
          </h2>
          <p className="text-lg text-soft-black/70 mb-8">
            We can combine our services to create the perfect solution for your
            unique business challenges.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-block rounded-lg bg-brand-green px-10 py-4 font-semibold text-soft-black transition-all hover:scale-105 hover:shadow-lg text-lg"
            >
              Get a Quote
            </a>
            <a
              href="/portfolio"
              className="inline-block rounded-lg border-2 border-brand-green bg-pure-white px-10 py-4 font-semibold text-soft-black transition-all hover:bg-brand-green text-lg"
            >
              See Our Work
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
