'use client'

import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Compass, DoorOpen, Gamepad2, MapPin, X } from 'lucide-react'
import Link from 'next/link'
import { profile } from '../../content/profile'
import { startingPosition, worldSize, worldZones, type WorldPoint, type WorldZone } from '../../content/world'
import { findPath, getEntrance, getNearbyZone, moveSafely } from './worldCollision'
import { createWorldView, drawWorld, screenToWorld } from './WorldRenderer'
import { WorldInput } from './WorldInput'
import type { GameInput, PlayerState, ZoneHitbox } from './worldTypes'
import styles from './EngineeringWorld.module.css'

type GameState = {
  player: PlayerState
  path: WorldPoint[]
  hitboxes: ZoneHitbox[]
  selectedId: string | null
  hoveredId: string | null
  nearbyId: string | null
  visited: Set<string>
  previewId: string | null
}

const directionButtons: { key: keyof GameInput; label: string; icon: typeof ArrowUp }[] = [
  { key: 'up', label: 'Move up', icon: ArrowUp },
  { key: 'left', label: 'Move left', icon: ArrowLeft },
  { key: 'down', label: 'Move down', icon: ArrowDown },
  { key: 'right', label: 'Move right', icon: ArrowRight },
]

function getZone(id: string | null) {
  return id ? worldZones.find((zone) => zone.id === id) ?? null : null
}

