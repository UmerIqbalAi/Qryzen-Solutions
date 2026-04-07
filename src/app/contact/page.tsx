'use client';

import { Suspense } from 'react';
import dynamic from 'next/dynamic';
import ContactForm from '@/components/ui/ContactForm';

const NetworkBG = dynamic(() => import('@/components/3d/NetworkBG.3d'), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-soft-black/5" />,
});

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-pure-white relative">
      {/* Animated Network Background */}
      <div className="fixed inset-0 z-0 opacity-30">
        <Suspense fallback={<div className="absolute inset-0 bg-soft-black/5" />}>
          <NetworkBG />
        </Suspense>
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Hero Section */}
        <section className="py-20 px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-soft-black mb-6">
              Let's Build Something{' '}
              <span className="text-brand-green">Amazing</span>
            </h1>
            <p className="text-lg md:text-xl text-soft-black/70">
              Tell us about your project and we'll get back to you within 24
              hours
            </p>
          </div>
        </section>

        {/* Contact Form Section */}
        <section className="py-12 px-4 pb-20">
          <ContactForm />
        </section>

        {/* Contact Info */}
        <section className="py-20 px-4 bg-soft-black/5">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-soft-black mb-12 text-center">
              Other Ways to Reach Us
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Email */}
              <div className="text-center p-6 bg-white rounded-xl border-2 border-soft-black/10 hover:border-brand-green transition-all">
                <div className="text-4xl mb-4">✉️</div>
                <h3 className="text-xl font-bold text-soft-black mb-2">
                  Email
                </h3>
                <p className="text-soft-black/70">info@qryzen.com</p>
                <p className="text-sm text-soft-black/60 mt-2">
                  We typically respond within 24 hours
                </p>
              </div>

              {/* Location */}
              <div className="text-center p-6 bg-white rounded-xl border-2 border-soft-black/10 hover:border-brand-green transition-all">
                <div className="text-4xl mb-4">🌍</div>
                <h3 className="text-xl font-bold text-soft-black mb-2">
                  Location
                </h3>
                <p className="text-soft-black/70">Remote-First</p>
                <p className="text-sm text-soft-black/60 mt-2">
                  Working with clients worldwide
                </p>
              </div>

              {/* Hours */}
              <div className="text-center p-6 bg-white rounded-xl border-2 border-soft-black/10 hover:border-brand-green transition-all">
                <div className="text-4xl mb-4">⏰</div>
                <h3 className="text-xl font-bold text-soft-black mb-2">
                  Business Hours
                </h3>
                <p className="text-soft-black/70">Mon - Fri</p>
                <p className="text-sm text-soft-black/60 mt-2">
                  9:00 AM - 6:00 PM (Your Timezone)
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-soft-black mb-12 text-center">
              Common Questions
            </h2>

            <div className="space-y-6">
              {[
                {
                  q: 'How long does a typical project take?',
                  a: 'Project timelines vary based on scope and complexity. A simple AI integration might take 2-4 weeks, while a full-stack application with custom AI features could take 2-3 months. We provide detailed timelines after understanding your requirements.',
                },
                {
                  q: 'What is your pricing model?',
                  a: 'We offer flexible pricing models including fixed-price projects, hourly rates, and monthly retainers. Pricing depends on project scope, technology stack, and timeline. Contact us for a custom quote.',
                },
                {
                  q: 'Do you provide ongoing support?',
                  a: 'Yes! We offer maintenance and support packages to ensure your systems run smoothly. This includes bug fixes, updates, monitoring, and feature enhancements.',
                },
                {
                  q: 'Can you work with our existing team?',
                  a: 'Absolutely. We integrate seamlessly with your existing development team, providing expertise where needed or taking full ownership of specific components.',
                },
              ].map((faq, i) => (
                <div
                  key={i}
                  className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-soft-black/10"
                >
                  <h3 className="text-xl font-bold text-soft-black mb-3 flex items-center gap-2">
                    <span className="text-brand-green">Q:</span>
                    {faq.q}
                  </h3>
                  <p className="text-soft-black/70 leading-relaxed pl-6">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
