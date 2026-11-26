'use client'

import { useEffect, useRef } from 'react'

/**
 * Counts a stat like "120+" or "~70%" up from zero when it scrolls into view.
 * The final value is rendered on the server, so it reads correctly without JS.
 */
export default function CountUp({ value, className = '' }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    const match = value.match(/^(\D*)(\d+)(.*)$/)
    if (!el || !match || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const [, prefix, digits, suffix] = match
    const target = Number(digits)
    let frame = 0

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        const start = performance.now()
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / 1400)
          const eased = 1 - Math.pow(1 - t, 3)
          el.textContent = `${prefix}${Math.round(target * eased)}${suffix}`
          if (t < 1) frame = requestAnimationFrame(tick)
        }
        el.textContent = `${prefix}0${suffix}`
        frame = requestAnimationFrame(tick)
      },
      { threshold: 0.6 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [value])

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {value}
    </span>
  )
}
