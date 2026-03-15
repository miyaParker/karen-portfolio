import React, { useState } from 'react';
import ArticlesWall from './ArticlesWall';

const Contact: React.FC = () => {
  const [isWallOpen, setIsWallOpen] = useState(false);

  return (
    <footer id="contact" className="py-24 md:py-16 px-4 md:px-8 bg-black flex flex-col items-center">
      <div className="max-w-5xl w-full mx-auto bg-white/3 backdrop-blur-sm rounded-[2.5rem] p-8 md:p-16 flex flex-col justify-center min-h-[50vh] border border-pink-500/20 relative overflow-hidden mb-24">
        <div className="flex-grow flex flex-col justify-center items-center text-center max-w-5xl mx-auto space-y-6 pt-8 relative z-10">
          <h2 className="text-4xl md:text-6xl font-medium tracking-tight text-white mb-4">
            Ready to collaborate?
          </h2>
          <p className="text-pink-200/80 text-lg md:text-xl font-light tracking-wide mb-8">
            Open to senior frontend / AI-frontend roles — remote preferred
          </p>
          <div className="flex flex-col items-center gap-8 mb-16">
            <a
              href="https://calendly.com/karenziboh/chat"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-pink-500/[0.05] text-pink-200 text-sm font-light tracking-[0.2em] uppercase rounded-full border border-pink-500/30 hover:bg-pink-500/[0.15] transition-all hover-trigger shadow-[0_0_20px_rgba(236,72,153,0.15)]"
            >
              Book a Call with Karen
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-5xl w-full flex flex-col md:flex-row justify-between items-start gap-16 md:gap-0 font-outfit">
        {/* Left Side: Brand & Status */}
        <div className="flex flex-col gap-4">
          <h3 className="text-3xl md:text-4xl font-black tracking-tight text-white uppercase">KAREN ZIBOH</h3>
          <p className="text-zinc-300 font-light text-sm tracking-wide max-w-xs leading-relaxed">
            Senior Frontend Engineer bridging product engineering and AI integration.
          </p>
          <div className="flex items-center gap-3 mt-4">
            <svg className="w-3.5 h-3.5 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-zinc-500">Lagos, Nigeria</span>
          </div>
        </div>

        {/* Right Side: Links */}
        <div className="flex gap-16 md:gap-24">
          <div className="flex flex-col gap-5">
            <span className="text-zinc-600 text-[10px] uppercase font-bold tracking-[0.3em] mb-2 border-b border-zinc-800 pb-4">Socials & Contact</span>
            <a href="mailto:hello@karenziboh.dev" className="text-sm font-light text-zinc-300 hover:text-pink-400 transition-colors tracking-wide inline-flex items-center hover:translate-x-1 duration-300">Email</a>
            <a href="https://www.linkedin.com/in/karen-ziboh/" target="_blank" rel="noopener noreferrer" className="text-sm font-light text-zinc-300 hover:text-pink-400 transition-colors tracking-wide inline-flex items-center hover:translate-x-1 duration-300">LinkedIn</a>
            <a href="#" className="text-sm font-light text-zinc-300 hover:text-pink-400 transition-colors tracking-wide inline-flex items-center hover:translate-x-1 duration-300">Twitter</a>
          </div>
          <div className="flex flex-col gap-5">
            <span className="text-zinc-600 text-[10px] uppercase font-bold tracking-[0.3em] mb-2 border-b border-zinc-800 pb-4">Explore</span>
            <button
              onClick={() => setIsWallOpen(true)}
              className="text-sm font-light text-zinc-300 hover:text-pink-400 transition-colors tracking-wide text-left inline-flex items-center hover:translate-x-1 duration-300"
            >
              Writings
            </button>
            <a href="https://calendly.com/karenziboh/chat" target="_blank" rel="noopener noreferrer" className="text-sm font-light text-zinc-300 hover:text-pink-400 transition-colors tracking-wide inline-flex items-center hover:translate-x-1 duration-300">Book a Call</a>
          </div>
        </div>
      </div>

      <div className="max-w-5xl w-full flex flex-col md:flex-row justify-between items-center text-[10px] font-bold text-zinc-700 tracking-[0.3em] uppercase pt-12 mt-16 border-t border-white/5 mb-8 font-outfit">
        <span>© 2026 KAREN ZIBOH</span>
        <span className="mt-6 md:mt-0 flex gap-4 items-center">
        </span>
      </div>

      {isWallOpen && <ArticlesWall onClose={() => setIsWallOpen(false)} />}
    </footer>
  );
};

export default Contact;
