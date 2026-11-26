export type ArchitectureNodeId =
  | 'frontend'
  | 'gateway'
  | 'services'
  | 'database'
  | 'redis'
  | 'queue'

export type ArchitectureNode = {
  id: ArchitectureNodeId
  name: string
  shortName: string
  category: string
  responsibility: string
  tradeoff: string
  technologies: string[]
  experience: string
  position: { x: number; y: number }
}

export const architectureNodes: ArchitectureNode[] = [
  {
    id: 'frontend',
    name: 'Frontend',
    shortName: 'Web client',
    category: 'Presentation',
    responsibility: 'Collects user input, presents server state, and calls the application API over a clear client contract.',
    tradeoff: 'Rendering more on the client can make interactions feel immediate, but increases bundle size and requires careful handling of stale or untrusted input.',
    technologies: ['React', 'Next.js', 'TypeScript'],
    experience: 'Built React interfaces and Chrome-extension products, including dApp-compatible wallet experiences.',
    position: { x: 12, y: 27 },
  },
  {
    id: 'gateway',
    name: 'API Gateway',
    shortName: 'API boundary',
    category: 'Ingress',
    responsibility: 'Provides a single boundary for routing requests, validating inputs, enforcing access rules, and shaping consistent responses.',
    tradeoff: 'A shared entry point simplifies policy and observability, but can become a bottleneck or a single point of failure if overloaded with business logic.',
    technologies: ['REST', 'FastAPI', 'Express'],
    experience: 'Owned API contracts, validation, and production-readiness improvements; developed Python/FastAPI endpoints.',
    position: { x: 38, y: 27 },
  },
  {
    id: 'services',
    name: 'Backend Services',
    shortName: 'Application logic',
    category: 'Domain',
    responsibility: 'Applies business rules, coordinates persistence and integrations, and returns outcomes through explicit service boundaries.',
    tradeoff: 'Modular services improve separation of concerns; splitting too early adds network, deployment, and operational complexity.',
    technologies: ['Node.js', 'Express', 'Python', 'FastAPI'],
    experience: 'Delivered backend endpoints and full-stack features across web applications and admin platforms.',
    position: { x: 64, y: 27 },
  },
  {
    id: 'database',
    name: 'Database',
    shortName: 'Persistent store',
    category: 'Persistence',
    responsibility: 'Stores durable application records with defined schemas, indexes, and transaction boundaries.',
    tradeoff: 'Relational models support constraints and transactional workflows; document models offer flexible shapes but require discipline around consistency and query patterns.',
    technologies: ['PostgreSQL', 'MongoDB'],
    experience: 'Implemented PostgreSQL-backed features and MongoDB application workflows.',
    position: { x: 64, y: 82 },
  },
  {
    id: 'redis',
    name: 'Redis Cache',
    shortName: 'Fast data path',
    category: 'Cache',
    responsibility: 'Serves frequently requested or short-lived data quickly and can support coordination patterns such as rate limiting.',
    tradeoff: 'Caching can lower repeated database work, but introduces invalidation, expiry, and stale-data concerns; the database remains the source of truth.',
    technologies: ['Redis'],
    experience: 'Implemented Redis-backed features including aggregation, cache invalidation, and distributed rate limiting.',
    position: { x: 90, y: 82 },
  },
  {
    id: 'queue',
    name: 'Message Queue',
    shortName: 'Async work',
    category: 'Asynchronous processing',
    responsibility: 'Separates time-consuming or retryable work from the user-facing request so workers can process it independently.',
    tradeoff: 'Queues improve resilience and decouple workloads, but add eventual consistency, delivery semantics, retries, and operational monitoring requirements.',
    technologies: ['Queue pattern', 'Background workers'],
    experience: 'A system-design building block for asynchronous workflows; no specific queue implementation is claimed here.',
    position: { x: 38, y: 82 },
  },
]

export const architectureConnections = [
  { from: 'frontend', to: 'gateway', d: 'M 210 104 L 290 104' },
  { from: 'gateway', to: 'services', d: 'M 470 104 L 550 104' },
  { from: 'services', to: 'database', d: 'M 640 159 L 640 256' },
  { from: 'services', to: 'redis', d: 'M 730 145 C 770 180 790 220 810 256' },
  { from: 'redis', to: 'database', d: 'M 810 312 L 730 312' },
  { from: 'services', to: 'queue', d: 'M 550 145 C 510 180 490 220 470 256' },
  { from: 'database', to: 'queue', d: 'M 550 330 L 470 330' },
  { from: 'queue', to: 'database', d: 'M 470 294 L 550 294' },
] satisfies { from: ArchitectureNodeId; to: ArchitectureNodeId; d: string }[]

export const architectureRequestFlow: ArchitectureNodeId[] = [
  'frontend',
  'gateway',
  'services',
  'redis',
  'database',
]

export const architectureCaseStudy = {
  project: 'Beste Therapeut',
  context: 'A therapist marketplace with appointment scheduling, real-time availability, and slot reservation.',
  decisions: [
    'FastAPI REST endpoints with role-based access control.',
    'Redis caching and distributed rate limiting for concurrent load.',
    'Stripe payment, refund, and therapist payout workflows.',
  ],
  source: 'Existing project portfolio details',
}
