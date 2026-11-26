'use client'

import { useEffect, useRef } from 'react'

const fmt = new Intl.DateTimeFormat('en-IN', {
  hour: '2-digit',
  minute: '2-digit',
  hour12: true,
  timeZone: 'Asia/Kolkata',
})

/** Live India time, so visitors in other time zones know when a reply is likely. */
export default function LocalTime() {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const tick = () => {
      if (ref.current) ref.current.textContent = `${fmt.format(new Date())} IST`
    }
    tick()
    const id = setInterval(tick, 15_000)
    return () => clearInterval(id)
  }, [])
  return <span ref={ref} className="tabular-nums" suppressHydrationWarning>IST</span>
}
