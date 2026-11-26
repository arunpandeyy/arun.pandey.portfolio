import { ArrowUp, Mail } from 'lucide-react'
import { profile } from '../content/profile'
import { GithubIcon, LinkedinIcon, iconBtn } from './ui'

const quick = ['about', 'experience', 'projects', 'skills', 'contact']

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface/50">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center bg-accent font-display text-sm font-bold text-accent-fg">AP</span>
            <span className="font-serif text-2xl text-fg">{profile.name}</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
            Full Stack Developer building secure, scalable products across MERN, FastAPI and Web3.
          </p>
        </div>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-subtle">Quick links</p>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
            {quick.map((q) => (
              <li key={q}>
                <a href={`#${q}`} className="capitalize text-muted transition hover:text-accent">{q}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-subtle">Connect</p>
          <a href={`mailto:${profile.email}`} className="mt-4 block break-all text-sm text-muted transition hover:text-accent">
            {profile.email}
          </a>
          <div className="mt-4 flex gap-2">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className={iconBtn}><GithubIcon className="size-4" /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className={iconBtn}><LinkedinIcon className="size-4" /></a>
            <a href={`mailto:${profile.email}`} aria-label="Email" className={iconBtn}><Mail size={16} /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-5 font-mono text-[11px] uppercase tracking-[0.14em] text-subtle sm:flex-row sm:px-6">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <a href="#top" className="inline-flex items-center gap-1.5 transition hover:text-accent">
            Back to top <ArrowUp size={13} />
          </a>
        </div>
      </div>
    </footer>
  )
}
