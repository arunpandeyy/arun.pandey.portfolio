import Image from 'next/image'
import { ArrowUpRight, Building2, Clapperboard, Droplets, HeartPulse, Lock, Presentation, Radar, Wallet } from 'lucide-react'
import { projects, type Project } from '../content/profile'
import Reveal from './Reveal'
import { Check, Section } from './ui'

const icons: Record<Project['icon'], typeof Wallet> = {
  wallet: Wallet,
  heart: HeartPulse,
  radar: Radar,
  droplets: Droplets,
  building: Building2,
  film: Clapperboard,
  presentation: Presentation,
}

const lift =
  'spotlight group brackets border border-line bg-surface transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_44px_-26px_rgba(12,96,103,0.5)]'

/** Screenshot inside a minimal browser window; confidential work gets a locked placeholder instead. */
function Preview({ p, priority = false }: { p: Project; priority?: boolean }) {
  const Icon = icons[p.icon]
  return (
    <div className="overflow-hidden border border-line bg-surface-2">
      <div className="flex items-center gap-3 border-b border-line bg-surface px-3 py-2">
        <span className="flex gap-1.5" aria-hidden>
          <span className="size-2 rounded-full bg-line-strong/20" />
          <span className="size-2 rounded-full bg-line-strong/20" />
          <span className="size-2 rounded-full bg-line-strong/20" />
        </span>
        <span className="flex min-w-0 flex-1 items-center gap-1.5 truncate bg-surface-2 px-2.5 py-1 font-mono text-[10px] text-subtle">
          <Lock size={9} className="shrink-0" />
          {p.confidential ? 'private · invite only' : p.domain}
        </span>
      </div>

      {p.image ? (
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={p.image}
            alt={`${p.title} screenshot`}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 560px, 100vw"
            className="object-cover object-top transition duration-700 ease-out group-hover:scale-[1.04]"
          />
        </div>
      ) : (
        <div className="card-panel relative grid aspect-[16/10] place-items-center">
          <div className="flex flex-col items-center gap-4">
            <span className="grid size-16 place-items-center border border-line bg-surface text-accent shadow-sm transition duration-500 group-hover:-rotate-6">
              <Icon size={28} strokeWidth={1.6} />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">confidential · login gated</span>
            <span className="flex flex-col items-center gap-1.5" aria-hidden>
              <span className="h-2 w-40 bg-line-strong/10 blur-[1px]" />
              <span className="h-2 w-28 bg-line-strong/10 blur-[1px]" />
            </span>
          </div>
        </div>
      )}
    </div>
  )
}

function Meta({ p, n, large = false }: { p: Project; n: number; large?: boolean }) {
  return (
    <>
      <div className="flex items-center gap-3">
        <span className="font-display text-sm font-bold text-accent">{String(n).padStart(2, '0')}</span>
        <span className="h-px w-6 bg-line" />
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-subtle">
          {n === 1 ? `featured · ${p.category}` : p.category}
        </span>
      </div>
      <h3 className={`mt-3 font-display font-bold text-fg ${large ? 'text-3xl sm:text-4xl' : 'text-xl sm:text-2xl'}`}>{p.title}</h3>
      <p className={`mt-3 leading-relaxed text-muted ${large ? 'text-base' : 'text-sm sm:text-[15px]'}`}>{p.summary}</p>
    </>
  )
}

function Badges({ items }: { items: string[] }) {
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {items.map((b) => (
        <span key={b} className="bg-accent-soft px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-accent">
          {b}
        </span>
      ))}
    </div>
  )
}

function Highlights({ items }: { items: string[] }) {
  if (!items.length) return null
  return (
    <ul className="mt-5 space-y-2.5">
      {items.map((h) => (
        <li key={h} className="flex gap-3 text-sm leading-relaxed text-muted">
          <Check />
          {h}
        </li>
      ))}
    </ul>
  )
}

function Footer({ p }: { p: Project }) {
  if (!p.stack.length && !p.links.length) return null
  return (
    <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-dashed border-line pt-4">
      {p.stack.length > 0 && <p className="font-mono text-xs leading-relaxed text-subtle">{p.stack.join(' · ')}</p>}
      {p.links.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {p.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className="btn-sweep inline-flex items-center gap-1.5 border border-line px-3 py-1.5 font-display text-xs font-semibold uppercase tracking-[0.1em] text-fg transition hover:border-accent hover:text-accent"
            >
              {l.label}
              <ArrowUpRight size={13} />
            </a>
          ))}
        </div>
      )}
    </div>
  )
}

export default function Projects() {
  const [featured, ...rest] = projects

  return (
    <Section
      id="projects"
      tag="featured_work"
      title={
        <>
          Selected <em className="text-accent">projects.</em>
        </>
      }
      intro="18+ projects delivered. Here are some that are live, with what I built on each."
    >
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Reveal className={`${lift} p-4 sm:p-5 lg:col-span-2`}>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-10">
            <div className="p-2 sm:p-4">
              <Meta p={featured} n={1} large />
              <Badges items={featured.badges} />
              <Highlights items={featured.highlights} />
              <Footer p={featured} />
            </div>
            <Preview p={featured} priority />
          </div>
        </Reveal>

        {rest.map((p, i) => (
          <Reveal key={p.title} delay={(i % 2) * 100} className={`${lift} flex flex-col p-4 sm:p-5`}>
            <Preview p={p} />
            <div className="flex flex-1 flex-col px-2 pt-6 pb-2 sm:px-3">
              <Meta p={p} n={i + 2} />
              <Badges items={p.badges} />
              <Highlights items={p.highlights} />
              <div className="mt-auto">
                <Footer p={p} />
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
