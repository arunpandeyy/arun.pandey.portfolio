export type WorldPoint = { x: number; y: number }

export type ZoneId =
  | 'engineering-hq'
  | 'architecture-lab'
  | 'development-studio'
  | 'runtime-core'
  | 'production-zone'
  | 'project-museum'

export type WorldZone = {
  id: ZoneId
  name: string
  label: string
  description: string
  x: number
  y: number
  width: number
  depth: number
  height: number
  style: 'headquarters' | 'laboratory' | 'studio' | 'servers' | 'production' | 'museum'
  colors: { roof: string; front: string; side: string; glow: string }
}

export const worldSize = { columns: 18, rows: 14, tileWidth: 56, tileHeight: 28 }

export const startingPosition: WorldPoint = { x: 10.7, y: 6.8 }

export const worldZones: WorldZone[] = [
  {
    id: 'engineering-hq',
    name: 'Engineering HQ',
    label: '01 · HQ',
    description: 'Professional experience, engineering background, and the principles behind my work.',
    x: 1.4, y: 1.3, width: 3.1, depth: 2.35, height: 92, style: 'headquarters',
    colors: { roof: '#254d67', front: '#18364b', side: '#10283a', glow: '#53d9f2' },
  },
  {
    id: 'architecture-lab',
    name: 'Architecture Lab',
    label: '02 · SYSTEMS',
    description: 'A preview of how I break down system boundaries, APIs, persistence, and trade-offs.',
    x: 6.15, y: 1.45, width: 3, depth: 2.25, height: 68, style: 'laboratory',
    colors: { roof: '#315f7b', front: '#1b3d54', side: '#142f43', glow: '#66e5f1' },
  },
  {
    id: 'development-studio',
    name: 'Development Studio',
    label: '03 · BUILD',
    description: 'A preview of the tools and craft used to turn product ideas into full-stack software.',
    x: 12.3, y: 1.55, width: 3.1, depth: 2.25, height: 61, style: 'studio',
    colors: { roof: '#3d5874', front: '#243a50', side: '#1a2c3e', glow: '#79b9ff' },
  },
  {
    id: 'runtime-core',
    name: 'Runtime Core',
    label: '04 · RUNTIME',
    description: 'A future zone for exploring JavaScript execution and runtime concepts.',
    x: 1.55, y: 8.1, width: 2.9, depth: 2.25, height: 81, style: 'servers',
    colors: { roof: '#254f66', front: '#15384a', side: '#102a3b', glow: '#60e2da' },
  },
  {
    id: 'production-zone',
    name: 'Production Zone',
    label: '05 · SHIP',
    description: 'A future zone for deployment, reliability, security, and production engineering.',
    x: 6.35, y: 8.15, width: 3.1, depth: 2.3, height: 70, style: 'production',
    colors: { roof: '#385a70', front: '#203c50', side: '#172e40', glow: '#6ec8ff' },
  },
  {
    id: 'project-museum',
    name: 'Project Museum',
    label: '06 · PROJECTS',
    description: 'A future zone for selected project stories and the engineering behind them.',
    x: 12.25, y: 8.05, width: 3.15, depth: 2.35, height: 57, style: 'museum',
    colors: { roof: '#344e69', front: '#1c344b', side: '#14283a', glow: '#8bb8ff' },
  },
]

export const worldTrees: WorldPoint[] = [
  { x: 0.9, y: 0.8 }, { x: 5.2, y: 1.1 }, { x: 10.1, y: 1 }, { x: 16.4, y: 1.2 },
  { x: 0.8, y: 4.1 }, { x: 5.2, y: 4.4 }, { x: 10.2, y: 4.5 }, { x: 16.5, y: 4.2 },
  { x: 0.8, y: 6.2 }, { x: 5.1, y: 6.3 }, { x: 11.6, y: 6.1 }, { x: 16.6, y: 6.2 },
  { x: 0.9, y: 11.6 }, { x: 5.2, y: 11.8 }, { x: 11.3, y: 11.9 }, { x: 16.6, y: 11.6 },
  { x: 4.9, y: 9.7 }, { x: 11.3, y: 9.6 }, { x: 17.1, y: 9.8 },
]

export const campusRoads: WorldPoint[][] = [
  [{ x: 0.4, y: 6.25 }, { x: 17.6, y: 6.25 }],
  [{ x: 10.15, y: 0.3 }, { x: 10.15, y: 13.7 }],
  [{ x: 4.75, y: 3.65 }, { x: 4.75, y: 6.25 }],
  [{ x: 9.1, y: 3.7 }, { x: 9.1, y: 6.25 }],
  [{ x: 13.8, y: 3.8 }, { x: 13.8, y: 6.25 }],
  [{ x: 4.45, y: 10.45 }, { x: 4.45, y: 6.25 }],
  [{ x: 9.45, y: 10.45 }, { x: 9.45, y: 6.25 }],
  [{ x: 13.8, y: 10.5 }, { x: 13.8, y: 6.25 }],
]
