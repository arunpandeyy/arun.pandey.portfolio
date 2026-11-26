import type { WorldPoint, WorldZone } from '../../content/world'

export type PlayerState = WorldPoint & {
  facingX: number
  facingY: number
  moving: boolean
  walkPhase: number
}

export type WorldView = {
  scale: number
  originX: number
  originY: number
  halfTileWidth: number
  halfTileHeight: number
}

export type ScreenPoint = WorldPoint

export type ZoneHitbox = {
  zone: WorldZone
  left: number
  top: number
  right: number
  bottom: number
}

export type GameInput = {
  up: boolean
  down: boolean
  left: boolean
  right: boolean
}
