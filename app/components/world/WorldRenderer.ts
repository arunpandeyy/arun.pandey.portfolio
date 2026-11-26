import { campusRoads, worldSize, worldTrees, worldZones, type WorldPoint, type WorldZone } from '../../content/world'
import type { PlayerState, ScreenPoint, WorldView, ZoneHitbox } from './worldTypes'

type RenderState = {
  selectedId: string | null
  hoveredId: string | null
  nearbyId: string | null
  elapsed: number
}

const palette = {
  fieldA: '#142b36',
  fieldB: '#172f39',
  fieldEdge: '#254854',
  roadEdge: '#547180',
  road: '#293d49',
  roadLight: '#3b5360',
  particle: '#8bf4ff',
}

export function createWorldView(width: number, height: number, focus?: WorldPoint): WorldView {
  const halfTileWidth = worldSize.tileWidth / 2
  const halfTileHeight = worldSize.tileHeight / 2
  const mapWidth = (worldSize.columns + worldSize.rows) * halfTileWidth
  const mapHeight = (worldSize.columns + worldSize.rows) * halfTileHeight
  const isMobile = width < 760
  const scale = isMobile
    ? Math.min(0.82, Math.max(0.5, (height - 240) / mapHeight))
    : Math.min((width - 28) / mapWidth, (height - 145) / mapHeight, 1.15)
  return {
    scale,
    originX: focus && isMobile
      ? width / 2 - (focus.x - focus.y) * halfTileWidth * scale
      : width / 2 - ((worldSize.columns - worldSize.rows) / 2) * halfTileWidth * scale,
    originY: focus && isMobile
      ? height / 2 - 24 - (focus.x + focus.y) * halfTileHeight * scale
      : Math.max(12, (height - mapHeight * scale) / 2 + 20),
    halfTileWidth: halfTileWidth * scale,
    halfTileHeight: halfTileHeight * scale,
  }
}

export function worldToScreen(point: WorldPoint, view: WorldView): ScreenPoint {
  return {
    x: view.originX + (point.x - point.y) * view.halfTileWidth,
    y: view.originY + (point.x + point.y) * view.halfTileHeight,
  }
}

export function screenToWorld(point: ScreenPoint, view: WorldView): WorldPoint {
  const horizontal = (point.x - view.originX) / view.halfTileWidth
  const vertical = (point.y - view.originY) / view.halfTileHeight
  return { x: (horizontal + vertical) / 2, y: (vertical - horizontal) / 2 }
}

function polygon(ctx: CanvasRenderingContext2D, points: ScreenPoint[], fill: string, stroke?: string) {
  ctx.beginPath()
  points.forEach((point, index) => index ? ctx.lineTo(point.x, point.y) : ctx.moveTo(point.x, point.y))
  ctx.closePath()
  ctx.fillStyle = fill
  ctx.fill()
  if (stroke) {
    ctx.strokeStyle = stroke
    ctx.stroke()
  }
}

function tileDiamond(ctx: CanvasRenderingContext2D, point: WorldPoint, view: WorldView, fill: string, stroke?: string) {
  const center = worldToScreen({ x: point.x + 0.5, y: point.y + 0.5 }, view)
  const w = view.halfTileWidth
  const h = view.halfTileHeight
  polygon(ctx, [
    { x: center.x, y: center.y - h },
    { x: center.x + w, y: center.y },
    { x: center.x, y: center.y + h },
    { x: center.x - w, y: center.y },
  ], fill, stroke)
}

function drawBackdrop(ctx: CanvasRenderingContext2D, width: number, height: number, view: WorldView) {
  const sky = ctx.createLinearGradient(0, 0, width, height)
  sky.addColorStop(0, '#071522')
  sky.addColorStop(0.54, '#0b1c2a')
  sky.addColorStop(1, '#101e2b')
  ctx.fillStyle = sky
  ctx.fillRect(0, 0, width, height)

  const glow = ctx.createRadialGradient(width * 0.53, height * 0.42, 4, width * 0.53, height * 0.42, Math.max(width, height) * 0.58)
  glow.addColorStop(0, 'rgba(24, 97, 128, 0.19)')
  glow.addColorStop(1, 'rgba(7, 21, 34, 0)')
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, width, height)

  for (let index = 0; index < 70; index++) {
    const x = ((index * 127 + 41) % 997) / 997 * width
    const y = ((index * 191 + 23) % 991) / 991 * height
    ctx.fillStyle = `rgba(133, 211, 227, ${index % 4 === 0 ? 0.18 : 0.07})`
    ctx.fillRect(x, y, 1, 1)
  }

  const left = worldToScreen({ x: 0, y: 0 }, view)
  const right = worldToScreen({ x: worldSize.columns, y: 0 }, view)
  const bottom = worldToScreen({ x: worldSize.columns, y: worldSize.rows }, view)
  const leftBottom = worldToScreen({ x: 0, y: worldSize.rows }, view)
  polygon(ctx, [left, right, bottom, leftBottom], '#152b35', '#31525d')
}

