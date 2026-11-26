import type { ReactNode } from 'react'
import { ArrowUpRight, Code, Mail, Map, Rocket } from 'lucide-react'
import { profile, stats } from '../content/profile'
import CountUp from './CountUp'
import SystemDiagram from './SystemDiagram'
import Typer from './Typer'
import { GithubIcon, LinkedinIcon, Tag, btnOutline, btnPrimary, iconBtn } from './ui'

// Above-the-fold content animates with pure CSS so it is visible even before JS hydrates.
function FadeUp({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <div className={`fade-up ${className}`} style={{ animationDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

/** Tiny mono annotations scattered like marks on a drafting sheet. */
function Annotations() {
  const a = 'pointer-events-none absolute hidden font-mono text-[10px] uppercase tracking-[0.15em] text-subtle/70 lg:block'
  return (
    <div aria-hidden>
      <span className={`${a} left-0 top-[118px]`}>[ coord_x_01 ]</span>
      <span className={`${a} right-0 top-[96px]`}>[ axis_y ]</span>
      <span className={`${a} left-[42%] top-[96px]`}>+</span>
      <span className={`${a} left-[34%] top-[640px]`}>⌖ grid_04</span>
      <span className={`${a} right-[8%] top-[150px]`}>┌ ┐</span>
    </div>
  )
}

function Frame() {
  return (
    <div className="relative mx-auto w-full max-w-[380px] pt-6 pr-6 sm:pt-8 sm:pr-10">
      <div className="frame-corners border-2 border-line-strong bg-surface">
        <div className="flex items-center justify-between border-b border-line px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
          <span>system_overview</span>
          <span className="flex items-center gap-1.5 text-ok">
            <span className="size-1.5 rounded-full bg-ok" /> live
          </span>
        </div>
        <div className="aspect-[300/290] p-4">
          <SystemDiagram />
        </div>
      </div>

      <div className="absolute right-0 top-0 flex items-center gap-2 border border-line bg-surface px-3.5 py-2 font-mono text-sm text-muted shadow-sm">
        <Code size={15} className="text-accent" />
        npm run <span className="text-fg"><Typer words={['build', 'ship', 'scale', 'secure']} /></span>
      </div>

      <div className="absolute -bottom-5 right-0 flex items-center gap-2.5 rounded-full border border-ok/40 bg-surface px-4 py-2.5 text-sm font-medium text-ok shadow-[0_0_24px_-6px_var(--ok)]">
        <span className="relative flex size-2.5">
          <span className="ping-soft absolute inline-flex size-full rounded-full bg-ok opacity-60" />
          <span className="relative inline-flex size-2.5 rounded-full bg-ok" />
        </span>
        Shipping at {profile.currentCompany}
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="top" className="relative pt-28 pb-14 sm:pt-36 sm:pb-16">
      <Annotations />

      <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <div className="min-w-0">
          <FadeUp className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
            <Tag className="font-semibold">the_engineering_journey</Tag>
            <span className="font-display text-lg text-muted sm:text-xl">Hello there, I&apos;m</span>
          </FadeUp>

          <FadeUp delay={80}>
            <h1 className="relative mt-5 inline-block font-serif text-[3.6rem] leading-[0.95] tracking-tight text-fg sm:text-8xl">
              Arun Pandey
              <span aria-hidden className="underline-in absolute -bottom-2 left-0 h-[7px] w-full bg-accent/75" />
            </h1>
          </FadeUp>

          <FadeUp delay={160}>
            <p className="mt-8 font-mono text-xs uppercase tracking-[0.16em] text-muted sm:text-[13px]">
              {profile.currentTitle} @ {profile.currentCompany} · {profile.experienceYears} yrs in software engineering
            </p>
            <p className="mt-3 font-display text-xl font-semibold text-fg sm:text-[1.65rem]">
              Full Stack Developer ·{' '}
              <span className="bg-accent px-2 py-0.5 text-accent-fg [box-decoration-break:clone]">MERN, FastAPI &amp; Web3</span>
            </p>
          </FadeUp>

          <FadeUp delay={240}>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              From idea to production, I architect secure, scalable products—from non-custodial Chrome extension
              wallets to multi-role marketplaces with payments and AI-assisted workflows.{' '}
              <span className="font-medium text-fg">I own features end to end, from schema to UI.</span>
            </p>
          </FadeUp>

          <FadeUp delay={300} className="mt-9 flex flex-wrap gap-3">
            <a href="#architect" className={btnPrimary}>
              <Rocket size={16} /> Start mission
              <ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a href="/journey" className={btnOutline}>
              <Map size={16} /> Explore My Career Journey
              <ArrowUpRight size={16} />
            </a>
            <a href="#contact" className={btnOutline}>
              <Mail size={16} /> Contact
            </a>
          </FadeUp>

          <FadeUp delay={360} className="mt-9 flex items-center gap-3">
            <span className="mr-2 text-sm text-muted">Connect:</span>
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className={iconBtn}>
              <GithubIcon className="size-4" />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className={iconBtn}>
              <LinkedinIcon className="size-4" />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email" className={iconBtn}>
              <Mail size={16} />
            </a>
          </FadeUp>
        </div>

        <FadeUp delay={200} className="min-w-0">
          <Frame />
        </FadeUp>
      </div>

      <FadeUp delay={420} className="mt-20 grid grid-cols-2 border-l border-t border-line lg:grid-cols-4">
        {stats.map((s, i) => (
          <div key={s.label} className="spotlight group border-b border-r border-line bg-surface/50 p-5 sm:p-7">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">metric_0{i + 1}</span>
            <p className="mt-3 font-display text-3xl font-bold tracking-tight text-fg transition group-hover:text-accent sm:text-5xl">
              <CountUp value={s.value} />
            </p>
            <p className="mt-1.5 text-sm leading-snug text-muted">{s.label}</p>
          </div>
        ))}
      </FadeUp>
    </section>
  )
}
