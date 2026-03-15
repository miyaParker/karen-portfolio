import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';

interface CVPageProps {
    onClose: () => void;
}

const CVPage: React.FC<CVPageProps> = ({ onClose }) => {
    const wallRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        document.body.style.overflow = 'hidden';

        // Entrance animation
        gsap.fromTo(wallRef.current,
            { opacity: 0, scale: 0.95 },
            { opacity: 1, scale: 1, duration: 0.6, ease: 'power3.out' }
        );

        // Animate the CV sections
        gsap.fromTo('.cv-section',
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
                    <h1 className="text-[15rem] md:text-[25rem] font-black tracking-[-0.05em] leading-[0.8] text-pink-500/10 outline-text font-inter whitespace-nowrap opacity-40">
                        RESUME
                    </h1>
                </div>

                <div className="max-w-4xl mx-auto relative z-10 px-4">
                    {/* Header */}
                    <div className="cv-section mb-20 text-center md:text-left">
                        <h2 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 uppercase">
                            Karen Ziboh
                        </h2>
                        <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-pink-400 text-[10px] md:text-xs uppercase tracking-[0.3em] font-bold">
                            <span>Senior Frontend Engineer (AI & Architecture Focus)</span>
                        </div>
                    </div>

                    {/* Professional Summary */}
                    <div className="cv-section mb-16 p-8 md:p-12 border border-white/10 bg-white/[0.02] backdrop-blur-sm rounded-3xl">
                        <h3 className="text-sm text-pink-500 uppercase tracking-[0.3em] font-bold mb-6">Professional Summary</h3>
                        <p className="text-zinc-300 text-lg font-light leading-relaxed mb-8">
                            Senior Frontend Engineer with 5+ years of experience designing and scaling enterprise-grade applications using React, Next.js, and TypeScript. Proven track record of leading frontend modernization and AI-driven solutions. Skilled in cloud-native development, secure authentication, and cross-functional leadership, with expertise spanning fintech, enterprise SaaS, and generative AI.
                        </p>
                        <div className="space-y-5">
                            <div className="flex items-start gap-4">
                                <span className="text-pink-500 mt-1.5 text-xl leading-none">✦</span>
                                <p className="text-white text-xl md:text-2xl font-medium tracking-wide leading-snug">Reduced legal document drafting time by <span className="text-pink-400">50%</span> via custom LangChain RAG pipelines.</p>
                            </div>
                            <div className="flex items-start gap-4">
                                <span className="text-pink-500 mt-1.5 text-xl leading-none">✦</span>
                                <p className="text-white text-xl md:text-2xl font-medium tracking-wide leading-snug">Cut HR screening time from 15 days to <span className="text-pink-400">5 days</span> using automated vector-based matching.</p>
                            </div>
                            <div className="flex items-start gap-4">
                                <span className="text-pink-500 mt-1.5 text-xl leading-none">✦</span>
                                <p className="text-white text-xl md:text-2xl font-medium tracking-wide leading-snug">Shortened enterprise sales cycles by <span className="text-pink-400">35%</span> with real-time decision-support AI tools.</p>
                            </div>
                        </div>
                    </div>

                    {/* Core Competencies */}
                    <div className="cv-section mb-16">
                        <h3 className="text-sm text-pink-500 uppercase tracking-[0.3em] font-bold mb-8 pl-4 border-l-2 border-pink-500/50">Core Competencies</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {[
                                { title: "Technical Skills", skills: "React 18+ | Next.js | TypeScript | JavaScript ES6+ | Redux Toolkit | HTML5 | CSS3 | SCSS | Tailwind CSS | Node.js | RESTful APIs | GraphQL | PostgreSQL | MongoDB | Chart.js | Interactive Dashboards" },
                                { title: "AI & Machine Learning", skills: "LangChain | OpenAI APIs | Retrieval-Augmented Generation (RAG) | Prompt Engineering | Vector Databases" },
                                { title: "Security & DevOps", skills: "OAuth 2.0 | JWT | MFA | Secure API Architecture | AWS | Secure Docker Containerization" },
                                { title: "Testing & Optimization", skills: "Jest | React Testing Library | Lazy Loading | Code Splitting | Accessibility (WCAG 2.1)" },
                                { title: "Software & Tools", skills: "Git | GitHub | Vite | Webpack | Babel | ESLint | Prettier | Figma | Cursor IDE | Bolt IDE" },
                                { title: "Soft Skills", skills: "Technical Leadership & Mentorship | Cross-Functional Collaboration | Problem-Solving" }
                            ].map((group, idx) => (
                                <div key={idx} className="p-6 border border-white/5 bg-white/[0.015] rounded-2xl hover:bg-white/[0.03] transition-colors overflow-hidden">
                                    <h4 className="text-white text-sm font-medium mb-4 tracking-wide">{group.title}</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {group.skills.split(' | ').map((skill) => (
                                            <span
                                                key={skill}
                                                className="px-2.5 py-1 text-[10px] font-light tracking-wide text-zinc-300 bg-white/[0.04] border border-white/[0.06] rounded-full whitespace-nowrap"
                                            >
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Professional Experience */}
                    <div className="cv-section mb-16">
                        <h3 className="text-sm text-pink-500 uppercase tracking-[0.3em] font-bold mb-8 pl-4 border-l-2 border-pink-500/50">Professional Experience</h3>

                        <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
                            {[
                                {
                                    role: "Frontend Engineer & Technical Lead",
                                    company: "Co-Creation Hub (CcHUB)",
                                    location: "Lagos | Rwanda | Kenya | Namibia | UK",
                                    date: "Jan 2023 – Present",
                                    achievements: [
                                        "Led the localization and optimization of 50 startup products under the Bill & Melinda Gates X Edo Innovates Program, achieving an 80% success rate.",
                                        "Automated Secure CI/CD pipelines with GitLab CI/CD and integrated test suites, reducing release times and cutting production bugs by 70%.",
                                        "Mentored 4+ engineers, implementing best practices in performance optimization and code quality, resulting in consistently achieving top performance scores across products."
                                    ]
                                },
                                {
                                    role: "Freelance AI Frontend Engineer",
                                    company: "Remote",
                                    location: "Global",
                                    date: "Jan 2023 – Present",
                                    achievements: [
                                        "Built Digicred AI Platform integrating LangChain + GPT-4 RAG pipelines, automating document drafting for 10,000+ monthly legal documents and reducing manual effort by 50%.",
                                        "Developed ElevateHR AI recruitment system with automated resume parsing and Job Description matching, cutting HR screening time from 15 days to 5 days.",
                                        "Delivered Brevet AI Sales Assistant, a research engine used by 5+ US companies, that boosted conversion rates and shortened sales cycles by 35%."
                                    ]
                                },
                                {
                                    role: "Full Stack Engineer",
                                    company: "Institute for Development Impact (I4DI)",
                                    location: "Washington DC, US",
                                    date: "Feb 2022 – Dec 2022",
                                    achievements: [
                                        "Built and implemented a recommender system leveraging 30,000+ USAID publication records, improving decision-making efficiency for the Program Management team.",
                                        "Built interactive React dashboards with D3.js and Chart.js, enabling project managers in 6 countries in the Western Balkans to visualize COVID-19 impact metrics in real time.",
                                        "Contributed to the development of Zen-O, a program management solution for MERL social impact projects, improving project tracking and evaluation using Spring Boot and JavaScript."
                                    ]
                                },
                                {
                                    role: "Frontend Engineer",
                                    company: "Novustack",
                                    location: "Boston, US",
                                    date: "Mar 2021 – Feb 2022",
                                    achievements: [
                                        "Contributed to the development of a talent management portal, handling 300+ trained applicant records and implementing matching logic based on skills and sector preferences.",
                                        "Introduced automated testing with Jest + React Testing Library, and containerized applications with Docker, lowering production defects by 60% and cutting deployment failures by 40%."
                                    ]
                                }
                            ].map((job, idx) => (
                                <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                                    <div className="flex items-center justify-center w-10 h-10 rounded-full border border-pink-500/20 bg-[#0F060E] text-pink-500 group-hover:bg-pink-500/10 group-hover:border-pink-500/50 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                                        <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
                                    </div>
                                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] p-6 bg-white/[0.015] border border-white/5 rounded-2xl hover:bg-white/[0.03] transition-colors">
                                        <div className="flex flex-col mb-4">
                                            <span className="text-pink-500/80 text-[10px] uppercase font-bold tracking-[0.2em] mb-2">{job.date}</span>
                                            <h4 className="text-white text-lg font-bold tracking-wide">{job.role}</h4>
                                            <span className="text-zinc-400 text-sm font-light">{job.company}</span>
                                        </div>
                                        <ul className="space-y-3">
                                            {job.achievements.map((item, i) => (
                                                <li key={i} className="text-zinc-300 text-xs font-light leading-relaxed pl-4 relative">
                                                    <span className="absolute left-0 top-1.5 w-1 h-1 bg-pink-500/50 rounded-full"></span>
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Education & Certs */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 cv-section">
                        <div className="p-8 border border-white/5 bg-white/[0.015] rounded-3xl">
                            <h3 className="text-sm text-pink-500 uppercase tracking-[0.3em] font-bold mb-6">Education</h3>
                            <div className="space-y-2">
                                <span className="text-white text-lg font-medium block">BSc – Computer Science</span>
                                <span className="text-zinc-400 font-light block">Yaba College of Technology</span>
                                <span className="text-pink-500/70 text-[10px] uppercase tracking-[0.2em] font-bold mt-2 block">2018</span>
                            </div>
                        </div>

                        <div className="p-8 border border-white/5 bg-white/[0.015] rounded-3xl flex items-center">
                            <div>
                                <h3 className="text-sm text-pink-500 uppercase tracking-[0.3em] font-bold mb-6">Certifications</h3>
                                <div className="space-y-2">
                                    <span className="text-white text-lg font-medium block">AWS Certified Developer Associate</span>
                                    <span className="text-pink-500/70 text-[10px] uppercase tracking-[0.2em] font-bold block">In view</span>
                                </div>
                            </div>
                        </div>
                    </div>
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

export default CVPage;
