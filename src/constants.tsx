
import { Project, Experience, TechItem } from '../types';

export const PROJECTS: Project[] = [
  {
    id: '01',
    title: 'Digicred AI',
    category: 'AI Tooling • Document Automation',
    image: '/images/infradocs.jpg',
    year: '2024',
    description: 'LangChain + GPT-4 RAG → 50% reduction in legal doc drafting for 10k+ monthly docs.',
    fullDescription: 'Digicred acts as a deep-dive architectural case study in scaling generative workflows. Instead of relying on naive, single-shot OpenAI wrapper calls which are prone to hallucination and timeout on massive prompts, we implemented a sophisticated conversational flow utilizing LangChain combined with a dedicated Pinecone Vector Database. \n\nBy chunking and embedding massive thousands-page long legal lexicons, the application only retrieves hyper-relevant context windows just-in-time for the GPT-4 inference step (Retrieval-Augmented Generation). \n\nThis deliberate architectural decision resulted in zero-hallucination document drafting and massively reduced token consumption overhead. Furthermore, by heavily memoizing React tree computations and leveraging React Server Components, the bundle footprint was slashed by 40%, ensuring fluid experiences even for legacy enterprise devices.',
    stack: ['React', 'TypeScript', 'LangChain', 'Pinecone Vector DB', 'Node.js', 'Next.js RSC'],
    role: 'Freelance AI Frontend Engineer',
    process: [
      'Architected semantic vector search pipelines prioritizing precision context retrieval over simple monolithic token window injections.',
      'Constructed a deterministic RAG (Retrieval-Augmented Generation) layer ensuring zero-hallucination compliance strictly required for legal documents.',
    ],
    liveLink: 'https://digicred.netlify.app/'
  },
  {
    id: '02',
    title: 'ElevateHR AI',
    category: 'AI Ecosystem • Talent Management',
    image: '/images/cp-compass.png',
    year: '2024',
    description: 'Automated semantic parsing & Job Description matching → Cut HR screening time from 15 days to 5 days.',
    fullDescription: 'ElevateHR AI transforms traditional hiring bottlenecks into accelerated intelligent pipelines, utilizing vector embeddings and robust mapping software to autonomously route candidate credentials directly to matched corporate mandates.',
    stack: ['React', 'Node.js', 'Vector DB', 'Supabase', 'Redux Toolkit'],
    role: 'Freelance AI Frontend Engineer',
    process: [
      'Development of real-time screening analytics dashboards.',
      'SaaS application for HR professionals.',
    ],
    liveLink: 'https://dashboard.elevatehr.ai'
  },
  {
    id: '03',
    title: 'Brevet AI Sales Assistant',
    category: 'Enterprise AI • Sales',
    image: '/images/gensp.jpg',
    year: '2024',
    description: 'Intelligence engine scaled for 5+ US orgs → Boosted conversion rates & shortened sales cycles by 35%.',
    fullDescription: 'Developed under intense rapid prototyping, Brevet AI acts as a sophisticated co-pilot for high-ticket sales reps, instantaneously providing contextually relevant answers to volatile pipeline metrics gathered directly from client CRMs during live calls.',
    stack: ['React', 'Next.js', 'OpenAI', 'Supabase', 'Framer Motion'],
    role: 'Freelance AI Frontend Engineer',
    process: [
      'Built a React chat interface handling vast semantic response sets.',
    ],
    liveLink: 'https://app.gensp.ai/'
  },
  // {
  //   id: '04',
  //   title: 'USAID Recommender System',
  //   category: 'Data Engineering • Real-Time Dashboards',
  //   image: '/images/cpm.png',
  //   year: '2024',
  //   description: 'D3.js + PostgreSQL visualization parsing 30k+ records → Real-time metrics tracking COVID-19 impact across 6 Western Balkan countries.',
  //   fullDescription: 'A heavy interactive dashboard visualization interface orchestrating over 30,000 unique USAID global publication records. The system actively models real-time social impact metrics over intricate map plotting APIs directly for centralized program management authorities.',
  //   stack: ['React', 'D3.js', 'Chart.js', 'PostgreSQL', 'Tailwind CSS'],
  //   role: 'Full Stack Engineer',
  //   process: [
  //     'Database schema engineering for high throughput queries.',
  //     'Robust Chart.js / D3.js visualization rendering logic.',
  //     'Geospatial plotting optimization across 6 distinct nation states.',
  //     'Aggregating live performance data into localized dashboard instances.'
  //   ],
  //   liveLink: '#'
  // },
  {
    id: '05',
    title: 'CEP Project',
    category: 'Digital Experience • Software Engineering',
    image: '/images/cep.png',
    year: '2024',
    description: 'A comprehensive digital experience and infrastructure.',
    fullDescription: 'CEP focuses on delivering seamless interactions and high-quality digital environments. It combines thoughtful aesthetics with robust technical foundations.',
    stack: ['React', 'Next.js', 'Tailwind CSS'],
    role: 'Frontend Engineer & Technical Lead',
    process: [
      'Initial concept and wireframing.',
      'Developing structural components.',
      'Integration of interactive UI elements.',
      'Platform deployment and testing.'
    ],
    liveLink: '#'
  },
  {
    id: '06',
    title: 'AI Proposal Assistant',
    category: 'AI Tooling • Workflow Automation',
    image: '/images/ai-proposal-asst.png',
    year: '2024',
    description: 'An AI-powered assistant for generating comprehensive business proposals.',
    fullDescription: 'The AI Proposal Assistant accelerates the sales pipeline by generating tailored proposal documents, leveraging contextual data and fine-tuned models.',
    stack: ['React', 'Node.js', 'OpenAI'],
    role: 'Frontend Engineer & Technical Lead',
    process: [
      'Requirements gathering and workflow analysis.',
      'Integration of language models with custom prompt engineering.',
      'Development of intuitive document generation interface.',
      'Refining document export formatting and templating.'
    ],
    liveLink: 'https://proposal-ai.cchub.info/'
  },
  {
    id: '07',
    title: 'Blackaion Platform',
    category: 'Finance • Digital Experience',
    image: '/images/blackaion.png',
    year: '2024',
    description: 'A modern platform enhancing user digital interactions.',
    fullDescription: 'The Blackaion Platform integrates aesthetic digital elements with robust functionality for dynamic user experiences.',
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
    role: 'Frontend Engineer & Technical Lead',
    process: [
      'Visual ideation and brand alignment.',
      'Component-based architecture design.',
      'Full-stack development and integrations.',
      'Quality assurance and user testing.'
    ],
    liveLink: 'https://blackaion.com'
  },
  {
    id: '08',
    title: 'AG Asset Co',
    category: 'Finance • Corporate Identity',
    image: '/images/agassetco.png',
    year: '2024',
    description: 'Corporate website for asset management and financial consulting.',
    fullDescription: 'AG Asset Co provides a professional digital presence for a modern asset management firm, featuring polished design and clear information architecture.',
    stack: ['React', 'Next.js', 'Tailwind CSS'],
    role: 'Frontend Engineer & Technical Lead',
    process: [
      'Visual ideation and brand alignment.',
      'Component-based architecture design.',
      'Interface deployment and review.'
    ],
    liveLink: 'https://agassetco.netlify.app/'
  },
  {
    id: '09',
    title: 'SwapStation Mobility',
    category: 'E-Mobility • Clean Energy',
    image: '/images/ssm.png',
    year: '2024',
    description: 'A dedicated platform for battery swapping and sustainable mobility.',
    fullDescription: 'SwapStation Mobility accelerates the transition to electric vehicles by providing an intuitive platform for battery swapping networks and EV infrastructure management.',
    stack: ['React', 'Next.js', 'Tailwind CSS'],
    role: 'Frontend Engineer & Technical Lead',
    process: [
      'Prototype design for mobility services.',
      'Responsive platform development.'
    ],
    liveLink: 'https://www.swapstationmobility.com/'
  },
  {
    id: '10',
    title: 'Relearn.ng',
    category: 'EdTech • E-Learning',
    image: '/images/relearn.ng.jpg',
    year: '2024',
    description: 'An interactive learning platform for students and educators.',
    fullDescription: 'Relearn.ng empowers learners and educators by providing an engaging, robust, and accessible platform for digital education and skill development.',
    stack: ['React', 'Next.js', 'Tailwind CSS'],
    role: 'Frontend Engineer & Technical Lead',
    process: [
      'Platform architecture and wireframing.',
      'Component-based interface development.',
      'Educational tools integration and testing.'
    ],
    liveLink: 'https://relearn.ng'
  },
  {
    id: '11',
    title: 'GreenTech Database',
    category: 'Ecology • Data Platform',
    image: '/images/greentech.jpg',
    year: '2024',
    description: 'A comprehensive database platform for green technology initiatives across Africa.',
    fullDescription: 'GreenTech Database connects innovators and investors by providing a centralized, searchable digital directory. It empowers the growth and tracking of ecological technology projects and sustainable infrastructure across the continent.',
    stack: ['React', 'Next.js', 'Tailwind CSS'],
    role: 'Frontend Engineer & Technical Lead',
    process: [
      'Data modeling and search optimization.',
      'Directory platform UI development.',
    ],
    liveLink: 'https://greentechdatabase.africa/'
  },
  {
    id: '12',
    title: 'Digicred',
    category: 'AI Tooling • Content Automation',
    image: '/images/infradocs.jpg',
    year: '2024',
    description: 'A platform designed for businesses to automatically generate client-facing documents using AI.',
    fullDescription: 'Digicred is an AI Document Generation Platform that reduces manual document generation workload by 70%. It enables dynamic template reuse across client accounts and is used across 10+ enterprise clients managing 1,000+ document sessions monthly.',
    stack: ['React', 'TypeScript', 'LangChain', 'OpenAI API', 'Node.js', 'WebSockets', 'JWT', 'CSS Modules'],
    role: 'Freelance AI Frontend Engineer',
    process: [
      'Designed and built frontend with modular document templating components.',
      'Integrated LangChain-powered RAG system with OpenAI APIs.',
      'Implemented version control, document preview, and export features (PDF, DOCX).',
      'Added real-time sync with backend using WebSockets and JWT-based auth.'
    ],
    liveLink: 'https://digicred.netlify.app/'
  },
  {
    id: '13',
    title: 'CVIA Platform',
    category: 'Arts & Culture • Data Indexing',
    image: '/images/cvia.jpg',
    year: '2024',
    description: 'A potent tool offering insights into arts, culture, and creative enterprise support across 12 African cities.',
    fullDescription: 'The Creative Vibrancy Index for Africa (CVIA) was developed for the Creative Economy Practice of Co-creation Hub in Partnership with Africa No Filter and the British Council. It features a Performance Map, Exclusive Rankings Pages, and a comprehensive Arts, Culture and Creative Industries Database.',
    stack: ['React', 'Next.js', 'Tailwind CSS', 'Mapbox'],
    role: 'Frontend Engineer & Technical Lead',
    process: [
      'Developed a Performance Map indexing 12 African cities across 22 indicators.',
      'Created Exclusive Rankings Pages with comparative data views and intricate breakdowns.',
      'Curated an Arts, Culture and Creative Industries Database for cultural establishments.'
    ],
    liveLink: 'https://www.creativevibrancyindex.africa/en-US?id=reports'
  },
  {
    id: '15',
    title: 'DPI AI',
    category: 'AI Platform • Digital Public Infrastructure',
    image: '/images/dpi-ai.jpg',
    year: '2024',
    description: 'An AI-powered platform for Digital Public Infrastructure.',
    fullDescription: 'DPI AI focuses on advancing digital public infrastructure across Africa using modern AI tools and robust scalable frameworks.',
    stack: ['React', 'Next.js', 'Tailwind CSS'],
    role: 'Frontend Engineer & Technical Lead',
    process: [
      'Platform architecture and design.',
    ],
    liveLink: 'https://dpi-ai.cchub.africa/'
  }
];