export default function EngineeringWorld() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const inputRef = useRef<WorldInput | null>(null)
  const stateRef = useRef<GameState>({
    player: { ...startingPosition, facingX: 0, facingY: -1, moving: false, walkPhase: 0 },
    path: [],
    hitboxes: [],
    selectedId: null,
    hoveredId: null,
    nearbyId: null,
    visited: new Set<string>(),
    previewId: null,
  })

  const [introVisible, setIntroVisible] = useState(true)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [nearbyId, setNearbyId] = useState<string | null>(null)
  const [previewId, setPreviewId] = useState<string | null>(null)
  const [visitedIds, setVisitedIds] = useState<string[]>([])
  const [isMoving, setIsMoving] = useState(false)
  const [playerPosition, setPlayerPosition] = useState(startingPosition)

  const selectedZone = useMemo(() => getZone(hoveredId) ?? getZone(selectedId), [hoveredId, selectedId])
  const nearbyZone = useMemo(() => getZone(nearbyId), [nearbyId])
  const previewZone = useMemo(() => getZone(previewId), [previewId])
  const canInteract = Boolean(selectedId && selectedId === nearbyId)

  const openNearby = useCallback(() => {
    const game = stateRef.current
    const zone = getZone(game.nearbyId)
    if (!zone) return
    game.previewId = zone.id
    if (!game.visited.has(zone.id)) {
      game.visited.add(zone.id)
      setVisitedIds([...game.visited])
    }
    setPreviewId(zone.id)
  }, [])

  const closePreview = useCallback(() => {
    stateRef.current.previewId = null
    setPreviewId(null)
  }, [])

  useEffect(() => {
    const input = new WorldInput(openNearby, closePreview)
    inputRef.current = input
    return () => {
      input.dispose()
      inputRef.current = null
    }
  }, [openNearby, closePreview])

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d', { alpha: false })
    if (!canvas || !context) return

    let frame = 0
    let last = performance.now()
    let lastHudUpdate = 0
    let elapsed = 0
    let width = 0
    let height = 0

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = Math.round(width * pixelRatio)
      canvas.height = Math.round(height * pixelRatio)
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
    }
    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    resize()

    const render = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      elapsed += dt

      const game = stateRef.current
      const keys = inputRef.current?.movement ?? { up: false, down: false, left: false, right: false }
      let dx = Number(keys.right) + Number(keys.down) - Number(keys.left) - Number(keys.up)
      let dy = Number(keys.down) + Number(keys.left) - Number(keys.up) - Number(keys.right)
      let isMoving = dx !== 0 || dy !== 0

      if (isMoving) {
        game.path = []
        const magnitude = Math.hypot(dx, dy)
        dx = (dx / magnitude) * 3.25 * dt
        dy = (dy / magnitude) * 3.25 * dt
        game.player.facingX = Math.sign(dx)
        game.player.facingY = Math.sign(dy)
        const next = moveSafely(game.player, dx, dy)
        isMoving = Math.hypot(next.x - game.player.x, next.y - game.player.y) > 0.0001
        game.player.x = next.x
        game.player.y = next.y
      } else if (game.path.length) {
        const target = game.path[0]
        const targetX = target.x - game.player.x
        const targetY = target.y - game.player.y
        const distance = Math.hypot(targetX, targetY)
        if (distance < 0.09) {
          game.player.x = target.x
          game.player.y = target.y
          game.path.shift()
        } else {
          const travel = Math.min(distance, 3 * dt)
          dx = (targetX / distance) * travel
          dy = (targetY / distance) * travel
          game.player.facingX = Math.sign(dx)
          game.player.facingY = Math.sign(dy)
          const next = moveSafely(game.player, dx, dy)
          const moved = Math.hypot(next.x - game.player.x, next.y - game.player.y)
          game.player.x = next.x
          game.player.y = next.y
          isMoving = moved > 0.0001
          if (moved < travel * 0.35) game.path = []
        }
      }

      game.player.moving = isMoving
      if (isMoving) game.player.walkPhase += dt * 7
      game.nearbyId = getNearbyZone(game.player)?.id ?? null
      context.clearRect(0, 0, width, height)
      game.hitboxes = drawWorld(context, width, height, game.player, {
        selectedId: game.selectedId,
        hoveredId: game.hoveredId,
        nearbyId: game.nearbyId,
        elapsed,
      })

      if (now - lastHudUpdate > 120) {
        setSelectedId(game.selectedId)
        setHoveredId(game.hoveredId)
        setNearbyId(game.nearbyId)
        setIsMoving(game.player.moving)
        setPlayerPosition({ x: Math.round(game.player.x * 10000) / 10000, y: Math.round(game.player.y * 10000) / 10000 })
        lastHudUpdate = now
      }
      frame = requestAnimationFrame(render)
    }

    frame = requestAnimationFrame(render)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    if (!introVisible) return
    const timer = window.setTimeout(() => setIntroVisible(false), 5200)
    return () => window.clearTimeout(timer)
  }, [introVisible])

  const navigateTo = useCallback((destination: WorldPoint) => {
    const game = stateRef.current
    game.path = findPath(game.player, destination)
    inputRef.current?.clear()
  }, [])

  const selectZone = useCallback((zone: WorldZone, enterIfNearby = false) => {
    const game = stateRef.current
    game.hoveredId = null
    game.selectedId = zone.id
    setHoveredId(null)
    setSelectedId(zone.id)
    if (enterIfNearby && game.nearbyId === zone.id) {
      openNearby()
      return
    }
    navigateTo(getEntrance(zone))
  }, [navigateTo, openNearby])

  const handleCanvasPointerMove = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    if (event.pointerType !== 'mouse') return
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    const hit = [...stateRef.current.hitboxes].reverse().find((box) =>
      x >= box.left && x <= box.right && y >= box.top && y <= box.bottom,
    )
    const hovered = hit?.zone.id ?? null
    stateRef.current.hoveredId = hovered
    setHoveredId((current) => current === hovered ? current : hovered)
    canvas.style.cursor = hovered ? 'pointer' : 'crosshair'
  }

  const handleCanvasPointerLeave = () => {
    stateRef.current.hoveredId = null
    setHoveredId(null)
    if (canvasRef.current) canvasRef.current.style.cursor = 'crosshair'
  }

  const handleCanvasClick = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    if (introVisible || previewId) return
    const canvas = canvasRef.current
    if (!canvas) return
    canvas.focus()
    const rect = canvas.getBoundingClientRect()
    const point = { x: event.clientX - rect.left, y: event.clientY - rect.top }
    const hit = [...stateRef.current.hitboxes].reverse().find((box) =>
      point.x >= box.left && point.x <= box.right && point.y >= box.top && point.y <= box.bottom,
    )
    if (hit) {
      selectZone(hit.zone, true)
      return
    }
    const destination = screenToWorld(point, createWorldView(rect.width, rect.height, stateRef.current.player))
    if (
      destination.x >= 0 && destination.y >= 0 &&
      destination.x < worldSize.columns && destination.y < worldSize.rows
    ) navigateTo(destination)
  }

  const setTouchDirection = (direction: keyof GameInput, pressed: boolean) => {
    inputRef.current?.setDirection(direction, pressed)
    if (pressed) stateRef.current.path = []
  }

  const openSelected = () => {
    const zone = nearbyZone && nearbyZone.id === selectedId ? nearbyZone : null
    if (zone) openNearby()
  }

  return (
    <main className={styles.world} aria-label="Arun Pandey's interactive engineering campus">
      <canvas
        ref={canvasRef}
        className={styles.canvas}
        aria-label="Isometric engineering campus. Use W A S D or arrow keys to move; click destinations to walk; press E near a building to open its preview."
        role="application"
        tabIndex={0}
        onPointerMove={handleCanvasPointerMove}
        onPointerLeave={handleCanvasPointerLeave}
        onPointerDown={handleCanvasClick}
      />

      <header className={styles.topHud}>
        <div className={styles.identity}>
          <span className={styles.avatar}>AP</span>
          <div>
            <strong>{profile.name.toUpperCase()}</strong>
            <span>ENGINEERING WORLD</span>
          </div>
        </div>
        <Link className={styles.portfolioLink} href="/" aria-label="Return to portfolio">
          <ArrowLeft size={14} aria-hidden />
          <span>Portfolio</span>
        </Link>
        <div className={styles.progressHud}>
          <div className={styles.progressHeading}>
            <span>JOURNEY PROGRESS</span>
            <strong>{visitedIds.length} <i>/</i> {worldZones.length}</strong>
          </div>
          <div className={styles.progressDots} aria-label={`${visitedIds.length} of ${worldZones.length} locations explored`}>
            {worldZones.map((zone) => (
              <i key={zone.id} className={visitedIds.includes(zone.id) ? styles.progressDotVisited : styles.progressDot} />
            ))}
          </div>
        </div>
      </header>

      <div className={styles.playerStatus}>
        <span className={isMoving ? styles.statusLedMoving : styles.statusLed} />
        <span>{isMoving ? 'MOVING' : 'EXPLORING'}</span>
        <span className={styles.positionData} data-player-x={playerPosition.x} data-player-y={playerPosition.y}>
          GRID {playerPosition.x.toFixed(1)} / {playerPosition.y.toFixed(1)}
        </span>
      </div>

      <section className={styles.missionHud} aria-live="polite">
        <span className={styles.missionIcon}><Compass size={17} aria-hidden /></span>
        <div className={styles.missionCopy}>
          <span>MISSION OBJECTIVE</span>
          <strong>
            {nearbyZone
              ? `You are at ${nearbyZone.name}.`
              : selectedZone
                ? `Head to ${selectedZone.name}.`
                : 'Explore the campus. Choose a building to visit.'}
          </strong>
          <small>{nearbyZone ? 'Press E or select Enter to open a zone preview.' : 'Click a building or destination to walk there.'}</small>
        </div>
      </section>

      {selectedZone && !previewZone && (
        <aside className={styles.zonePrompt} aria-live="polite">
          <div className={styles.zonePromptHeader}>
            <MapPin size={15} aria-hidden />
            <span>{nearbyZone?.id === selectedZone.id ? 'LOCATION REACHED' : 'DESTINATION SELECTED'}</span>
          </div>
          <strong>{selectedZone.name}</strong>
          <p>{selectedZone.description}</p>
          <button type="button" onClick={openSelected} disabled={!canInteract}>
            <DoorOpen size={15} aria-hidden />
            {canInteract ? 'Enter location' : 'Moving to entrance'}
            <span>{canInteract ? 'E' : '· · ·'}</span>
          </button>
        </aside>
      )}

      <div className={styles.controlsHud}>
        <div className={styles.keyboardHints} aria-label="Keyboard controls">
          <span><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> MOVE</span>
          <span><kbd>↑</kbd><kbd>←</kbd><kbd>↓</kbd><kbd>→</kbd> MOVE</span>
          <span><kbd>E</kbd> INTERACT</span>
        </div>

        <div className={styles.touchControls} aria-label="Touch movement controls">
          <span>MOVE</span>
          <div className={styles.dpad}>
            {directionButtons.map(({ key, label, icon: Icon }) => (
              <button
                type="button"
                key={key}
                aria-label={label}
                className={`${styles.dpadButton} ${styles[`dpad${key[0].toUpperCase()}${key.slice(1)}`]}`}
                onPointerDown={(event) => {
                  event.preventDefault()
                  event.currentTarget.setPointerCapture(event.pointerId)
                  setTouchDirection(key, true)
                }}
                onPointerUp={() => setTouchDirection(key, false)}
                onPointerCancel={() => setTouchDirection(key, false)}
                onLostPointerCapture={() => setTouchDirection(key, false)}
              >
                <Icon size={18} aria-hidden />
              </button>
            ))}
          </div>
          <button type="button" className={styles.touchInteract} onClick={openSelected} disabled={!canInteract}>
            E <span>INTERACT</span>
          </button>
        </div>
      </div>

      {previewZone && (
        <div className={styles.previewBackdrop} role="presentation" onClick={closePreview}>
          <section
            className={styles.previewPanel}
            role="dialog"
            aria-modal="true"
            aria-labelledby="zone-preview-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button type="button" className={styles.previewClose} onClick={closePreview} aria-label="Close location preview">
              <X size={18} />
            </button>
            <span className={styles.previewEyebrow}><span /> LOCATION UNLOCKED</span>
            <h2 id="zone-preview-title">{previewZone.name}</h2>
            <p>{previewZone.description}</p>
            <div className={styles.previewDivider} />
            <div className={styles.previewStatus}>
              <Gamepad2 size={17} aria-hidden />
              <span>This location is discovered. Its full engineering experience will be added in a later milestone.</span>
            </div>
            <button type="button" className={styles.previewReturn} onClick={closePreview}>Return to campus</button>
          </section>
        </div>
      )}

      {introVisible && (
        <div className={styles.introOverlay}>
          <div className={styles.introPanel}>
            <span className={styles.introEyebrow}><i /> INTERACTIVE PORTFOLIO · 2D ISOMETRIC CAMPUS</span>
            <h1>Welcome to my<br /><em>Engineering World.</em></h1>
            <p>I&apos;m Arun Pandey. Explore how I design, build, execute and scale software systems.</p>
            <button type="button" onClick={() => setIntroVisible(false)}>
              Enter the world <span>↗</span>
            </button>
            <small>WASD / ARROWS TO MOVE · CLICK TO EXPLORE · E TO INTERACT</small>
          </div>
        </div>
      )}
    </main>
  )
}
