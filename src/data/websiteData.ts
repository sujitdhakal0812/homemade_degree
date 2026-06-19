import { Service, ProcessStep, Project, Testimonial, TechItem, StatItem, FAQItem } from '../types';

export const SERVICES_DATA: Service[] = [
  {
    id: 'custom-software',
    title: 'Custom Software Development',
    description: 'Bespoke enterprise-grade systems engineered with clinical precision to streamline unique operational workflows and scale gracefully.',
    iconName: 'Cpu',
    features: ['Service-Oriented Microservices', 'Legacy System Modernization', 'Custom APIServer Architecture', 'High-throughput Data Processing'],
    color: 'from-cyan-500/20 to-teal-500/20',
  },
  {
    id: 'web-dev',
    title: 'Premium Web Development',
    description: 'Ultra-fast, responsive web interfaces built with modern frameworks that convert standard traffic into dedicated brand advocates.',
    iconName: 'Globe',
    features: ['Next.js & React Architectures', 'Edge-rendered Static Generation', 'E-commerce Platforms', 'SEO-first Typography & Content'],
    color: 'from-teal-500/20 to-emerald-500/20',
  },
  {
    id: 'mobile-dev',
    title: 'Mobile App Engineering',
    description: 'Immersive, native iOS and Android experiences designed with high performance, offline-first status, and rich device integrations.',
    iconName: 'Smartphone',
    features: ['Cross-platform Flutter & React Native', 'Native Swift & Kotlin Modules', 'Biometric & Push Service Pipelines', 'Smart Foreground Processing'],
    color: 'from-indigo-500/20 to-cyan-500/20',
  },
  {
    id: 'ui-ux',
    title: 'Human-Centric UI/UX Design',
    description: 'Meticulous prototyping, typography pairing, and visual assets focusing strictly on user satisfaction, accessibility, and conversion rates.',
    iconName: 'Palette',
    features: ['Interactive High-fidelity Figma Wireframes', 'Multi-user Usability Research', 'Comprehensive Brand Design Guidelines', 'Interactive Micro-animations'],
    color: 'from-amber-500/20 to-rose-500/20',
  },
  {
    id: 'cloud-solutions',
    title: 'Scalable Cloud Architectures',
    description: 'Reliable, highly available Google Cloud and AWS environments supporting zero-downtime releases and massive traffic peaks.',
    iconName: 'Cloud',
    features: ['Terraform Infrastructure as Code', 'Docker & Kubernetes Orchestration', 'CI/CD Automated Deployment', 'Cost-optimization Auditing'],
    color: 'from-sky-500/20 to-blue-500/20',
  },
  {
    id: 'ai-automation',
    title: 'Cognitive AI & Automation',
    description: 'Integrating state-of-the-art Large Language Models and automation agents directly into your products for intelligent task execution.',
    iconName: 'Bot',
    features: ['Gemini API & LLM Integrations', 'RAG (Retrieval-Augmented Generation) Systems', 'Automated Robotic Process flows', 'Predictive Analysis Engines'],
    color: 'from-purple-500/20 to-fuchsia-500/20',
  },
  {
    id: 'it-consulting',
    title: 'Strategic IT Consulting',
    description: 'Technical guidance, technology evaluation, and agile maturity roadmaps helping your executive team make confident tech investments.',
    iconName: 'Users',
    features: ['Vulnerability & Security Risk Assessments', 'Agile Process Transformations', 'SLA & Tech Due Diligence', 'Cloud Migration Scopes'],
    color: 'from-teal-500/20 to-cyan-500/20',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: 1,
    title: 'Discovery & Analytics',
    description: 'We host intensive interactive syncs to deeply map out business logic, user personas, operational hurdles, and absolute project objectives.',
    iconName: 'Search',
  },
  {
    number: 2,
    title: 'Architecture Planning',
    description: 'Crafting robust data schemas, scalable API contracts, high-level technology stacks, and reliable delivery milestone blueprints.',
    iconName: 'Layers',
  },
  {
    number: 3,
    title: 'Visual UX Crafting',
    description: 'Developing polished styling guides, customizable component blocks, and detailed interactive wireframes to validate usability early.',
    iconName: 'Layout',
  },
  {
    number: 4,
    title: 'Agile Development',
    description: 'Writing clean, documented, modular TypeScript codebase backstopped by comprehensive unit testing and immediate peer reviews.',
    iconName: 'Codexml',
  },
  {
    number: 5,
    title: 'Strict Quality Control',
    description: 'Deploying rigorous end-to-end integration, performance load checks, security scans, and platform accessibility optimizations.',
    iconName: 'BadgeCheck',
  },
  {
    number: 6,
    title: 'Launch & Support',
    description: 'Seamless cloud launch backed by automated performance monitoring, immediate safety logs, and persistent SLA maintenance cycles.',
    iconName: 'Rocket',
  },
];