function drawGround(ctx: CanvasRenderingContext2D, view: WorldView) {
  for (let y = 0; y < worldSize.rows; y++) {
    for (let x = 0; x < worldSize.columns; x++) {
      tileDiamond(ctx, { x, y }, view, (x + y) % 2 ? palette.fieldA : palette.fieldB, 'rgba(115, 163, 173, 0.11)')
    }
  }

  for (const [pathIndex, path] of campusRoads.entries()) {
    const points = path.map((point) => worldToScreen(point, view))
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.beginPath()
    points.forEach((point, index) => index ? ctx.lineTo(point.x, point.y) : ctx.moveTo(point.x, point.y))
    ctx.strokeStyle = palette.roadEdge
    ctx.lineWidth = 34 * view.scale
    ctx.stroke()
    ctx.strokeStyle = palette.road
    ctx.lineWidth = 30 * view.scale
    ctx.stroke()
    ctx.strokeStyle = palette.roadLight
    ctx.lineWidth = 1.5 * view.scale
    ctx.setLineDash([6 * view.scale, 8 * view.scale])
    ctx.stroke()
    ctx.setLineDash([])

    if (pathIndex === 0) {
      const marker = worldToScreen({ x: 1.1, y: 6.25 }, view)
      ctx.fillStyle = 'rgba(99, 216, 226, 0.45)'
      ctx.beginPath()
      ctx.arc(marker.x, marker.y, 3 * view.scale, 0, Math.PI * 2)
      ctx.fill()
    }
  }
}

function drawShadow(ctx: CanvasRenderingContext2D, center: ScreenPoint, rx: number, ry: number, opacity = 0.3) {
  ctx.fillStyle = `rgba(0, 0, 0, ${opacity})`
  ctx.beginPath()
  ctx.ellipse(center.x, center.y, rx, ry, 0, 0, Math.PI * 2)
  ctx.fill()
}

function mix(a: ScreenPoint, b: ScreenPoint, amount: number): ScreenPoint {
  return { x: a.x + (b.x - a.x) * amount, y: a.y + (b.y - a.y) * amount }
}

function drawWindows(
  ctx: CanvasRenderingContext2D,
  bottomA: ScreenPoint,
  bottomB: ScreenPoint,
  height: number,
  columns: number,
  rows: number,
  glow: string,
  phase: number,
) {
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const start = (column + 0.18) / columns
      const end = (column + 0.58) / columns
      const bottomLeft = mix(bottomA, bottomB, start)
      const bottomRight = mix(bottomA, bottomB, end)
      const verticalInset = height * (row + 0.17) / (rows + 0.12)
      const verticalHeight = Math.max(2, height * 0.19 / rows)
      const alpha = (column + row + phase) % 4 === 0 ? 0.78 : 0.4
      const topLeft = { x: bottomLeft.x, y: bottomLeft.y - height + verticalInset }
      const topRight = { x: bottomRight.x, y: bottomRight.y - height + verticalInset }
      polygon(ctx, [
        topLeft,
        topRight,
        { x: topRight.x, y: topRight.y + verticalHeight },
        { x: topLeft.x, y: topLeft.y + verticalHeight },
      ], `rgba(113, 220, 238, ${alpha})`)
    }
  }
  ctx.strokeStyle = glow
}

