'use client';

import { Suspense } from 'react';
import dynamic from 'next/dynamic';
import Card from '@/components/ui/Card';

const Timeline3D = dynamic(() => import('@/components/3d/Timeline.3d'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[300px] md:h-[400px] flex items-center justify-center">
      <div className="text-brand-green">Loading Timeline...</div>
    </div>
  ),
});

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-pure-white">
      {/* Hero Section */}
      <section className="py-20 px-4 text-center bg-soft-black/5">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-soft-black mb-6">
            About <span className="text-brand-green">Qryzen Solutions</span>
          </h1>
          <p className="text-lg md:text-xl text-soft-black/70">
            Engineering the future with intelligent digital solutions
          </p>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-soft-black mb-12 text-center">
            Our Journey
          </h2>
          <Suspense
            fallback={
              <div className="text-center text-brand-green">Loading...</div>
            }
          >
            <Timeline3D />
          </Suspense>
        </div>
      </section>

      {/* Mission, Vision, Values, AI Approach */}
      <section className="py-20 px-4 bg-soft-black/5">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card title="Mission" index={0}>
              <p className="leading-relaxed">
                To empower businesses with cutting-edge AI and full-stack
                development solutions that drive innovation, efficiency, and
                sustainable growth in the digital age.
              </p>
            </Card>

            <Card title="Vision" index={1}>
              <p className="leading-relaxed">
                To be the global leader in intelligent digital transformation,
                making advanced AI accessible to organizations of all sizes and
                shaping the future of technology-driven business success.
              </p>
            </Card>

            <Card title="Values" index={2}>
              <ul className="space-y-2 leading-relaxed">
                <li>
                  <strong className="text-brand-green">Innovation:</strong>{' '}
                  Constantly pushing boundaries with emerging technologies
                </li>
                <li>
                  <strong className="text-brand-green">Quality:</strong>{' '}
                  Delivering excellence in every line of code
                </li>
                <li>
                  <strong className="text-brand-green">Partnership:</strong>{' '}
                  Building lasting relationships with our clients
                </li>
                <li>
                  <strong className="text-brand-green">Impact:</strong> Creating
                  solutions that make a real difference
                </li>
              </ul>
            </Card>

            <Card title="AI Approach" index={3}>
              <p className="leading-relaxed">
                We leverage state-of-the-art AI technologies including OpenAI
                Agents SDK, LangChain, RAG systems, and custom LLM
                implementations to build intelligent solutions that understand
                context, learn from data, and deliver measurable business value.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Team Section (Placeholder) */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-soft-black mb-6">
            Expert Team
          </h2>
          <p className="text-lg text-soft-black/70 max-w-2xl mx-auto mb-12">
            Our team combines deep technical expertise in AI, cloud
            infrastructure, and full-stack development with a passion for
            solving complex business challenges.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {['AI/ML Specialists', 'Full Stack Engineers', 'Cloud Architects'].map(
              (role, i) => (
                <div
                  key={role}
                  className="p-6 border-2 border-soft-black/10 rounded-xl hover:border-brand-green transition-all"
                >
                  <div className="text-4xl mb-4">
                    {i === 0 && '🤖'}
                    {i === 1 && '💻'}
                    {i === 2 && '☁️'}
                  </div>
                  <h3 className="text-xl font-bold text-soft-black">{role}</h3>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-brand-green/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-soft-black mb-6">
            Ready to Work Together?
          </h2>
          <p className="text-lg text-soft-black/70 mb-8">
            Let's discuss how we can help transform your business with AI and
            modern development solutions.
          </p>
          <a
            href="/contact"
            className="inline-block rounded-lg bg-brand-green px-10 py-4 font-semibold text-soft-black transition-all hover:scale-105 hover:shadow-lg text-lg"
          >
            Get in Touch
          </a>
        </div>
      </section>
    </main>
  );
}
