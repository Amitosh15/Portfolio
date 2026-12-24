export interface ExperienceItem {
  id: string
  role: string
  company: string
  period: string
  badge: string
  projectTitle: string
  outcome: string
  responsibilities: string[]
  tech: string[]
  accent: 'mint' | 'amber' | 'sky'
}

export interface ProjectItem {
  id: string
  title: string
  subtitle: string
  category: 'Full-Stack & AI' | 'Backend & Security' | 'Frontend & Admin'
  period: string
  company: string
  summary: string
  impactMetrics: { label: string; value: string }[]
  highlights: string[]
  architecture: string[]
  tech: string[]
  mockupType: 'ai-booking' | 'grocery-rbac' | 'fashion-admin'
  accent: 'mint' | 'amber' | 'sky'
}

export interface SkillGroup {
  id: 'frontend' | 'backend' | 'ai' | 'devops'
  title: string
  shortLabel: string
  description: string
  accent: 'mint' | 'amber' | 'sky' | 'emerald'
  items: { name: string; tag: string }[]
}

export const PROFILE = {
  name: 'Amitosh Kashyap',
  firstName: 'Amitosh',
  lastName: 'Kashyap',
  initials: 'AK',
  role: 'Full-Stack Developer',
  rotatingRoles: [
    'Full-Stack Developer',
    'AI Agent Engineer',
    'MERN & FastAPI Architect',
    'CI/CD & Cloud Builder',
  ],
  location: 'Kota, India',
  email: 'amitoshkashyap@gmail.com',
  phone: '+91 7023377737',
  phoneHref: 'tel:+917023377737',
  linkedinUrl: 'https://www.linkedin.com/in/amitosh-kashyap-91662b203/', // Update with your LinkedIn profile URL
  githubUrl: 'https://github.com/Amitosh15',
  portfolioUrl: '#top', // Update with your live portfolio URL
  availability: 'Available for Full-Stack & AI Roles',
  summary:
    'Full-Stack Developer with 2 years of professional experience building, securing, and deploying scalable web applications. Specialized in responsive interfaces, JWT & bcrypt authentication, custom RBAC middleware, clean RESTful APIs, FastAPI services, CI/CD pipelines, and AI-powered agents using Google Gemini & LLMs.',
  taglineKeywords: [
    'Full-Stack Development',
    'MERN Stack',
    'React & Next.js',
    'Node.js & Express.js',
    'FastAPI',
    'MongoDB & SQL',
    'Tailwind CSS',
    'REST APIs',
    'Docker',
    'CI/CD Pipelines',
    'GitHub Actions',
    'Gen AI & LLMs',
    'AI Agents & RAG',
    'GitHub Copilot',
  ],
  stats: [
    { value: 2, suffix: '+', label: 'Years Experience', detail: 'Production full-stack delivery' },
    { value: 3, suffix: '', label: 'Core Roles', detail: 'Frontend · Backend · Full-Stack AI' },
    { value: 2, suffix: '', label: 'Certifications', detail: 'Full-Stack & Web Design' },
    { value: 100, suffix: '%', label: 'End-to-End', detail: 'UI → API → Auth → CI/CD' },
  ],
  education: {
    degree: 'BCA (Bachelor of Computer Applications)',
    institution: 'Modi Institute of Management and Technology',
    university: 'Kota University, Kota',
    year: '2024',
  },
  languages: ['English', 'Hindi'],
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'bita-fullstack-ai',
    role: 'Full-Stack Developer',
    company: 'BITA CLOUD INFO TECH PVT. LTD.',
    period: 'April 2026 – Present',
    badge: 'Current Role',
    projectTitle: 'AI-Powered Balloon Decoration & Event Booking Platform',
    outcome:
      'Developed a full-stack AI-powered platform enabling customers to browse event packages, interact with an AI assistant, and book services online. Implemented AI-driven customer support and business management agents using Google Gemini, improving engagement while reducing manual administrative effort. Strengthened reliability through automated end-to-end testing and CI/CD workflows.',
    responsibilities: [
      'Developed and maintained responsive frontend features using React/Next.js and Tailwind CSS for the customer-facing booking platform.',
      'Built and integrated FastAPI backend services for bookings, product data management, and AI-powered interactions.',
      'Implemented AI agents using Google Gemini 2.5 Flash for intelligent customer support and natural language business operations.',
      'Designed and implemented admin functionalities for order management, status updates, and revenue monitoring.',
      'Collaborated in an Agile environment using GitLab for source control, code reviews, and CI/CD pipeline management.',
    ],
    tech: ['React / Next.js', 'Tailwind CSS', 'FastAPI', 'Gemini 2.5 Flash', 'AI Agents', 'GitLab CI/CD', 'E2E Testing'],
    accent: 'mint',
  },
  {
    id: 'bita-backend',
    role: 'Back-end Developer',
    company: 'BITA CLOUD INFO TECH PVT. LTD.',
    period: 'July 2025 – March 2026',
    badge: 'Security & APIs',
    projectTitle: 'MERN Stack E-Commerce Grocery & Inventory Platform',
    outcome:
      'Engineered a responsive MERN e-commerce grocery platform streamlining online shopping and real-time inventory control. Customers securely register, browse categories, manage carts, and check out, while administrators operate a protected dashboard for stock updates and order tracking with JWT-based session security.',
    responsibilities: [
      'Implemented secure authentication flows utilizing JSON Web Tokens (JWT) for stateless session handling.',
      'Integrated bcrypt password hashing to enforce industry-standard security for user credentials before database storage.',
      'Developed custom middleware enforcing protected routes and admin RBAC authorization for sensitive inventory and order endpoints.',
      'Connected backend auth states with the React frontend, creating private routes for dashboards/checkout and reliable token-clearing logout.',
      'Managed sprint tasks, bug tracking, and deployment cycles using Jira within an Agile/Scrum framework.',
      'Integrated Claude Haiku into the dev workflow to accelerate code generation, debug protected routes, and optimize database queries.',
    ],
    tech: ['MongoDB', 'Express.js', 'React', 'Node.js', 'JWT', 'bcrypt', 'RBAC Middleware', 'Jira', 'Claude Haiku'],
    accent: 'amber',
  },
  {
    id: 'bita-frontend',
    role: 'Front-end Developer',
    company: 'BITA CLOUD INFO TECH PVT. LTD.',
    period: 'Nov 2024 – June 2025',
    badge: 'UI & Admin',
    projectTitle: 'Full-Stack E-Commerce Clothing Platform & Admin Suite',
    outcome:
      'Collaborated on a full-stack e-commerce clothing platform allowing customers to browse, filter, manage carts, and place orders seamlessly—paired with an interactive admin dashboard to manage products, users, and customer orders for efficient store operations.',
    responsibilities: [
      'Designed and developed a comprehensive admin panel with an interactive dashboard for efficient platform management.',
      'Implemented full product management CRUD workflows including adding, updating, deleting, and organizing catalog items.',
      'Developed order management interfaces to track, update, and fulfill customer orders effectively.',
      'Built user management modules for handling user records, account monitoring, and administrative controls.',
      'Used Jira and Agile methodologies for sprint planning, task tracking, and cross-functional team collaboration.',
      'Leveraged AI-powered development tools including GitHub Copilot and Claude Haiku to boost delivery speed and code quality.',
    ],
    tech: ['React & Redux', 'JavaScript', 'Tailwind CSS', 'HTML5 & CSS3', 'Admin Dashboard', 'Jira', 'GitHub Copilot'],
    accent: 'sky',
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    id: 'decor-ai-platform',
    title: 'EventDecor AI Booking',
    subtitle: 'AI-Powered Balloon Decoration & Operations Platform',
    category: 'Full-Stack & AI',
    period: 'April 2026 – Present',
    company: 'BITA CLOUD INFO TECH PVT. LTD.',
    summary:
      'An end-to-end event booking platform powered by Google Gemini 2.5 Flash agents that guide customers through package discovery, handle live support queries, and enable natural-language business management for admins.',
    impactMetrics: [
      { label: 'AI Model', value: 'Gemini 2.5' },
      { label: 'Backend', value: 'FastAPI' },
      { label: 'Delivery', value: 'GitLab CI/CD' },
    ],
    highlights: [
      'Dual-agent AI experience for customer support and internal business operations.',
      'Responsive booking flow crafted with React/Next.js and Tailwind CSS.',
      'Admin suite featuring order tracking, status pipelines, and revenue monitoring.',
      'Automated end-to-end testing integrated into CI/CD pipelines for reliable releases.',
    ],
    architecture: [
      'Frontend: React / Next.js + Tailwind CSS',
      'API Layer: FastAPI REST services for bookings & catalog',
      'AI Orchestration: Google Gemini 2.5 Flash agents',
      'DevOps: GitLab source control, code reviews, automated E2E + CI/CD',
    ],
    tech: ['React', 'Next.js', 'Tailwind CSS', 'FastAPI', 'Gemini 2.5 Flash', 'AI Agents', 'CI/CD'],
    mockupType: 'ai-booking',
    accent: 'mint',
  },
  {
    id: 'freshcart-grocery',
    title: 'FreshCart MERN & RBAC',
    subtitle: 'Secure E-Commerce Grocery & Real-Time Inventory Engine',
    category: 'Backend & Security',
    period: 'July 2025 – March 2026',
    company: 'BITA CLOUD INFO TECH PVT. LTD.',
    summary:
      'A production MERN stack grocery application built around hardened authentication, bcrypt credential protection, custom Role-Based Access Control middleware, and synchronized React private routes.',
    impactMetrics: [
      { label: 'Auth Stack', value: 'JWT + bcrypt' },
      { label: 'Access', value: 'Custom RBAC' },
      { label: 'Workflow', value: 'Agile / Jira' },
    ],
    highlights: [
      'Stateless JWT session architecture with clean logout token invalidation.',
      'Industry-standard bcrypt password hashing prior to MongoDB persistence.',
      'Custom Express middleware protecting admin inventory and order fulfillment APIs.',
      'Query optimization and protected-route debugging accelerated with Claude Haiku.',
    ],
    architecture: [
      'Database: MongoDB with optimized catalog & order queries',
      'API Security: Express.js custom RBAC middleware + JWT verification',
      'Client Sync: React private route guards connected to backend auth state',
      'Delivery: Jira sprint tracking & Agile/Scrum release cadence',
    ],
    tech: ['Node.js', 'Express.js', 'MongoDB', 'React', 'JWT', 'bcrypt', 'REST APIs'],
    mockupType: 'grocery-rbac',
    accent: 'amber',
  },
  {
    id: 'stylehub-admin',
    title: 'Apparel Admin Suite',
    subtitle: 'E-Commerce Clothing Platform & Operations Console',
    category: 'Frontend & Admin',
    period: 'Nov 2024 – June 2025',
    company: 'BITA CLOUD INFO TECH PVT. LTD.',
    summary:
      'A responsive clothing e-commerce experience paired with a comprehensive administrative console for managing catalog CRUD, customer order lifecycles, and user accounts with administrative controls.',
    impactMetrics: [
      { label: 'State', value: 'React + Redux' },
      { label: 'Modules', value: 'Products / Orders' },
      { label: 'Velocity', value: 'AI-Assisted' },
    ],
    highlights: [
      'Interactive admin dashboard organizing products, orders, and user records in one hub.',
      'Complete CRUD product catalog management with category filtering and organization.',
      'Real-time order tracking and fulfillment status update workflows.',
      'User account monitoring and administrative control interfaces.',
    ],
    architecture: [
      'UI Layer: React, Redux, Tailwind CSS, HTML5, CSS3',
      'Admin Modules: Product Manager, Order Tracker, User Controls',
      'Collaboration: Jira sprint planning & cross-functional Agile reviews',
      'AI Productivity: GitHub Copilot & Claude Haiku development workflows',
    ],
    tech: ['React', 'Redux', 'JavaScript', 'Tailwind CSS', 'HTML5', 'CSS3', 'Jira'],
    mockupType: 'fashion-admin',
    accent: 'sky',
  },
]

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend Engineering',
    shortLabel: 'Frontend',
    description: 'Crafting fast, responsive, accessible interfaces with modern React architecture.',
    accent: 'mint',
    items: [
      { name: 'React & Redux', tag: 'Core' },
      { name: 'Next.js', tag: 'SSR / App' },
      { name: 'JavaScript (ES6+)', tag: 'Core' },
      { name: 'Tailwind CSS', tag: 'Styling' },
      { name: 'HTML5', tag: 'Semantic' },
      { name: 'CSS3', tag: 'Layout & Motion' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Security',
    shortLabel: 'Backend',
    description: 'Designing resilient REST APIs, database schemas, and RBAC authentication layers.',
    accent: 'amber',
    items: [
      { name: 'Node.js', tag: 'Runtime' },
      { name: 'Express.js', tag: 'REST APIs' },
      { name: 'FastAPI', tag: 'Python API' },
      { name: 'MongoDB', tag: 'NoSQL' },
      { name: 'SQL', tag: 'Relational' },
      { name: 'REST APIs', tag: 'Architecture' },
      { name: 'JWT & bcrypt', tag: 'Auth Security' },
      { name: 'Custom RBAC', tag: 'Middleware' },
    ],
  },
  {
    id: 'ai',
    title: 'AI & Agentic Systems',
    shortLabel: 'AI & Agents',
    description: 'Integrating LLMs, autonomous agents, and AI-assisted workflows into production.',
    accent: 'emerald',
    items: [
      { name: 'Large Language Models', tag: 'LLMs' },
      { name: 'AI Agents / Agentic AI', tag: 'Automation' },
      { name: 'Google Gemini 2.5 Flash', tag: 'Production' },
      { name: 'RAG Pipelines', tag: 'Retrieval' },
      { name: 'Prompt Engineering & DOE', tag: 'Orchestration' },
      { name: 'Claude Haiku & Copilot', tag: 'Dev Velocity' },
    ],
  },
  {
    id: 'devops',
    title: 'Deployment, CI/CD & Tools',
    shortLabel: 'DevOps',
    description: 'Automating testing, reviews, and reliable cloud deployments across teams.',
    accent: 'sky',
    items: [
      { name: 'GitHub Actions', tag: 'CI/CD' },
      { name: 'GitLab CI/CD', tag: 'Pipelines' },
      { name: 'GitHub Version Control', tag: 'Git' },
      { name: 'Docker', tag: 'Containers' },
      { name: 'Automated E2E Testing', tag: 'QA' },
      { name: 'Jira & Agile/Scrum', tag: 'Delivery' },
    ],
  },
]

export const CERTIFICATES = [
  {
    title: 'Full-Stack Web Development',
    issuer: 'Udemy',
    date: 'July 2025',
    credentialType: 'Comprehensive Bootcamp',
    description: 'End-to-end modern web development covering frontend UI, RESTful APIs, databases, and deployment.',
  },
  {
    title: 'Website Design & Development',
    issuer: 'Toc Career Computers',
    date: 'December 2019',
    credentialType: 'Foundational Certification',
    description: 'Core web design principles, responsive layouts, HTML/CSS foundations, and client-side scripting.',
  },
]
