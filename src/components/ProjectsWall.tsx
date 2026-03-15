import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { PROJECTS } from '../constants';

interface ProjectsWallProps {
    onClose: () => void;
    onSelectProject: (project: typeof PROJECTS[0]) => void;
}

const ProjectsWall: React.FC<ProjectsWallProps> = ({ onClose, onSelectProject }) => {
    const wallRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        document.body.style.overflow = 'hidden';

        // Quick entrance animation
        gsap.fromTo(wallRef.current,
            { opacity: 0, scale: 0.95 },
            { opacity: 1, scale: 1, duration: 0.6, ease: 'power3.out' }
        );

        // Animate the masonry items
        gsap.fromTo('.masonry-item',
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out', delay: 0.2 }
        );

        return () => {
            document.body.style.overflow = 'unset';
        };
    }, []);

    const handleClose = () => {
        gsap.to(wallRef.current, {
            opacity: 0,
            scale: 0.95,
            duration: 0.4,
            ease: 'power3.in',
            onComplete: onClose
        });
    };

    const heights = ['h-[300px]', 'h-[400px]', 'h-[450px]', 'h-[350px]'];

    return createPortal(
        <div
            ref={wallRef}
            className="fixed inset-0 z-[9000] bg-[#0F060E] overflow-y-auto font-outfit"
            data-lenis-prevent
        >
            <div className="min-h-screen px-6 md:px-16 py-32 relative">
                <button
                    onClick={handleClose}
                    className="fixed top-8 right-8 z-[9001] text-zinc-100 hover:text-white group flex items-center gap-4 px-8 py-4 uppercase tracking-[0.4em] text-[10px] font-bold transition-all bg-[#0F060E]/80 border border-white/20 hover:border-white/40 hover:bg-white/5 rounded-full backdrop-blur-md"
                >
                    <span className="opacity-60 group-hover:opacity-100 transition-opacity">Back</span>
                    <span className="text-xl font-thin group-hover:-translate-x-1 transition-transform duration-500 leading-none">✕</span>
                </button>

                {/* Background Huge Text */}
                <div className="fixed inset-0 pointer-events-none flex items-center justify-center overflow-hidden z-0">
                    <h1 className="text-[15rem] md:text-[25rem] font-black tracking-[-0.05em] leading-[0.8] text-pink-500/10 outline-text font-inter whitespace-nowrap opacity-40">
                        PROJECT WALL
                    </h1>
                </div>
                <div className="mb-12 text-left max-w-[1600px] mx-auto relative z-10 px-4">
                    <h2 className="text-6xl md:text-7xl font-bold tracking-tight text-white mb-4 uppercase">
                        Project Wall
                    </h2>
                </div>
                {/* Masonry Layout */}
                <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6 max-w-[1600px] mx-auto relative z-10 px-4">
                    {PROJECTS.map((project, idx) => (
                        <div
                            key={project.id}
                            className="masonry-item group relative break-inside-avoid overflow-hidden bg-zinc-900 cursor-pointer shadow-2xl shadow-black/50"
                            onClick={() => onSelectProject(project)}
                        >
                            <img
                                src={project.image}
                                alt={project.title}
                                className={`w-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-80 group-hover:opacity-100 ${heights[idx % heights.length]}`}
                            />
                            <div className="absolute inset-0 bg-[#0F060E]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0F060E]/90 via-[#0F060E]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                                <span className="text-pink-500 text-[10px] uppercase font-bold tracking-[0.3em] mb-3">{project.description.includes('→') ? project.description.split('→')[0].trim() : project.category}</span>
                                <h3 className="text-white text-2xl md:text-4xl font-bold leading-tight">{project.title}</h3>
                            </div>
                        </div>
                    ))}
                </div>

                <style>{`
                    .outline-text {
                        -webkit-text-stroke: 1px rgba(217, 145, 186, 0.2);
                        color: transparent;
                    }
                `}</style>
            </div>
        </div>,
        document.body
    );
};

export default ProjectsWall;
