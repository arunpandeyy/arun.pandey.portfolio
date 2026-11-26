import { skillAreas } from '../content/profile'
import Reveal from './Reveal'
import { Chip, Section } from './ui'

export default function Skills() {
  return (
    <Section
      id="skills"
      tag="technical_skills"
      title={
        <>
          Core technical <em className="text-accent">foundation.</em>
        </>
      }
      intro="The languages and tools behind the work above, and where each one was used."
    >
      <div className="grid grid-cols-1 border-l border-t border-line sm:grid-cols-2 lg:grid-cols-3">
        {skillAreas.map((a, i) => (
          <Reveal key={a.title} delay={(i % 3) * 70} className="spotlight group border-b border-r border-line bg-surface/60 p-7 transition hover:bg-surface">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">skill_0{i + 1}</span>
              <span className="h-px w-8 bg-line transition-all group-hover:w-14 group-hover:bg-accent" />
            </div>
            <h3 className="mt-4 font-display text-xl font-bold text-fg">{a.title}</h3>
            <p className="mt-1.5 text-sm text-accent">{a.usedIn}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {a.tags.map((t) => (
                <Chip key={t}>{t}</Chip>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
