
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { createPortal } from 'react-dom';
import CVPage from './CVPage';
const Navbar: React.FC = () => {
  const [isCVOpen, setIsCVOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [isMobileMenuOpen]);

  const navLinks = [
    { name: 'Projects', href: '#projects' },
    { name: 'Tech', href: '#tech' },
    { name: 'Resume', action: 'cv' },
  ];

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, href: string) => {
    e.preventDefault();
    if ((window as any).lenis) {
      (window as any).lenis.scrollTo(href);
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 py-6 md:px-12"
    >
      <a href="/" className="text-xl font-bold tracking-tighter hover-trigger flex items-center">
        <img src="./images/logo.png" alt="Logo" width={150} />
      </a>

      <div className="hidden md:flex gap-8 backdrop-blur-md bg-white/[0.02] border border-white/5 border-0.5 px-6 py-2.5 rounded-full shadow-lg">
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href || '#'}
            onClick={(e) => {
              if (link.action === 'cv') {
                e.preventDefault();
                setIsCVOpen(true);
              } else if (link.href) {
                handleScroll(e, link.href);
              }
            }}
            className="text-[10px] font-light tracking-[0.2em] text-zinc-500 hover:text-white transition-colors duration-300 hover-trigger uppercase cursor-pointer"
          >
            {link.name}
          </a>
        ))}
      </div>

      <div className="hidden md:block">
        <a
          href="#contact"
          onClick={(e) => handleScroll(e, '#contact')}
          className="inline-block px-6 py-2 bg-pink-500/[0.03] text-pink-200/50 text-[10px] font-light tracking-[0.2em] uppercase rounded-full border border-pink-500/10 border-0.5 hover:bg-pink-500/[0.08] hover:scale-105 transition-all hover-trigger shadow-[0_4px_20px_rgba(249,168,212,0.05)] cursor-pointer"
        >
          Hire Me
        </a>
      </div>

      {/* Mobile Menu Toggle */}
      <button
        onClick={() => setIsMobileMenuOpen(true)}
        className="md:hidden flex flex-col justify-center items-center w-10 h-10 bg-white/[0.05] rounded-full border border-white/10"
      >
        <span className="block w-4 h-[1px] bg-white mb-1"></span>
        <span className="block w-4 h-[1px] bg-white"></span>
      </button>

      {/* Mobile Menu Overlay */}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-0 z-[9999] bg-[#0F060E] flex flex-col items-center justify-center"
            >
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="absolute top-8 right-8 text-zinc-100 flex items-center gap-4 px-6 py-3 uppercase tracking-[0.4em] text-[10px] font-bold bg-white/5 border border-white/20 rounded-full"
              >
                Close <span className="text-xl leading-none font-thin">✕</span>
              </button>

              <div className="flex flex-col items-center gap-12">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href || '#'}
                    onClick={(e) => {
                      setIsMobileMenuOpen(false);
                      if (link.action === 'cv') {
                        e.preventDefault();
                        setIsCVOpen(true);
                      } else if (link.href) {
                        setTimeout(() => handleScroll(e, link.href as string), 100);
                      }
                    }}
                    className="text-3xl font-light tracking-widest text-zinc-300 hover:text-white transition-colors uppercase cursor-pointer"
                  >
                    {link.name}
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={(e) => {
                    setIsMobileMenuOpen(false);
                    setTimeout(() => handleScroll(e, '#contact'), 100);
                  }}
                  className="mt-8 px-10 py-4 bg-pink-500/[0.1] text-pink-300 text-sm font-light tracking-[0.4em] uppercase rounded-full border border-pink-500/20"
                >
                  Hire Me
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}

      {/* CV Overlay */}
      {isCVOpen && <CVPage onClose={() => setIsCVOpen(false)} />}
    </motion.nav>
  );
};

export default Navbar;
