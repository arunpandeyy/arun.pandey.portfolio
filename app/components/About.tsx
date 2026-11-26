import { modes, process, strengths } from '../content/profile'
import Reveal from './Reveal'
import { Chip, Section, Tag } from './ui'

function Ticker({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const loop = [...items, ...items]
  return (
    <div className="overflow-hidden border-b border-line bg-surface-2/60 py-3 [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]">
      <div className={`${reverse ? 'animate-marquee-reverse' : 'animate-marquee'} flex w-max gap-6`}>
        {loop.map((t, i) => (
          <span key={i} className="flex items-center gap-6 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            {t}
            <span className="text-accent" aria-hidden>◆</span>
          </span>
        ))}
      </div>
    </div>
  )
}

export default function About() {
  return (
    <Section
      id="about"
      tag="about · how_i_work"
      title={
        <>
          Two modes, <em className="text-accent">one standard.</em>
        </>
      }
      intro="I move between deep backend work and polished product surfaces. Most of what I've shipped is high-stakes: wallets that hold real funds, marketplaces that move real money, and platforms that handle sensitive evidence. Security and reliability come first."
    >
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {modes.map((m, i) => (
          <Reveal key={m.id} delay={i * 100} className="spotlight brackets min-w-0 overflow-hidden border border-line bg-surface">
            <Ticker items={m.ticker} reverse={i === 1} />
            <div className="p-7 sm:p-9">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-subtle">{m.id}</span>
              <h3 className="mt-3 font-display text-2xl font-bold uppercase tracking-[0.04em] text-fg sm:text-3xl">{m.title}</h3>
              <p className="mt-2 font-serif text-2xl italic text-accent">{m.tagline}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {m.tags.map((t) => (
                  <Chip key={t}>{t}</Chip>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-1 border-l border-t border-line sm:grid-cols-2 lg:grid-cols-5">
        {strengths.map((s, i) => (
          <Reveal key={s.title} delay={i * 60} className="spotlight border-b border-r border-line bg-surface/50 p-6">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">0{i + 1}</span>
            <h4 className="mt-3 font-display text-[15px] font-bold text-fg">{s.title}</h4>
            <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

export function Approach() {
  return (
    <Section
      id="approach"
      tag="approach"
      title={
        <>
          I design the system <em className="text-accent">before</em> the screens.
        </>
      }
    >
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {process.map((p, i) => (
          <Reveal key={p.title} delay={i * 100} className="spotlight brackets relative border border-line bg-surface p-7">
            <span className="font-display text-5xl font-bold text-accent/20">0{i + 1}</span>
            <h3 className="mt-4 font-display text-lg font-bold text-fg">{p.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{p.body}</p>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-8 border-l-2 border-accent pl-5">
        <Tag>principle</Tag>
        <p className="mt-2 max-w-2xl font-serif text-2xl italic leading-snug text-fg sm:text-3xl">
          Security and performance aren&apos;t a phase at the end. They&apos;re part of the first commit.
        </p>
      </Reveal>
    </Section>
  )
}
