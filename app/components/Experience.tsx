import { GraduationCap } from 'lucide-react'
import { education, experience } from '../content/profile'
import Reveal from './Reveal'
import ExperienceCard from './journey/ExperienceCard'
import { Section } from './ui'

export default function Experience() {
  return (
    <Section
      id="experience"
      tag="work_log"
      title={
        <>
          Engineering <em className="text-accent">experience.</em>
        </>
      }
      intro="Production work across Web3 wallets, payments, supply-chain workflows and admin platforms."
    >
      <ol className="relative space-y-6 border-l border-line pl-6 sm:pl-10">
        {experience.map((job, i) => (
          <Reveal as="li" key={job.company} delay={i * 80} className="relative">
            <span
              aria-hidden
              className={`absolute -left-[30.5px] top-7 size-3 sm:-left-[46.5px] ${job.current ? 'bg-accent' : 'border-2 border-line-strong/40 bg-bg'}`}
            />
            <ExperienceCard item={job} />
          </Reveal>
        ))}

        <Reveal as="li" className="relative">
          <span aria-hidden className="absolute -left-[30.5px] top-6 size-3 border-2 border-line-strong/40 bg-bg sm:-left-[46.5px]" />
          <div className="flex items-start gap-4 border border-dashed border-line p-6">
            <span className="grid size-10 shrink-0 place-items-center bg-accent-soft text-accent">
              <GraduationCap size={18} />
            </span>
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">{education.year}</span>
              <h3 className="mt-1 font-display font-bold text-fg">{education.degree}</h3>
              <p className="mt-0.5 text-sm text-muted">{education.school}</p>
            </div>
          </div>
        </Reveal>
      </ol>
    </Section>
  )
}
