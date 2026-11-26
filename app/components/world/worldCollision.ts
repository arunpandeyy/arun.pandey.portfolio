import { worldSize, worldTrees, worldZones, type WorldPoint, type WorldZone } from '../../content/world'

const playerRadius = 0.27

export function isWalkable(point: WorldPoint) {
  if (
    point.x < playerRadius ||
    point.y < playerRadius ||
    point.x > worldSize.columns - playerRadius ||
    point.y > worldSize.rows - playerRadius
  ) return false

  const insideBuilding = worldZones.some((zone) =>
    point.x > zone.x - playerRadius &&
    point.x < zone.x + zone.width + playerRadius &&
    point.y > zone.y - playerRadius &&
    point.y < zone.y + zone.depth + playerRadius,
  )
  if (insideBuilding) return false

  return !worldTrees.some((tree) => Math.hypot(point.x - tree.x, point.y - tree.y) < 0.52)
}

export function getEntrance(zone: WorldZone): WorldPoint {
  return { x: zone.x + zone.width / 2, y: zone.y + zone.depth + 0.9 }
}

function nearestWalkable(point: WorldPoint): WorldPoint | null {
  const start = { x: Math.round(point.x), y: Math.round(point.y) }
  const queue = [start]
  const visited = new Set<string>()
  const directions = [{ x: 1, y: 0 }, { x: -1, y: 0 }, { x: 0, y: 1 }, { x: 0, y: -1 }]

  while (queue.length) {
    const candidate = queue.shift()!
    const key = `${candidate.x},${candidate.y}`
    if (visited.has(key)) continue
    visited.add(key)

    const center = { x: candidate.x + 0.5, y: candidate.y + 0.5 }
    if (isWalkable(center)) return center

    for (const direction of directions) {
      const next = { x: candidate.x + direction.x, y: candidate.y + direction.y }
      if (next.x >= 0 && next.y >= 0 && next.x < worldSize.columns && next.y < worldSize.rows) queue.push(next)
    }
  }
  return null
}

export function findPath(from: WorldPoint, destination: WorldPoint): WorldPoint[] {
  const start = nearestWalkable(from)
  const goal = nearestWalkable(destination)
  if (!start || !goal) return []

  const keyOf = (point: WorldPoint) => `${Math.floor(point.x)},${Math.floor(point.y)}`
  const startKey = keyOf(start)
  const goalKey = keyOf(goal)
  const queue = [start]
  const parent = new Map<string, string | null>([[startKey, null]])
  const points = new Map<string, WorldPoint>([[startKey, start]])
  const directions = [{ x: 1, y: 0 }, { x: -1, y: 0 }, { x: 0, y: 1 }, { x: 0, y: -1 }]

  while (queue.length) {
    const current = queue.shift()!
    const currentKey = keyOf(current)
    if (currentKey === goalKey) break

    for (const direction of directions) {
      const next = { x: current.x + direction.x, y: current.y + direction.y }
      const nextKey = keyOf(next)
      if (parent.has(nextKey) || !isWalkable(next)) continue
      parent.set(nextKey, currentKey)
      points.set(nextKey, next)
      queue.push(next)
    }
  }

  if (!parent.has(goalKey)) return []
  const path: WorldPoint[] = []
  let key: string | null = goalKey
  while (key && key !== startKey) {
    path.unshift(points.get(key)!)
    key = parent.get(key) ?? null
  }
  return path
}

export function moveSafely(position: WorldPoint, dx: number, dy: number): WorldPoint {
  let next = { ...position }
  const steps = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dy)) / 0.06))
  const stepX = dx / steps
  const stepY = dy / steps

  for (let index = 0; index < steps; index++) {
    const candidateX = { x: next.x + stepX, y: next.y }
    if (isWalkable(candidateX)) next = candidateX
    const candidateY = { x: next.x, y: next.y + stepY }
    if (isWalkable(candidateY)) next = candidateY
  }
  return next
}

export function getNearbyZone(point: WorldPoint): WorldZone | null {
  let closest: WorldZone | null = null
  let closestDistance = 2.15
  for (const zone of worldZones) {
    const entrance = getEntrance(zone)
    const distance = Math.hypot(point.x - entrance.x, point.y - entrance.y)
    if (distance < closestDistance) {
      closest = zone
      closestDistance = distance
    }
  }
  return closest
}
