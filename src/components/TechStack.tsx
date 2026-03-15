import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';

const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    title: 'Frontend & UI',
    icon: '⚛️',
    skills: [
      { name: 'React Server Components', detail: 'Deep experience with Next.js App Router architectures.' },
      { name: 'React Compiler awareness', detail: 'Forward-looking optimization techniques and functional patterns.' },
      { name: 'TanStack Query / Zustand over Redux in new projects', detail: 'Modern, scalable state and data fetching.' },
      { name: 'TypeScript', detail: 'End-to-end type safety, generic foundations, and strict compilation.' },
      { name: 'Tailwind CSS', detail: 'Building robust, reusable micro-utility design systems.' }
    ]
  },
  {
    id: 'ai',
    title: 'AI & Machine Learning',
    icon: '🤖',
    skills: [
      { name: 'LangChain & Agents', detail: 'Building deterministic orchestrations over LLM capabilities.' },
      { name: 'RAG Pipelines', detail: 'High-accuracy semantic search retrieval from custom datasets.' },
      { name: 'OpenAI APIs', detail: 'Advanced prompt engineering, embeddings mapping, and fine-tuning.' },
      { name: 'Vector Databases', detail: 'Efficient similarity searches for generative memory.' }
    ]
  },
  {
    id: 'backend',
    title: 'Backend & Data',
    icon: '🗄️',
    skills: [
      { name: 'Edge functions + Vercel', detail: 'Deploying for extreme low-latency global execution.' },
      { name: 'Node.js & REST', detail: 'Scalable microservices and monolithic API engineering.' },
      { name: 'GraphQL / Apollo', detail: 'Schema-driven data fetching and complex mutation structures.' },
      { name: 'PostgreSQL / MongoDB', detail: 'Relational data integrity alongside flexible document schemas.' }
    ]
  },
  {
    id: 'security',
    title: 'Security & DevOps',
    icon: '🔐',
    skills: [
      { name: 'Auth & Identity', detail: 'OAuth 2.0 integrations, SSO, and secure JWT-based sessions.' },
      { name: 'API Security', detail: 'Implementation of rate limiting, CORS policies, and sanitization.' },
      { name: 'Docker / Containers', detail: 'Containerization for perfectly replicated deployment environments.' },
      { name: 'CI/CD Automation', detail: 'GitLab / GitHub Actions for zero-downtime automated workflows.' }
    ]
  },
  {
    id: 'testing',
    title: 'Testing & Tools',
    icon: '🛠️',
    skills: [
      { name: 'Jest / RTL', detail: 'Comprehensive unit and specialized component testing coverage.' },
      { name: 'Cursor IDE', detail: 'Leveraging AI-assisted extreme programming environments.' },
      { name: 'Figma / Design Ops', detail: 'Direct translation of high-fidelity vectors to pixel-perfect DOM.' }
    ]
  }
];

const SkillPill: React.FC<{ skill: { name: string, detail: string }, index: number }> = ({ skill, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group relative px-6 py-3 bg-white/[0.02] border border-white/10 rounded-full text-zinc-300 tracking-wide font-light hover:bg-white/[0.05] hover:border-pink-500/30 transition-all duration-300 cursor-default shadow-sm"
    >
      <span className="text-sm font-medium">{skill.name}</span>

      {/* Tooltip for Detail */}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-3 w-64 p-4 bg-zinc-950/90 backdrop-blur-md border border-white/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-50 shadow-2xl">
        <p className="text-xs text-pink-100/80 leading-relaxed font-light">
          {skill.detail}
        </p>
        <div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-l-[6px] border-r-[6px] border-t-[6px] border-l-transparent border-r-transparent border-t-white/10" />
      </div>
    </motion.div>
  );
};

