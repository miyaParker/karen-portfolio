import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const metricsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline();

    tl.fromTo(headlineRef.current, {
      opacity: 0,
      y: 30,
    }, {
      opacity: 1,
      y: 0,
      duration: 1.2,
      ease: "power4.out",
      delay: 0.2
    })
      .fromTo(metricsRef.current?.children || [], {
        opacity: 0,
        y: 20,
      }, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out"
      }, "-=0.6");

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative h-screen w-full flex flex-col items-center justify-center px-6 text-center overflow-hidden pt-[10vh]"
    >
      <div className="z-10 w-full max-w-5xl mx-auto flex flex-col items-center justify-center">

        {/* Main Headline */}
        <h1
          ref={headlineRef}
          className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] text-zinc-100 mb-12 uppercase"
        >
          SENIOR FRONTEND ENGINEER & AI INTEGRATION LEAD <br className="hidden md:block" />
          <span className="text-zinc-400/30 font-light text-lg md:text-2xl lg:text-3xl normal-case block mt-6">5+ years scaling React/Next.js systems + LangChain RAG pipelines</span>
        </h1>

        {/* Tiny Metrics Strip */}
        <div
          ref={metricsRef}
          className="flex flex-wrap items-center justify-center gap-6 md:gap-12 text-zinc-500 mt-8 backdrop-blur-md bg-white/[0.02] border border-white/5 px-8 flex-col sm:flex-row py-4 rounded-2xl shadow-lg"
        >
          <div className="flex flex-col items-center sm:items-start">
            <span className="text-pink-400 text-xl md:text-2xl font-bold">50+</span>
            <span className="text-[9px] tracking-[0.2em] uppercase">Products Scaled</span>
          </div>
          <div className="hidden sm:block w-[1px] h-8 bg-white/10" />
          <div className="flex flex-col items-center sm:items-start">
            <span className="text-pink-400 text-xl md:text-2xl font-bold">70%</span>
            <span className="text-[9px] tracking-[0.2em] uppercase">Bug Reduction</span>
          </div>
          <div className="hidden sm:block w-[1px] h-8 bg-white/10" />
          <div className="flex flex-col items-center sm:items-start">
            <span className="text-pink-400 text-xl md:text-2xl font-bold">10k+</span>
            <span className="text-[9px] tracking-[0.2em] uppercase">Docs Automated</span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce opacity-30">
        <div className="w-[0.5px] h-16 bg-zinc-800 mb-4" />
        <span className="text-[9px] uppercase tracking-[0.4em] font-light">Scroll</span>
      </div>
    </section>
  );
};

export default Hero;
