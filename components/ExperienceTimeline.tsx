
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EXPERIENCES } from '../constants';

gsap.registerPlugin(ScrollTrigger);

const ExperienceTimeline: React.FC = () => {
  const lineRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.to(lineRef.current, {
      scaleY: 1,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 60%",
        end: "bottom 80%",
        scrub: true,
      }
    });
  }, []);

  return (
    <div ref={containerRef} className="container mx-auto px-6 md:px-12 relative">
      <h2 className="text-lg md:text-2xl font-bold tracking-[0.2em] mb-32 text-center uppercase text-zinc-100">EXPERIENCE</h2>

      <div className="relative max-w-4xl mx-auto">
        {/* Background line */}
        <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[0.5px] bg-zinc-800/50 -translate-x-1/2" />
        {/* Active progress line */}
        <div
          ref={lineRef}
          className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[0.5px] bg-pink-500/30 -translate-x-1/2 origin-top scale-y-0"
        />

        <div className="space-y-32">
          {EXPERIENCES.map((exp, idx) => (
            <div
              key={exp.id}
              className={`relative flex flex-col md:flex-row items-center gap-12 ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
            >
              {/* Timeline marker */}
              <div className="absolute left-0 md:left-1/2 w-3 h-3 rounded-full bg-pink-500/10 border border-white/10 border-0.5 -translate-x-1/2 z-10 shadow-[0_0_15px_rgba(249,168,212,0.1)]" />

              <div className="w-full md:w-1/2 pl-12 md:pl-0">
                <div className="p-10 bg-white/[0.015] border border-white/5 border-0.5 rounded-[2.5rem] backdrop-blur-2xl hover-trigger hover:bg-white/[0.03] transition-all duration-500 hover:border-white/10">
                  <span className="text-[9px] font-light text-zinc-600 block mb-4 uppercase tracking-[0.3em]">{exp.period}</span>
                  <h3 className="text-xl font-bold mb-2 text-zinc-200 tracking-wide">{exp.role}</h3>
                  <p className="text-zinc-500 font-light text-xs mb-6 uppercase tracking-widest">{exp.company}</p>
                  <p className="text-zinc-600 text-sm font-light leading-relaxed tracking-wide">{exp.description}</p>
                </div>
              </div>
              <div className="hidden md:block w-1/2" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExperienceTimeline;
