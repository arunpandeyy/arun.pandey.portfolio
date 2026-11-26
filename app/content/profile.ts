// Single source of truth for all portfolio content.
// Edit this file to update the site — components only render what's here.

export const profile = {
  name: 'Arun Pandey',
  role: 'Full Stack Developer',
  currentTitle: 'Software Engineer',
  currentCompany: 'iTechnolabs',
  experienceYears: '5+',
  location: 'India',
  email: 'pandeyarun4499@gmail.com',
  linkedin: 'https://linkedin.com/in/arun-pandey-758a5920b/',
  github: 'https://github.com/arunpandeyy',
  summary:
    'I architect and ship secure, scalable products across the MERN stack, Python/FastAPI and Web3 — from non-custodial Chrome extension wallets to multi-role marketplaces with payments, scheduling and AI-assisted workflows.',
  rotatingRoles: [
    'MERN applications',
    'secure Web3 wallets',
    'FastAPI backends',
    'payment workflows',
    'Chrome extensions',
  ],
}

export const stats = [
  { value: profile.experienceYears, label: 'Years in software engineering' },
  { value: '18+', label: 'Projects delivered end to end' },
  { value: '120+', label: 'Critical bugs resolved' },
  { value: '~70%', label: 'Lower key-leakage risk via key sharding' },
]

export type Strength = {
  title: string
  icon: 'layers' | 'code' | 'gauge' | 'users' | 'plug'
  body: string
}

export const strengths: Strength[] = [
  {
    title: 'Solution Architecture',
    icon: 'layers',
    body: 'Enterprise-grade MERN applications designed for modularity, performance, security and long-term maintainability.',
  },
  {
    title: 'Full-Stack Engineering',
    icon: 'code',
    body: 'End-to-end delivery with React, Node.js, Express, MongoDB, TypeScript and Electron — robust APIs and seamless UX.',
  },
  {
    title: 'Performance Optimization',
    icon: 'gauge',
    body: 'Redis caching, query optimization, API tuning and efficient state management.',
  },
  {
    title: 'Technical Leadership',
    icon: 'users',
    body: 'Architectural decisions, code reviews, coding standards and mentoring developers.',
  },
  {
    title: 'System Integration',
    icon: 'plug',
    body: 'Payment gateways, third-party APIs, authentication systems and automated business workflows.',
  },
]

export const experience = [
  {
    company: 'iTechnolabs Pvt. Ltd',
    title: 'Software Engineer',
    period: 'Jun 2023 — Present',
    current: true,
    points: [
      'Built React-based Chrome extension wallets and an Ads Manager with injected and custom providers for dApp compatibility.',
      'Built reusable TypeScript utilities for Uniswap V3 pool creation, token balance verification and liquidity provisioning.',
      'Developed Python/FastAPI endpoints and full-stack features for web apps and admin platforms.',
      'Implemented PostgreSQL- and Redis-backed features, including aggregation and cache invalidation.',
      'Contributed to AI-enabled workflow features and external service integrations.',
      'Designed solutions to improve transparency and operational efficiency in supply-chain workflows.',
      'Owned API contracts, validation and production-readiness improvements.',
    ],
    stack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Redis', 'Web3'],
  },
  {
    company: 'Promatics Technologies',
    title: 'Software Development Engineer',
    period: 'Mar 2022 — Jun 2023',
    current: false,
    points: [
      'Shipped application features, API integrations and debugging across backend and frontend.',
      'Supported implementation and testing of maintainable software features.',
    ],
    stack: ['Node.js', 'Express', 'React', 'MongoDB'],
  },
]

export const education = {
  degree: 'B.Tech, Electronics & Communication Engineering',
  school: 'MRSPTU, Bathinda, Punjab',
  year: '2020',
}

export type ProjectLink = { label: string; href: string }

export type Project = {
  title: string
  category: string
  icon: 'wallet' | 'heart' | 'radar' | 'droplets' | 'building' | 'film' | 'presentation'
  summary: string
  highlights: string[]
  badges: string[]
  stack: string[]
  /** Screenshot in /public/projects. Omitted for login-gated or confidential work. */
  image?: string
  /** Domain shown in the fake browser bar above the screenshot. */
  domain?: string
  links: ProjectLink[]
  confidential?: boolean
}