export const TECH_STACK: TechItem[] = [
  { name: 'React', level: 'Expert', icon: '⚛️' },
  { name: 'TypeScript', level: 'Expert', icon: 'TS' },
  { name: 'GSAP', level: 'Advanced', icon: '🪄' },
  { name: 'Tailwind', level: 'Expert', icon: '🌊' },
  { name: 'Three.js', level: 'Intermediate', icon: '🧊' },
  { name: 'Figma', level: 'Expert', icon: '🎨' },
];

export const metadataObj = {
  title: 'Karen Ziboh — Senior Frontend Engineer',
  description:
    'Senior Frontend Engineer specialising in React, Next.js & AI integration (LangChain RAG pipelines). Scaled 50+ products, cut manual effort 50%+, bugs 70%. Open to remote opportunities.',
  keywords: [
    'Frontend Engineer',
    'React Developer',
    'Next.js',
    'AI Integration',
    'LangChain',
    'TypeScript',
    'Remote',
  ],
  authors: [{ name: 'Karen Ziboh', url: 'https://karenziboh.dev' }],
  metadataBase: new URL('https://karenziboh.dev'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://karenziboh.dev',
    title: 'Karen Ziboh — Senior Frontend Engineer',
    description:
      'Senior Frontend Engineer specialising in React, Next.js & AI integration.',
    siteName: 'Karen Ziboh Portfolio',
    images: [{ url: '/images/Home.png', width: 1200, height: 630, alt: 'Karen Ziboh Portfolio' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Karen Ziboh — Senior Frontend Engineer',
    description:
      'Senior Frontend Engineer specialising in React, Next.js & AI integration.',
    images: ['/images/Home.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};
export const viewportObj = {
  themeColor: '#0F060E',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
} as const;
