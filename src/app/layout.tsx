import type { Metadata } from 'next';
import '@/styles/globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Chatbot from '@/components/ui/Chatbot';
import CustomCursor from '@/components/ui/CustomCursor';
import dynamic from 'next/dynamic';

// Load ParticleSystem dynamically to avoid SSR issues
const ParticleSystem = dynamic(() => import('@/components/3d/ParticleSystem.3d'), {
  ssr: false,
});

export const metadata: Metadata = {
  title: 'Qryzen Solutions - Engineering Intelligent Digital Solutions',
  description:
    'Full Stack Development, AI Chatbots, Vision AI, Cloud & Automation - Enterprise-grade AI solutions',
  keywords: [
    'AI Development',
    'Full Stack Development',
    'AI Chatbots',
    'Vision AI',
    'Cloud Solutions',
    'Automation',
  ],
  authors: [{ name: 'Qryzen Solutions' }],
  openGraph: {
    title: 'Qryzen Solutions - Engineering Intelligent Digital Solutions',
    description:
      'Full Stack Development, AI Chatbots, Vision AI, Cloud & Automation',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="relative overflow-x-hidden">
        {/* 3D Particle System Background */}
        <ParticleSystem />

        {/* Custom Cursor */}
        <CustomCursor />

        {/* Main Content */}
        <div className="relative z-10">
          <Navbar />
          <main className="pt-16">{children}</main>
          <Footer />
        </div>

        {/* AI Chatbot */}
        <Chatbot />
      </body>
    </html>
  );
}
