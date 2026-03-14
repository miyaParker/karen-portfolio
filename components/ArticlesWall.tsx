import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';

export const ALL_ARTICLES = [
    {
        id: 1,
        title: 'The Future of Web Interfaces',
        date: 'Oct 12, 2024',
        readTime: '5 min read',
        tags: ['Design', 'UX'],
        url: '#',
    },
    {
        id: 2,
        title: 'Building High-Performance React Apps in 2025',
        date: 'Nov 04, 2024',
        readTime: '8 min read',
        tags: ['Development', 'React'],
        url: '#',
    },
    {
        id: 3,
        title: 'Minimalism in Modern Microinteractions',
        date: 'Jan 15, 2025',
        readTime: '4 min read',
        tags: ['Animation', 'UI'],
        url: '#',
    },
    {
        id: 4,
        title: 'Server Components: A Complete Guide',
        date: 'Feb 22, 2025',
        readTime: '12 min read',
        tags: ['React', 'Architecture'],
        url: '#',
    },
    {
        id: 5,
        title: 'Designing with Purpose: Accessible Colors',
        date: 'Mar 01, 2025',
        readTime: '6 min read',
        tags: ['Design', 'Accessibility'],
        url: '#',
    },
    {
        id: 6,
        title: 'Advanced Framer Motion Techniques',
        date: 'Mar 10, 2025',
        readTime: '10 min read',
        tags: ['Animation', 'Frontend'],
        url: '#',
    }
];

interface ArticlesWallProps {
    onClose: () => void;
}

const ArticlesWall: React.FC<ArticlesWallProps> = ({ onClose }) => {
    const wallRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        document.body.style.overflow = 'hidden';

        // Entrance animation
        gsap.fromTo(wallRef.current,
            { opacity: 0, scale: 0.95 },
            { opacity: 1, scale: 1, duration: 0.6, ease: 'power3.out' }
        );

        // Animate the cards
        gsap.fromTo('.article-wall-item',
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
                    <h1 className="text-[12rem] md:text-[20rem] font-black tracking-[-0.05em] leading-[0.8] text-pink-500/10 outline-text font-inter whitespace-nowrap opacity-40">
                        ALL WRITINGS
                    </h1>
                </div>

                <div className="mb-12 text-left max-w-[1600px] mx-auto relative z-10 px-4">
                    <h2 className="text-6xl md:text-7xl font-bold tracking-tight text-white mb-4 uppercase">
                        All Writings
                    </h2>
                </div>

                {/* Articles Grid Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-[1600px] mx-auto relative z-10 px-4">
                    {ALL_ARTICLES.map((article) => (
                        <a
                            key={article.id}
                            href={article.url}
                            className="article-wall-item group block p-8 md:p-12 relative border border-white/5 bg-white/[0.02] backdrop-blur-sm overflow-hidden hover:bg-white/[0.04] transition-all duration-700 h-[400px] flex flex-col justify-between"
                        >
                            {/* Animated Border Glow */}
                            <div className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-pink-500/50 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left" />

                            <div>
                                <div className="flex justify-between items-center mb-10">
                                    <span className="text-[10px] uppercase tracking-[0.3em] text-pink-500 font-bold">{article.date}</span>
                                    <span className="text-[10px] tracking-wide text-zinc-500 font-light">{article.readTime}</span>
                                </div>

                                <h3 className="text-2xl md:text-4xl font-medium tracking-tight text-zinc-100 mb-8 leading-tight group-hover:text-pink-100 transition-colors duration-500 max-w-sm">
                                    {article.title}
                                </h3>
                            </div>

                            <div className="mt-auto flex justify-between items-end pt-8 border-t border-white/5 group-hover:border-white/10 transition-colors duration-500">
                                <div className="flex gap-4">
                                    {article.tags.map(tag => (
                                        <span key={tag} className="text-[9px] uppercase tracking-[0.3em] font-light text-zinc-400">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-pink-500 group-hover:border-pink-500 transition-all duration-500 overflow-hidden">
                                    <span className="text-zinc-500 group-hover:text-[#0F060E] group-hover:-rotate-45 transition-all duration-700">→</span>
                                </div>
                            </div>
                        </a>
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

export default ArticlesWall;