export const projects: Project[] = [
  {
    title: 'MindGTC Wallet',
    category: 'Web3 · Security',
    icon: 'wallet',
    summary:
      'A self-custodial, multi-chain crypto wallet for Solana and Ethereum, shipped as a Chrome extension with injected providers for dApp compatibility.',
    highlights: [
      'Designed and developed the complete backend architecture for MindGTC Wallet, including private-key sharding that cut key-leakage risk by ~70%.',
      'Built send, swap and liquidity-pool token operations across Solana and Ethereum.',
      'Resolved 120+ critical bugs and managed 5+ production releases.',
      'Passed CertiK security testing.',
    ],
    badges: ['CertiK passed', '~70% less key risk', 'Solana + Ethereum'],
    stack: ['React', 'TypeScript', 'Chrome Extensions', 'Injected Providers', 'Web3'],
    image: '/projects/mindgtc-wallet.webp',
    domain: 'mindgtcwallet.com',
    links: [
      { label: 'Website', href: 'https://mindgtcwallet.com/' },
      { label: 'Chrome Web Store', href: 'https://chromewebstore.google.com/detail/mindgtc/jileldgcogcfkakhgniogfggolmnlhli' },
    ],
  },
  {
    title: 'MindGTC Web3 Builder',
    category: 'DeFi · Platform',
    icon: 'droplets',
    summary:
      'A no-code platform to create tokens, liquidity pools, token locks and airdrops on Solana and Ethereum, with project analytics and a trading terminal.',
    highlights: [
      'Built reusable TypeScript utilities for Uniswap V3 pool creation, token balance verification and liquidity provisioning.',
    ],
    badges: ['No-code token launch', 'Uniswap V3'],
    stack: ['TypeScript', 'React', 'Uniswap V3', 'Solana', 'EVM'],
    image: '/projects/mindgtc-builder.webp',
    domain: 'mindgtc.com',
    links: [{ label: 'Live site', href: 'https://mindgtc.com/' }],
  },
  {
    title: 'PressHop',
    category: 'Media · AI Marketplace',
    icon: 'radar',
    summary:
      'An AI-powered field-operations platform that helps organisations coordinate teams, assign and track work, communicate in real time, and access a global network of verified people for on-the-ground tasks.',
    highlights: [],
    badges: ['200k+ verified people', 'AI validation'],
    stack: ['Node.js', 'Express', 'MongoDB', 'React', 'Python'],
    image: '/projects/presshop.webp',
    domain: 'presshop.com',
    links: [{ label: 'Live site', href: 'https://www.presshop.com/' }],
  },
  {
    title: 'Beste Therapeut',
    category: 'HealthTech · Marketplace',
    icon: 'heart',
    summary:
      'A therapist marketplace for the Netherlands: clients find nearby hypnotherapists on a map, compare prices and book a slot in three steps.',
    highlights: [
      'Secure REST APIs in Python/FastAPI with role-based access control.',
      'Appointment scheduling, real-time availability and slot reservation.',
      'Stripe payments, refunds and therapist payouts.',
      'Redis caching and distributed rate limiting for concurrent load.',
    ],
    badges: ['Stripe payouts', 'Map search', 'RBAC'],
    stack: ['Python', 'FastAPI', 'Stripe', 'Redis'],
    image: '/projects/beste-therapeut.webp',
    domain: 'bestetherapeut.nl',
    links: [{ label: 'Live site', href: 'https://staging.bestetherapeut.nl/' }],
  },
  {
    title: 'Industry Best',
    category: 'Construction · SaaS',
    icon: 'building',
    summary:
      'Construction management for the building industry: unified tasks, dynamic checklists, inspections and reporting in a single source of truth.',
    highlights: [],
    badges: ['Inspections', 'Checklists'],
    stack: [],
    image: '/projects/industry-best.webp',
    domain: 'industrybest.com.au',
    links: [{ label: 'Live site', href: 'https://new.industrybest.com.au/' }],
  },
  {
    title: 'MediaSTAR',
    category: 'Media · Platform',
    icon: 'film',
    summary:
      'An internal EWU Media portal for processing and managing employee operations and AI-generated cases, with role-based access and workflows for reviewing incoming evidence and leads.',
    highlights: [
      'Implemented granular role-based access control for employee and administrator tiers.',
      'Unified evidence intake from police, media and private-detective channels.',
      'Built automated payout tracking and administrator verification workflows.',
      'Developed Python and AI scripts for content validation and preliminary lead analysis.',
    ],
    badges: ['Employee & admin RBAC', 'AI-generated case workflows'],
    stack: ['Python', 'AI workflows', 'Role-based access control'],
    image: '/projects/mediastar.webp',
    domain: 'ewumediastar.com',
    links: [{ label: 'Live site', href: 'https://ewumediastar.com/' }],
  },
  {
    title: 'STAGE Investor Portal',
    category: 'Investor Relations · Security',
    icon: 'presentation',
    summary:
      'A gated data room for a Series C round: email-verified access to the pitch deck, financial projections and due-diligence materials.',
    highlights: [],
    badges: ['Email verification', 'Confidential'],
    stack: [],
    links: [],
    confidential: true,
  },
]