function drawBuilding(
  ctx: CanvasRenderingContext2D,
  zone: WorldZone,
  view: WorldView,
  selected: boolean,
  hovered: boolean,
  nearby: boolean,
  elapsed: number,
): ZoneHitbox {
  const { x, y, width, depth, height, colors } = zone
  const corners = [
    worldToScreen({ x, y }, view),
    worldToScreen({ x: x + width, y }, view),
    worldToScreen({ x: x + width, y: y + depth }, view),
    worldToScreen({ x, y: y + depth }, view),
  ]
  const [back, right, front, left] = corners
  const wallHeight = height * view.scale
  const top = corners.map((corner) => ({ x: corner.x, y: corner.y - wallHeight }))
  const [roofBack, roofRight, roofFront, roofLeft] = top
  const center = worldToScreen({ x: x + width / 2, y: y + depth / 2 }, view)
  const doorPoint = worldToScreen({ x: x + width / 2, y: y + depth + 0.25 }, view)
  const pulse = 0.72 + Math.sin(elapsed * 3.2 + x) * 0.1

  drawShadow(ctx, { x: center.x, y: front.y + 5 * view.scale }, (width + depth) * 17 * view.scale, (width + depth) * 6 * view.scale, 0.38)

  if (selected || hovered || nearby) {
    ctx.save()
    ctx.shadowColor = colors.glow
    ctx.shadowBlur = (selected ? 24 : 14) * view.scale
    ctx.strokeStyle = colors.glow
    ctx.globalAlpha = selected ? 0.82 : 0.52
    ctx.lineWidth = (selected ? 2 : 1.4) * view.scale
    ctx.beginPath()
    ctx.ellipse(doorPoint.x, doorPoint.y + 1, (width + depth) * 16 * view.scale, (width + depth) * 6 * view.scale, 0, 0, Math.PI * 2)
    ctx.stroke()
    ctx.restore()
  }

  polygon(ctx, [left, front, roofFront, roofLeft], colors.front, 'rgba(131, 197, 216, 0.35)')
  polygon(ctx, [front, right, roofRight, roofFront], colors.side, 'rgba(131, 197, 216, 0.3)')
  polygon(ctx, [roofBack, roofRight, roofFront, roofLeft], colors.roof, 'rgba(147, 220, 237, 0.6)')

  drawWindows(ctx, left, front, wallHeight, 4, zone.style === 'headquarters' ? 3 : 2, colors.glow, Math.floor(elapsed * 2))
  drawWindows(ctx, right, front, wallHeight, 3, 2, colors.glow, Math.floor(elapsed * 1.7))

  if (zone.style === 'headquarters') {
    ctx.strokeStyle = '#9bcbdb'
    ctx.lineWidth = 2 * view.scale
    ctx.beginPath()
    ctx.moveTo(center.x, roofBack.y)
    ctx.lineTo(center.x, roofBack.y - 22 * view.scale)
    ctx.stroke()
    ctx.beginPath()
    ctx.arc(center.x, roofBack.y - 23 * view.scale, 3 * view.scale, 0, Math.PI * 2)
    ctx.fillStyle = colors.glow
    ctx.fill()
  } else if (zone.style === 'laboratory') {
    ctx.fillStyle = '#6bd7e8'
    ctx.globalAlpha = 0.35 + pulse * 0.35
    ctx.beginPath()
    ctx.ellipse(center.x, center.y - wallHeight - 2 * view.scale, 18 * view.scale, 7 * view.scale, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.globalAlpha = 1
    ctx.strokeStyle = '#9cf2fa'
    ctx.lineWidth = 2 * view.scale
    ctx.beginPath()
    ctx.ellipse(center.x, center.y - wallHeight - 2 * view.scale, 18 * view.scale, 7 * view.scale, 0, 0, Math.PI * 2)
    ctx.stroke()
  } else if (zone.style === 'studio' || zone.style === 'museum') {
    for (let index = 0; index < 3; index++) {
      const skylight = mix(roofLeft, roofFront, (index + 1) / 4)
      polygon(ctx, [
        { x: skylight.x - 6 * view.scale, y: skylight.y - 5 * view.scale },
        { x: skylight.x + 5 * view.scale, y: skylight.y - 2 * view.scale },
        { x: skylight.x + 5 * view.scale, y: skylight.y + 3 * view.scale },
        { x: skylight.x - 6 * view.scale, y: skylight.y },
      ], 'rgba(115, 218, 241, 0.72)')
    }
  } else if (zone.style === 'servers') {
    for (let index = 0; index < 3; index++) {
      const rackX = center.x + (index - 1) * 12 * view.scale
      const rackY = center.y - wallHeight - 5 * view.scale
      ctx.fillStyle = '#0b1e2b'
      ctx.fillRect(rackX - 4 * view.scale, rackY - 12 * view.scale, 8 * view.scale, 15 * view.scale)
      for (let light = 0; light < 3; light++) {
        ctx.fillStyle = light === (Math.floor(elapsed * 3 + index) % 3) ? '#84f7e2' : '#2c91a0'
        ctx.fillRect(rackX - 2.5 * view.scale, rackY - 10 * view.scale + light * 4 * view.scale, 2 * view.scale, 2 * view.scale)
      }
    }
  } else if (zone.style === 'production') {
    const stack = worldToScreen({ x: x + width * 0.78, y: y + depth * 0.22 }, view)
    ctx.fillStyle = '#243e50'
    ctx.fillRect(stack.x - 6 * view.scale, stack.y - wallHeight - 28 * view.scale, 12 * view.scale, 30 * view.scale)
    ctx.fillStyle = '#e9a85d'
    ctx.fillRect(stack.x - 7 * view.scale, stack.y - wallHeight - 29 * view.scale, 14 * view.scale, 4 * view.scale)
  }

  const doorWidth = 11 * view.scale
  const doorHeight = 17 * view.scale
  ctx.fillStyle = '#071521'
  ctx.fillRect(front.x - doorWidth / 2, front.y - doorHeight, doorWidth, doorHeight)
  ctx.fillStyle = colors.glow
  ctx.fillRect(front.x + doorWidth * 0.2, front.y - doorHeight * 0.54, 2 * view.scale, 2 * view.scale)

  ctx.save()
  ctx.shadowColor = colors.glow
  ctx.shadowBlur = (selected || hovered || nearby ? 12 : 5) * view.scale
  ctx.fillStyle = colors.glow
  ctx.globalAlpha = selected || hovered || nearby ? 1 : 0.72
  ctx.beginPath()
  ctx.moveTo(doorPoint.x, doorPoint.y + 8 * view.scale)
  ctx.lineTo(doorPoint.x - 5 * view.scale, doorPoint.y + 1 * view.scale)
  ctx.lineTo(doorPoint.x + 5 * view.scale, doorPoint.y + 1 * view.scale)
  ctx.closePath()
  ctx.fill()
  ctx.restore()

  const labelY = Math.min(left.y, right.y, front.y, back.y) - wallHeight - 9 * view.scale
  ctx.font = `600 ${Math.max(8, 10 * view.scale)}px var(--font-mono-code), monospace`
  const labelWidth = Math.max(76 * view.scale, ctx.measureText(zone.label).width + 16 * view.scale)
  const labelHeight = 18 * view.scale
  const labelX = center.x - labelWidth / 2
  ctx.fillStyle = selected || hovered ? '#12374a' : 'rgba(7, 20, 31, 0.94)'
  ctx.strokeStyle = selected || hovered || nearby ? colors.glow : '#577486'
  ctx.lineWidth = Math.max(0.8, view.scale)
  ctx.beginPath()
  ctx.roundRect(labelX, labelY, labelWidth, labelHeight, 4 * view.scale)
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle = '#f3fbff'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(zone.label, center.x, labelY + labelHeight / 2)

  const xs = corners.map((point) => point.x)
  const ys = corners.map((point) => point.y)
  const radius = 15 * view.scale
  return {
    zone,
    left: Math.min(...xs) - radius,
    right: Math.max(...xs) + radius,
    top: Math.min(...ys) - wallHeight - 24 * view.scale,
    bottom: Math.max(...ys) + 18 * view.scale,
  }
}

function drawTree(ctx: CanvasRenderingContext2D, point: WorldPoint, view: WorldView, elapsed: number) {
  const base = worldToScreen(point, view)
  const size = view.scale
  drawShadow(ctx, { x: base.x, y: base.y + 3 * size }, 15 * size, 6 * size, 0.34)

  ctx.fillStyle = '#583e31'
  polygon(ctx, [
    { x: base.x - 3 * size, y: base.y },
    { x: base.x + 3 * size, y: base.y },
    { x: base.x + 2 * size, y: base.y - 18 * size },
    { x: base.x - 2 * size, y: base.y - 18 * size },
  ], '#654c38')

  const pulse = Math.sin(elapsed * 1.4 + point.x) * size
  const canopy = [
    { x: base.x, y: base.y - 44 * size + pulse },
    { x: base.x - 16 * size, y: base.y - 19 * size },
    { x: base.x + 16 * size, y: base.y - 19 * size },
  ]
  polygon(ctx, canopy, '#1d645c', '#32877a')
  polygon(ctx, [
    { x: base.x, y: base.y - 34 * size + pulse },
    { x: base.x - 11 * size, y: base.y - 15 * size },
    { x: base.x + 11 * size, y: base.y - 15 * size },
  ], '#2d8272')
  ctx.fillStyle = 'rgba(121, 227, 194, 0.45)'
  ctx.beginPath()
  ctx.arc(base.x - 4 * size, base.y - 27 * size + pulse, 2 * size, 0, Math.PI * 2)
  ctx.fill()
}

function drawPlayer(ctx: CanvasRenderingContext2D, player: PlayerState, view: WorldView, elapsed: number) {
  const foot = worldToScreen(player, view)
  const scale = view.scale
  const bounce = player.moving ? Math.abs(Math.sin(player.walkPhase * 10)) * 2.5 * scale : Math.sin(elapsed * 1.8) * 0.7 * scale
  const bodyY = foot.y - 23 * scale + bounce
  const legSwing = player.moving ? Math.sin(player.walkPhase * 10) * 4 * scale : 0

  drawShadow(ctx, { x: foot.x, y: foot.y + 1 * scale }, 10 * scale, 4 * scale, 0.54)

  ctx.lineCap = 'round'
  ctx.lineWidth = 3.4 * scale
  ctx.strokeStyle = '#142a3a'
  ctx.beginPath()
  ctx.moveTo(foot.x - 2 * scale, bodyY + 13 * scale)
  ctx.lineTo(foot.x - 4 * scale - legSwing, foot.y - 1 * scale)
  ctx.moveTo(foot.x + 2 * scale, bodyY + 13 * scale)
  ctx.lineTo(foot.x + 4 * scale + legSwing, foot.y - 1 * scale)
  ctx.stroke()

  ctx.fillStyle = '#253d55'
  ctx.beginPath()
  ctx.roundRect(foot.x - 7 * scale, bodyY + 4 * scale, 14 * scale, 15 * scale, 5 * scale)
  ctx.fill()
  ctx.fillStyle = '#54d7e5'
  ctx.beginPath()
  ctx.roundRect(foot.x - 6 * scale, bodyY + 2 * scale, 12 * scale, 15 * scale, 4 * scale)
  ctx.fill()

  ctx.fillStyle = '#163044'
  ctx.beginPath()
  ctx.roundRect(foot.x - 9 * scale, bodyY + 5 * scale, 4 * scale, 9 * scale, 2 * scale)
  ctx.fill()

  ctx.fillStyle = '#dda983'
  ctx.beginPath()
  ctx.arc(foot.x, bodyY - 4 * scale, 6.3 * scale, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = '#263448'
  ctx.beginPath()
  ctx.arc(foot.x, bodyY - 6.5 * scale, 6.4 * scale, Math.PI, Math.PI * 2)
  ctx.fill()
  ctx.fillRect(foot.x - 6.2 * scale, bodyY - 6.5 * scale, 12.4 * scale, 2.3 * scale)

  ctx.fillStyle = '#172d3a'
  ctx.beginPath()
  ctx.arc(foot.x + player.facingX * 2 * scale, bodyY - 3 * scale + player.facingY * 1.5 * scale, 0.8 * scale, 0, Math.PI * 2)
  ctx.fill()

  ctx.fillStyle = '#d9fbff'
  ctx.beginPath()
  ctx.arc(foot.x, bodyY + 8 * scale, 1.7 * scale, 0, Math.PI * 2)
  ctx.fill()
}

function drawParticles(ctx: CanvasRenderingContext2D, view: WorldView, elapsed: number) {
  const road = campusRoads[0]
  const cycle = (elapsed * 0.12) % 1
  const points = [0.12, 0.47, 0.81].map((offset) => {
    const amount = (cycle + offset) % 1
    return {
      x: road[0].x + (road[1].x - road[0].x) * amount,
      y: road[0].y + (road[1].y - road[0].y) * amount,
    }
  })
  for (const point of points) {
    const screen = worldToScreen(point, view)
    ctx.save()
    ctx.shadowColor = palette.particle
    ctx.shadowBlur = 12 * view.scale
    ctx.fillStyle = palette.particle
    ctx.beginPath()
    ctx.arc(screen.x, screen.y, Math.max(1.5, 2.4 * view.scale), 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
  }
}

export function drawWorld(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  player: PlayerState,
  state: RenderState,
): ZoneHitbox[] {
  const view = createWorldView(width, height, player)
  drawBackdrop(ctx, width, height, view)
  drawGround(ctx, view)

  const items = [
    ...worldZones.map((zone) => ({ depth: zone.x + zone.y + zone.width + zone.depth, kind: 'zone' as const, zone })),
    ...worldTrees.map((tree) => ({ depth: tree.x + tree.y + 0.5, kind: 'tree' as const, tree })),
    { depth: player.x + player.y, kind: 'player' as const },
  ].sort((a, b) => a.depth - b.depth)

  const hitboxes: ZoneHitbox[] = []
  for (const item of items) {
    if (item.kind === 'zone') {
      hitboxes.push(drawBuilding(
        ctx,
        item.zone,
        view,
        item.zone.id === state.selectedId,
        item.zone.id === state.hoveredId,
        item.zone.id === state.nearbyId,
        state.elapsed,
      ))
    } else if (item.kind === 'tree') {
      drawTree(ctx, item.tree, view, state.elapsed)
    } else {
      drawPlayer(ctx, player, view, state.elapsed)
    }
  }

  drawParticles(ctx, view, state.elapsed)
  return hitboxes
}
