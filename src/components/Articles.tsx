import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ArticlesWall from './ArticlesWall';

const ARTICLES_DATA = [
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
    }
];

const Articles: React.FC = () => {
    const [isWallOpen, setIsWallOpen] = useState(false);

    return (
        <div className="pb-24 relative overflow-hidden">
            <div className="container mx-auto px-6 md:px-12">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="mb-24 px-4"
                >
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                        <div>
                            <h2 className="text-lg md:text-2xl font-bold tracking-[0.2em] mb-6 text-zinc-100 uppercase">ARTICLES</h2>
                            <div className="w-24 h-[0.5px] bg-pink-500/20" />
                        </div>
                        <button
                            onClick={() => setIsWallOpen(true)}
                            className="group inline-flex items-center gap-4 text-pink-400 hover:text-white transition-all duration-500 tracking-[0.4em] uppercase text-[10px] font-bold"
                        >
                            <span>View All Writings</span>
                            <div className="w-12 h-[0.5px] bg-pink-500/30 group-hover:w-20 group-hover:bg-white transition-all duration-700" />
                        </button>
                    </div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 relative z-10 w-full">
                    {ARTICLES_DATA.map((article, idx) => (
                        <motion.a
                            key={article.id}
                            href={article.url}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8, delay: idx * 0.2, ease: "easeOut" }}
                            className="group block p-8 md:p-12 relative border border-white/5 bg-white/[0.02] backdrop-blur-sm overflow-hidden hover:bg-white/[0.04] transition-all duration-700"
                        >
                            {/* Animated Border Glow */}
                            <div className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-pink-500/50 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left" />

                            <div className="flex justify-between items-center mb-8">
                                <span className="text-[10px] uppercase tracking-[0.3em] text-pink-500 font-bold">{article.date}</span>
                                <span className="text-[10px] tracking-wide text-zinc-500 font-light">{article.readTime}</span>
                            </div>

                            <h3 className="text-2xl md:text-3xl font-medium tracking-tight text-zinc-100 mb-8 leading-tight group-hover:text-pink-100 transition-colors duration-500 max-w-xs">
                                {article.title}
                            </h3>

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
                        </motion.a>
                    ))}
                </div>
            </div>

            {/* Articles Wall Overlay */}
            {isWallOpen && (
                <ArticlesWall onClose={() => setIsWallOpen(false)} />
            )}
        </div>
    );
};

export default Articles;