export const PROJECTS_DATA: Project[] = [
  {
    id: 'restaurant-os',
    title: 'Hamro Dining Operations Ecosystem',
    category: 'Cloud POS & Staff Orchestration',
    description: 'A comprehensive, offline-first digital operating system for restaurant hospitality, automating ordering, real-time inventory, and digital invoices.',
    longDescription: 'Collaborating deep with regional food service operators, we designed an ultra-light cloud ecosystem that powers inventory counting, immediate kitchen order tickets (KOT), and precise table maps even in fluctuating internet conditions.',
    achievements: [
      'Empowered 850+ local outlets with seamless tablet checkout',
      'Reduced table turnarounds by 22% with client self-ordering code',
      'Processes over $5M in regional food & beverage operations monthly',
    ],
    imageUrl: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=800',
    techStack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Docker', 'Google Cloud Platform'],
  },
  {
    id: 'sajilo-stay',
    title: 'Smart Sajilo Reservation Network',
    category: 'Smart Hospitality Systems',
    description: 'A cloud-based real estate and boutique hotel ecosystem connecting contactless check-in, dynamic smart key APIs, and payment splits.',
    longDescription: 'We crafted the entire software stack of Sajilo Stay from scratch. This includes a cross-platform mobile booking application, an admin visual controller mapping room statuses, and a gateway integrating localized digital wallets seamlessly.',
    achievements: [
      'Eliminated manual check-in overhead entirely',
      'Increased direct direct bookings by 37% using customized dynamic rate engines',
      'Supported automated multi-room bills split and localized tax report formats',
    ],
    imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800',
    techStack: ['React Native', 'TypeScript', 'Tailwind', 'MongoDB', 'AWS Lambda', 'Auth0'],
  },
  {
    id: 'vidya-lms',
    title: 'Vidya Multi-Tenant Digital Classroom',
    category: 'EdTech Scalability',
    description: 'An AI-enhanced learning administration platform streaming real-time canvas whiteboard tools and auto-grading homework pipelines.',
    longDescription: 'Built to answer remote education needs, Vidya supports virtual classes with low latency, collaborative real-time canvases, custom assignment managers, and an auto-summarization system leveraging LLMs to help students catch up on missed sessions.',
    achievements: [
      'Successfully sustained 50,000+ concurrent active video signals',
      'Integrated AI homework assessment shortening teacher workload by 4 hours daily',
      '99.98% uptime achieved on Kubernetes server auto-scaler',
    ],
    imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800',
    techStack: ['Vite + React', 'WebRTC', 'FastAPI', 'Gemini API', 'PostgreSQL', 'Kubernetes'],
  },
  {
    id: 'kheti-analytics',
    title: 'Kheti Agri-Supply Chain Dashboard',
    category: 'AgriTech Intelligence',
    description: 'Predictive seasonal grain yield visualizers and route optimizations linking mountain smallholders straight to urban food depots.',
    longDescription: 'Homemade Degree delivered Kheti deep supply-chain software enabling farmers to check current depot pricing, book cargo transport in real-time, and get precision soil analytics suggestions through custom automated models.',
    achievements: [
      'Eliminated middling markup boosting smallholder profit margins by 18%',
      'Reduced logistics food wastage by 30% through predictive route-packing algos',
      'Enabled localized voice-to-text inputs in regional dialects for ease of use',
    ],
    imageUrl: 'https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&q=80&w=800',
    techStack: ['Next.js', 'Python', 'PyTorch', 'Docker', 'AWS ECS', 'Leaflet Maps'],
  },
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 't-1',
    name: 'Sanjeev Shrestha',
    role: 'Operations Director',
    company: 'Hamro Tech Group',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    review: 'Homemade Degree came in when our legacy platform was throttling under peak dinner orders. They completely re-architected our web clients and cloud microservices. The offline-first syncing has been a game-changer for Nepalese restaurants where the connection drops frequently. Absolute masters of their craft!',
    rating: 5,
  },
  {
    id: 't-2',
    name: 'Prerna Pyakurel',
    role: 'Co-founder',
    company: 'Sajilo Stay Group',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
    review: 'Their technical execution is matched only by their incredible project design sense. Homemade Degree did not just write code; they partnered in our product brainstorms. The custom room reservation dashboard they built is so simple that our on-premise desk staff needed zero training.',
    rating: 5,
  },
  {
    id: 't-3',
    name: 'Dr. Bishal Adhikari',
    role: 'Academic Chairman',
    company: 'Vidya Education Consortium',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
    review: 'Handling real-time peer-to-peer classroom sessions is a developer nightmare. Honestly, the team at Homemade Degree executed the WebRTC signals with such precision. The automatic lecture summary engine powered by Gemini is a massive value add for our students.',
    rating: 5,
  },
];

