import type { ReactNode, SVGProps } from 'react'
import Reveal from './Reveal'

/** Mono, bracketed, uppercase label — the site's signature "blueprint" annotation. */
export function Tag({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <span className={`font-mono text-[11px] uppercase tracking-[0.18em] text-accent ${className}`}>[ {children} ]</span>
  )
}

export function Section({
  id,
  tag,
  title,
  intro,
  children,
  className = '',
}: {
  id: string
  tag: string
  title: ReactNode
  intro?: string
  children: ReactNode
  className?: string
}) {
  return (
    <section id={id} className={`relative border-t border-line py-16 sm:py-20 ${className}`}>
      <span aria-hidden className="absolute -top-px left-0 h-px w-16 bg-accent" />
      <Reveal className="mb-10 max-w-2xl sm:mb-12">
        <Tag>{tag}</Tag>
        <h2 className="mt-4 font-serif text-4xl leading-[1.05] text-fg sm:text-6xl">{title}</h2>
        {intro && <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{intro}</p>}
      </Reveal>
      {children}
    </section>
  )
}

export const btnPrimary =
  'btn-sheen group inline-flex items-center justify-center gap-2.5 bg-accent px-6 py-3.5 font-display text-sm font-semibold uppercase tracking-[0.12em] text-accent-fg transition hover:brightness-110 active:translate-y-px'
export const btnOutline =
  'btn-sweep group inline-flex items-center justify-center gap-2.5 border border-line-strong/25 bg-surface/60 px-6 py-3.5 font-display text-sm font-semibold uppercase tracking-[0.12em] text-muted transition hover:border-accent hover:text-accent active:translate-y-px'
export const iconBtn =
  'grid size-10 place-items-center border border-line bg-surface/60 text-muted transition hover:border-accent hover:text-accent'

export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center border border-line bg-surface-2/70 px-2.5 py-1 font-mono text-[11px] text-muted">
      {children}
    </span>
  )
}

export function Check() {
  return <span className="shrink-0 font-mono text-xs text-accent">[✓]</span>
}

export function GithubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  )
}

export function LinkedinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  )
}