const TechStack: React.FC = () => {
  const [stackCount, setStackCount] = useState<number>(0);
  const [isUserHovering, setIsUserHovering] = useState<boolean>(false);

  const [hasEntered, setHasEntered] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView && !hasEntered) {
      const timer = setTimeout(() => {
        setHasEntered(true);
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [isInView, hasEntered]);

  useEffect(() => {
    if (!hasEntered || isUserHovering) return;

    const interval = setInterval(() => {
      setStackCount((prev) => prev + 1);
    }, 4500); // Slowed down slightly to allow for accordion interaction

    return () => clearInterval(interval);
  }, [hasEntered, isUserHovering]);

  const VISIBLE_COUNT = 4;
  const visibleCards = Array.from({ length: VISIBLE_COUNT }).map((_, i) => {
    const absoluteIndex = stackCount + i;
    const category = SKILL_CATEGORIES[absoluteIndex % SKILL_CATEGORIES.length];
    return {
      category,
      absoluteIndex,
      relIdx: i
    };
  });

  const activeCategoryIndex = stackCount % SKILL_CATEGORIES.length;

  return (
    <div className="bg-[#0F060E] pb-10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-12 px-4">
          <h2 className="text-lg md:text-2xl font-bold tracking-[0.2em] mb-6 text-zinc-100 uppercase">TECH STACK</h2>
          <div className="w-24 h-[0.5px] bg-pink-500/20" />
        </div>

        <div className="flex flex-col md:flex-row gap-16 md:gap-24 items-center md:items-start max-w-6xl mx-auto">

          {/* Left Side: The Stacked Containers */}
          <div
            ref={containerRef}
            className="relative w-full md:w-1/2 h-[400px] md:h-[500px] flex justify-center items-center mt-12 md:mt-0"
            style={{ perspective: '1200px' }}
            onMouseEnter={() => setIsUserHovering(true)}
            onMouseLeave={() => setIsUserHovering(false)}
          >
            <AnimatePresence mode="sync">
              {visibleCards.map(({ category, absoluteIndex, relIdx }) => {
                const yOffset = (relIdx * 50) - 80;
                const isTop = relIdx === 0;
                const isInitialLoad = !hasEntered;
                const initialDelay = isInitialLoad ? (VISIBLE_COUNT - 1 - relIdx) * 0.4 : 0;

                return (
                  <motion.div
                    key={`${category.id}-${absoluteIndex}`}
                    onClick={() => setStackCount(absoluteIndex)}
                    className="absolute w-[240px] md:w-[280px] h-[240px] md:h-[280px] border-[0.5px] backdrop-blur-xl rounded-3xl cursor-pointer flex items-center justify-center overflow-hidden"
                    style={{
                      zIndex: VISIBLE_COUNT - relIdx,
                      transformOrigin: 'center center'
                    }}
                    initial={{
                      rotateX: 60,
                      rotateZ: -45,
                      y: isInitialLoad ? -300 : yOffset + 60,
                      opacity: 0,
                      scale: isInitialLoad ? 1 : 0.8
                    }}
                    animate={{
                      rotateX: 60,
                      rotateZ: -45,
                      y: isInView ? yOffset : -300,
                      opacity: isInView ? 1 : 0,
                      scale: isInView ? (isTop ? 1 : 1 - (relIdx * 0.05)) : 1,
                      backgroundColor: isTop ? 'rgba(236,72,153,0.15)' : 'rgba(255,255,255,0.03)',
                      borderColor: isTop ? 'rgba(236,72,153,0.4)' : 'rgba(255,255,255,0.15)',
                      boxShadow: isTop
                        ? '-20px 20px 50px -10px rgba(236,72,153,0.3)'
                        : '-10px 10px 30px -10px rgba(0,0,0,0.5)',
                      transition: {
                        type: 'spring',
                        stiffness: 200,
                        damping: 25,
                        delay: initialDelay
                      }
                    }}
                    exit={{
                      rotateX: 60,
                      rotateZ: -45,
                      y: -200,
                      x: 100,
                      opacity: 0,
                      scale: 1.1
                    }}
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    whileHover={{
                      y: yOffset - 10,
                      transition: { duration: 0.2 }
                    }}
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br transition-opacity duration-500 ${isTop ? 'from-pink-500/20 to-transparent opacity-100' : 'from-white/10 to-transparent opacity-50'}`} />

                    <div className="flex flex-col items-center justify-center text-center relative z-10 w-full px-6">
                      <span className={`text-lg md:text-2xl font-bold tracking-[0.2em] uppercase transition-colors duration-300 drop-shadow-md ${isTop ? 'text-pink-100' : 'text-zinc-200'}`}>
                        {category.title}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Right Side: Pill Skill Data */}
          <div
            className="w-full md:w-1/2 flex flex-col justify-center min-h-[450px]"
            onMouseEnter={() => setIsUserHovering(true)}
            onMouseLeave={() => setIsUserHovering(false)}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategoryIndex}
                initial={{ opacity: 0, x: 20, filter: 'blur(10px)' }}
                animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, x: -20, filter: 'blur(10px)' }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="w-full"
              >
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-full border border-pink-500/20 bg-pink-500/5 flex items-center justify-center shadow-[0_0_15px_rgba(236,72,153,0.1)]">
                    <span className="text-xl">
                      {SKILL_CATEGORIES[activeCategoryIndex].icon}
                    </span>
                  </div>
                  <div>
                    <h4 className="text-2xl text-white font-medium tracking-wide">{SKILL_CATEGORIES[activeCategoryIndex].title}</h4>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 pt-4">
                  {SKILL_CATEGORIES[activeCategoryIndex].skills.map((skill, i) => (
                    <SkillPill key={skill.name} skill={skill} index={i} />
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </div>
  );
};

export default TechStack;