export const TECH_STACK: TechItem[] = [
  { name: 'React', category: 'frontend', iconName: 'Atom' },
  { name: 'Next.js', category: 'frontend', iconName: 'Layers' },
  { name: 'Tailwind CSS', category: 'frontend', iconName: 'Flame' },
  { name: 'Vite', category: 'frontend', iconName: 'Zap' },
  { name: 'Node.js', category: 'backend', iconName: 'Server' },
  { name: 'Express / tsx', category: 'backend', iconName: 'Terminal' },
  { name: 'Python', category: 'backend', iconName: 'Code' },
  { name: 'PostgreSQL', category: 'data', iconName: 'Database' },
  { name: 'MongoDB', category: 'data', iconName: 'DatabaseBackup' },
  { name: 'AWS Cloud', category: 'cloud', iconName: 'Cloud' },
  { name: 'Docker Containers', category: 'cloud', iconName: 'Container' },
  { name: 'Gemini AI Integration', category: 'ai', iconName: 'Sparkles' },
];

export const STATS_DATA: StatItem[] = [
  { id: 'projects', label: 'Ecosystems Shipped', value: 142, suffix: '+', description: 'Systems running 24/7 globally' },
  { id: 'clients', label: 'Client Satisfaction', value: 994, suffix: '/1000', description: 'Exceptional retention rates' },
  { id: 'engineers', label: 'Creative Engineers', value: 28, suffix: ' staffers', description: 'Talented designers & coders' },
  { id: 'experience', label: 'Active Years', value: 8, suffix: '+ Years', description: 'Refining software development' },
];

export const FAQ_DATA: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'How does Homemade Degree ensure quality and deadlines on projects?',
    answer: 'We divide all project lifecycles into strict 2-week agile sprints. You will have full access to our staging environment where you can see code compiles and click-through screens improve in real-time. We also run automated testing pipelines on every Git push to secure visual performance.',
    category: 'Process',
  },
  {
    id: 'faq-2',
    question: 'Do you offer ongoing SLA maintenance and system upgrades post-launch?',
    answer: 'Absolutely. We do not just code and disappear. We offer tailor-made SLA support plans with dedicated engineering support hours, 24/7 server monitoring, dependency updates, and seamless feature rollouts as your user base expands.',
    category: 'Support',
  },
  {
    id: 'faq-3',
    question: 'Can you work with our existing in-house technical team?',
    answer: 'Yes! We frequently collaborate as an external expert wing for existing corporate departments. We can embed specialized developers (e.g., Cloud architects, AI integrators, UI visualists) into your Slack, Jira, and GitHub channels seamlessly.',
    category: 'Integration',
  },
  {
    id: 'faq-4',
    question: 'What technologies do you prefer for high-load web systems?',
    answer: 'We default to TypeScript, leveraging React/Next.js on the client, backed by Node.js or Python on fast server runtimes. Services are fully containerized using Docker and orchestrated over AWS or Google Cloud, query paths optimized on Drizzle/PostgreSQL under high loads.',
    category: 'Technology',
  },
];
