import type { GameInput } from './worldTypes'

const keyMap: Record<string, keyof GameInput> = {
  w: 'up',
  arrowup: 'up',
  s: 'down',
  arrowdown: 'down',
  a: 'left',
  arrowleft: 'left',
  d: 'right',
  arrowright: 'right',
}

export class WorldInput {
  private readonly pressed = new Set<keyof GameInput>()
  private readonly onKeyDown = (event: KeyboardEvent) => {
    const key = event.key.toLowerCase()
    const direction = keyMap[key]
    if (direction) {
      event.preventDefault()
      this.pressed.add(direction)
      return
    }
    if (key === 'e' && !event.repeat) {
      event.preventDefault()
      this.onInteract()
    } else if (key === 'escape') {
      this.onEscape()
    }
  }

  private readonly onKeyUp = (event: KeyboardEvent) => {
    const direction = keyMap[event.key.toLowerCase()]
    if (direction) this.pressed.delete(direction)
  }

  constructor(
    private readonly onInteract: () => void,
    private readonly onEscape: () => void,
  ) {
    window.addEventListener('keydown', this.onKeyDown)
    window.addEventListener('keyup', this.onKeyUp)
    window.addEventListener('blur', this.clear)
  }

  get movement(): GameInput {
    return {
      up: this.pressed.has('up'),
      down: this.pressed.has('down'),
      left: this.pressed.has('left'),
      right: this.pressed.has('right'),
    }
  }

  setDirection(direction: keyof GameInput, pressed: boolean) {
    if (pressed) this.pressed.add(direction)
    else this.pressed.delete(direction)
  }

  clear = () => this.pressed.clear()

  dispose() {
    this.clear()
    window.removeEventListener('keydown', this.onKeyDown)
    window.removeEventListener('keyup', this.onKeyUp)
    window.removeEventListener('blur', this.clear)
  }
}
