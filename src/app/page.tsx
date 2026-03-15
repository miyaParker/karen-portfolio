"use client";

import React, { useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import Lenis from '@studio-freight/lenis';
import Navbar from '@/src/components/Navbar';
import Hero from '@/src/components/Hero';

// Lazy-load heavy below-the-fold sections — they are code-split into
// separate chunks and only fetched after the Hero is painted.
const ProjectGallery = dynamic(() => import('@/src/components/ProjectGallery'), { ssr: false });
const TechStack = dynamic(() => import('@/src/components/TechStack'), { ssr: false });
const Contact = dynamic(() => import('@/src/components/Contact'), { ssr: false });
const CustomCursor = dynamic(() => import('@/src/components/CustomCursor'), { ssr: false });

const App: React.FC = () => {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });

    lenisRef.current = lenis;
    (window as any).lenis = lenis;

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      delete (window as any).lenis;
    };
  }, []);

  return (
    <div className="relative min-h-screen">
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <section id="projects" className="py-10">
          <ProjectGallery />
        </section>
        <section id="tech" className="py-20 md:py-32">
          <TechStack />
        </section>
        <Contact />
      </main>
    </div>
  );
};

export default App;