export const skillGroups = [
  { title: 'Languages', items: ['JavaScript', 'TypeScript', 'Python'] },
  {
    title: 'Frontend',
    items: ['React', 'Next.js', 'Tailwind CSS', 'Electron'],
  },
  {
    title: 'Backend & Data',
    items: ['Node.js', 'NestJS', 'Express', 'Python', 'FastAPI', 'MongoDB', 'PostgreSQL', 'Redis'],
  },
  {
    title: 'Cloud & DevOps',
    items: ['AWS', 'GCP', 'Docker', 'Firebase', 'GitHub Actions'],
  },
  {
    title: 'Integrations',
    items: ['Stripe', 'OpenAI', 'Facebook Graph API', 'Uniswap V3', 'Chrome Extension APIs'],
  },
  { title: 'Practices', items: ['RBAC', 'REST API design', 'Caching', 'Code review', 'Jira / Agile'] },
]

export const marquee = [
  'React', 'Next.js', 'TypeScript', 'Node.js', 'NestJS', 'Express', 'Python', 'FastAPI', 'MongoDB',
  'PostgreSQL', 'Redis', 'Electron', 'Stripe', 'Docker', 'AWS', 'GCP', 'Web3', 'Tailwind CSS',
]

// Two "modes" shown as cards with scrolling keyword tickers.
export const modes = [
  {
    id: 'mode_01',
    title: 'Backend & Systems',
    tagline: 'Secure by default. Fast under load.',
    ticker: ['Secure REST APIs', 'RBAC everywhere', 'Redis cache layer', 'Stripe payouts', 'Rate limiting', 'Query optimization', 'API contracts'],
    tags: ['Node.js', 'NestJS', 'Express', 'FastAPI', 'PostgreSQL', 'MongoDB', 'Redis'],
  },
  {
    id: 'mode_02',
    title: 'Product & Web3',
    tagline: 'Polished UX. Safe with real money.',
    ticker: ['Chrome extension wallets', 'Injected providers', 'Key sharding', 'Uniswap V3', 'Electron desktop', 'CertiK passed', 'React + Next.js'],
    tags: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Electron', 'Web3'],
  },
]

export const process = [
  {
    title: 'Design the system first',
    body: 'Data model, access rules and API contracts come before the screens, so features slot in instead of piling up.',
  },
  {
    title: 'Build with guardrails',
    body: 'Validation, RBAC, rate limiting, secure key handling and code review are part of the first version, not a later fix.',
  },
  {
    title: 'Measure, then optimize',
    body: 'Profile real bottlenecks, then fix them with caching, query tuning and leaner state before each release.',
  },
]

// Skill areas, each tied back to where it was used.
export const skillAreas = [
  { title: 'MERN & TypeScript', usedIn: 'MindGTC Wallet · PressHop · Ads Manager', tags: ['React', 'Node.js', 'Express', 'MongoDB', 'TypeScript'] },
  { title: 'Python & FastAPI', usedIn: 'Beste Therapeut · Admin platforms', tags: ['Python', 'FastAPI', 'Pydantic', 'REST'] },
  { title: 'Web3 & Extensions', usedIn: 'MindGTC Wallet · MindGTC Web3 Builder', tags: ['Chrome Extensions', 'Injected Providers', 'Uniswap V3', 'EVM'] },
  { title: 'Data & Performance', usedIn: 'Beste Therapeut · Supply-chain workflows', tags: ['PostgreSQL', 'MongoDB', 'Redis', 'Caching'] },
  { title: 'Payments & Integrations', usedIn: 'Beste Therapeut · PressHop', tags: ['Stripe', 'OpenAI', 'Facebook Graph API', 'Auth'] },
  { title: 'Cloud & Delivery', usedIn: 'Production releases at iTechnolabs', tags: ['Docker', 'AWS', 'GCP', 'Firebase', 'GitHub Actions'] },
]
