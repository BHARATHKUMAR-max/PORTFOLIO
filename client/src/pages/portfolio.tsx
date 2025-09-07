import { Suspense } from 'react';
import { StarField } from '@/components/three/StarField';
import { Navigation } from '@/components/layout/Navigation';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Skills } from '@/components/sections/Skills';
import { Projects } from '@/components/sections/Projects';
import { Contact } from '@/components/sections/Contact';
import { Footer } from '@/components/layout/Footer';

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-background text-foreground" data-testid="portfolio-page">
      {/* Animated Stars Background */}
      <Suspense fallback={null}>
        <StarField />
      </Suspense>

      {/* Navigation */}
      <Navigation />

      {/* Main Content */}
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
