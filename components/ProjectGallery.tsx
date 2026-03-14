import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { PROJECTS } from '../constants';
import ProjectsWall from './ProjectsWall';

gsap.registerPlugin(ScrollTrigger);

const ProjectGallery: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const [selectedProject, setSelectedProject] = React.useState<typeof PROJECTS[0] | null>(null);
  const [isWallOpen, setIsWallOpen] = React.useState(false);

  useEffect(() => {
    if (selectedProject && modalRef.current) {
      document.body.style.overflow = 'hidden';

      const tl = gsap.timeline();

      // Reset state for reveal
      tl.set(modalRef.current, { opacity: 0 });
      tl.set(modalRef.current.querySelectorAll('.animate-element'), { y: 100, opacity: 0 });
      tl.set(modalRef.current.querySelector('img'), { scale: 1.2 });

      tl.to(modalRef.current, {
        opacity: 1,
        duration: 0.8,
        ease: "power4.out"
      })
        .to(modalRef.current.querySelector('img'), {
          scale: 1.05,
          duration: 1.5,
          ease: "power2.out"
        }, "-=0.4")
        .to(modalRef.current.querySelectorAll('.animate-element'), {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 1,
          ease: "power4.out"
        }, "-=1.2");

    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedProject]);

  useEffect(() => {
    const projectItems = containerRef.current?.querySelectorAll('.project-item');

    projectItems?.forEach((item) => {
      const img = item.querySelector('img');

      gsap.fromTo(img,
        { scale: 1.15 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: item,
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div ref={containerRef} className="container mx-auto px-6 md:px-12 space-y-32 relative">
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-12 mb-28 px-4">
        <div>
          <h2 className="text-lg md:text-2xl font-bold tracking-[0.05em] mb-6 text-zinc-100 uppercase leading-[1.1]">SELECTED<br />WORKS</h2>
          <div className="w-24 h-[0.5px] bg-pink-500/20" />
        </div>

        <div className="max-w-xs space-y-8">
          <p className="text-zinc-100/60 text-sm font-light leading-relaxed tracking-wide font-outfit">
            Explore a collection of digital experiences that combine aesthetic precision with functional clarity.
          </p>
          <button
            onClick={() => setIsWallOpen(true)}
            className="group/all inline-flex items-center gap-4 text-pink-400 hover:text-white transition-all duration-500 tracking-[0.4em] uppercase text-[10px] font-bold cursor-pointer"
          >
            <span>See all projects</span>
            <div className="w-12 h-[0.5px] bg-pink-500/30 group-hover/all:w-20 group-hover/all:bg-white transition-all duration-700" />
          </button>
        </div>
      </div>

      {PROJECTS.slice(0, 3).map((project, idx) => (
        <motion.div
          key={project.id}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: idx * 0.2, ease: "easeOut" }}
          className={`project-item group relative flex flex-col gap-12 p-8 md:p-20 bg-white/[0.015] border-t border-white/10 border-0.5 backdrop-blur-3xl transition-all duration-700 hover:bg-white/[0.02] ${idx % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'
            }`}
        >
          {/* Text Content */}
          <div className={`md:w-[35%] flex flex-col justify-between ${idx % 2 === 1 ? 'md:pl-16' : 'md:pr-16'
            }`}>
            <span className="text-zinc-100/30 text-5xl md:text-8xl font-thin tracking-tight opacity-50 block leading-none font-outfit">
              ({project.id})
            </span>

            <div className="mt-24 md:mt-0">
              <h3 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight text-zinc-100 leading-tight font-outfit">
                {project.title}
              </h3>
              <p className="text-zinc-500/80 font-bold uppercase tracking-[0.2em] mb-4 text-[10px] font-outfit">
                {project.description.includes('→') ? project.description.split('→')[0].trim() : project.category}
              </p>
              <p className="text-zinc-100/80 font-light mb-8 leading-relaxed text-sm md:text-base tracking-wide max-w-md font-outfit">
                {project.description.includes('→') ? project.description.split('→')[1].trim() : project.description}
              </p>

              <button
                onClick={() => setSelectedProject(project)}
                className="group/link inline-flex items-center gap-3 text-zinc-100 text-[10px] uppercase tracking-[0.4em] font-bold hover:text-pink-400 transition-colors font-outfit cursor-pointer"
              >
                See the Full Story
                <span className="inline-block transform group-hover/link:translate-x-2 transition-transform duration-300">→</span>
              </button>
            </div>
          </div>

          {/* Image Container */}
          <div className="md:w-[65%]">
            <div className="relative aspect-[16/10] overflow-hidden rounded-sm bg-zinc-950/20 hover-trigger border border-white/5 border-0.5" onClick={() => setSelectedProject(project)}>
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-90 group-hover:opacity-100 cursor-pointer"
              />
              {/* Wine Color Overlay */}
              <div className="absolute inset-0 bg-[#0F060E]/50 mix-blend-multiply transition-opacity duration-700 group-hover:opacity-0 pointer-events-none" />
            </div>
          </div>
        </motion.div>
      ))}

      {/* Full-width, Full-height Project Detail Overlay */}
      {selectedProject && typeof document !== 'undefined' && createPortal(
        <div
          ref={modalRef}
          className="fixed inset-0 z-[10000] bg-black opacity-100 overflow-y-auto font-outfit scroll-smooth"
          data-lenis-prevent
        >
          {/* Close Button - Now with Close text */}
          <button
            onClick={() => setSelectedProject(null)}
            className="fixed top-8 right-8 z-[10001] text-zinc-100 hover:text-white group flex items-center gap-4 px-8 py-4 uppercase tracking-[0.4em] text-[10px] font-bold transition-all bg-transparent border border-white/20 hover:border-white/40 hover:bg-white/5 rounded-full backdrop-blur-md"
          >
            <span className="opacity-60 group-hover:opacity-100 transition-opacity">Close</span>
            <span className="text-xl font-thin group-hover:rotate-90 transition-transform duration-500 leading-none">✕</span>
          </button>

          <div className="min-h-screen flex flex-col relative w-full px-0">
            {/* Header / Hero */}
            <div className="w-full h-[85vh] relative overflow-hidden">
              <img src={selectedProject.image} className="w-full h-full object-cover opacity-50 scale-105" alt={selectedProject.title} />
              {/* Solid Base Overlay */}
              <div className="absolute inset-x-0 bottom-0 h-full bg-gradient-to-t from-[#0F060E] via-[#0F060E]/40 to-transparent" />

              <div className="absolute bottom-20 left-0 w-full px-12 md:px-32">
                <div className="flex items-center flex-wrap gap-4 mb-6 animate-fade-in animate-element">
                  <span className="text-pink-500/80 text-[10px] uppercase tracking-[0.5em] font-bold">Project {selectedProject.id}</span>
                  {selectedProject.role && (
                    <>
                      <span className="text-zinc-500">•</span>
                      <span className="text-zinc-400 text-[10px] uppercase tracking-[0.2em] font-bold">{selectedProject.role}</span>
                    </>
                  )}
                </div>
                <h2 className="text-6xl md:text-9xl font-bold tracking-tight text-white mb-6 leading-tight uppercase animate-element">
                  {selectedProject.title}
                </h2>
                <div className="w-24 h-1.5 bg-pink-500 mb-10 animate-element shadow-[0_0_20px_rgba(236,72,153,0.3)]" />
                <p className="text-white/80 text-2xl font-light tracking-wide max-w-2xl leading-relaxed animate-element">{selectedProject.description}</p>
              </div>
            </div>

            {/* Content Detail Grid */}
            <div className="px-12 md:px-32 py-32 grid grid-cols-1 md:grid-cols-12 gap-20 bg-[#0F060E]">
              <div className="md:col-span-8 space-y-24">
                <div className="space-y-12 animate-element">
                  <h4 className="text-zinc-500/60 text-[9px] uppercase tracking-[0.8em] font-black border-l-2 border-zinc-500/30 pl-6">THE CHALLENGE & SOLUTION</h4>
                  <p className="text-white/80 text-xl leading-relaxed font-light font-outfit whitespace-pre-wrap max-w-4xl">
                    {selectedProject.fullDescription}
                  </p>
                </div>

                <div className="space-y-12 animate-element">
                  <h4 className="text-zinc-500/60 text-[9px] uppercase tracking-[0.8em] font-black border-l-2 border-zinc-500/30 pl-6">THE PROCESS</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {selectedProject.process?.map((step, i) => (
                      <div key={i} className="group p-8 border border-white/5 bg-white/[0.01] hover:bg-white/5 transition-colors">
                        <span className="text-zinc-500/30 font-thin text-3xl mb-4 block">0{i + 1}</span>
                        <p className="text-white/80 font-light text-sm tracking-wide">{step}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="md:col-span-4 space-y-16 animate-element">
                <div className="p-10 border border-white/10 bg-white/[0.02]">
                  <h4 className="text-white text-[10px] uppercase tracking-[0.5em] font-bold mb-8 opacity-40">TECH STACK</h4>
                  <div className="flex flex-wrap gap-3">
                    {selectedProject.stack?.map(tech => (
                      <span key={tech} className="px-5 py-2 border border-white/10 text-[9px] uppercase tracking-[0.2em] font-bold text-zinc-100 hover:border-pink-500/50 transition-colors">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-10">
                  <a
                    href={selectedProject.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-between p-8 bg-pink-500 text-[#0F060E] font-black uppercase tracking-[0.5em] text-[12px] hover:bg-white transition-colors duration-500 group"
                  >
                    View Live Project
                    <span className="text-2xl group-hover:translate-x-3 transition-transform duration-500">→</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        , document.body)}

      {/* Projects Wall Overlay */}
      {isWallOpen && (
        <ProjectsWall
          onClose={() => setIsWallOpen(false)}
          onSelectProject={(project) => {
            setIsWallOpen(false);
            setSelectedProject(project);
          }}
        />
      )}
    </div>
  );
};

export default ProjectGallery;
