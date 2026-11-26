'use client'

import { useEffect, useState } from 'react'
import { Briefcase, Code, FolderKanban, House, Mail, Menu, Send, User, X } from 'lucide-react'
import { profile } from '../content/profile'
import { ScrollProgress } from './Effects'
import { GithubIcon, LinkedinIcon } from './ui'

const links = [
  { id: 'top', label: 'Home', icon: House },
  { id: 'about', label: 'About', icon: User },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'skills', label: 'Skills', icon: Code },
  { id: 'contact', label: 'Contact', icon: Mail },
]

export default function Nav() {
  const [active, setActive] = useState('top')
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' },
    )
    links.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => {
      window.removeEventListener('scroll', onScroll)
      io.disconnect()
    }
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'border-b border-line bg-bg/85 backdrop-blur-md' : 'border-b border-transparent'
      }`}
    >
      <nav className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#top" aria-label="Back to top" className="flex items-center gap-3">
          <span className="grid size-10 place-items-center bg-accent font-display text-sm font-bold tracking-tight text-accent-fg">
            AP
          </span>
          <span className="hidden font-mono text-[11px] uppercase leading-tight tracking-[0.14em] text-subtle sm:block xl:hidden">
            arun
            <br />
            pandey
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map(({ id, label, icon: Icon }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={`flex items-center gap-2 px-3 py-2 font-display text-[13px] font-semibold uppercase tracking-[0.08em] transition ${
                  active === id ? 'bg-accent text-accent-fg' : 'text-muted hover:text-accent'
                }`}
              >
                <Icon size={15} strokeWidth={2} />
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1">
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hidden size-9 place-items-center text-muted transition hover:text-accent sm:grid">
            <LinkedinIcon className="size-4" />
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hidden size-9 place-items-center text-muted transition hover:text-accent sm:grid">
            <GithubIcon className="size-4" />
          </a>
          <a
            href="#contact"
            className="ml-2 hidden items-center gap-2 bg-accent px-4 py-2.5 font-display text-[13px] font-bold uppercase tracking-[0.12em] text-accent-fg transition hover:brightness-110 sm:inline-flex"
          >
            <Send size={14} /> Hire me
          </a>
          <button
            className="grid size-10 place-items-center text-muted hover:text-accent lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <ScrollProgress />

      {open && (
        <ul className="border-t border-line bg-bg/95 px-4 py-3 backdrop-blur-md lg:hidden">
          {links.map(({ id, label, icon: Icon }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 px-3 py-3 font-display text-sm font-semibold uppercase tracking-[0.08em] text-muted hover:text-accent"
              >
                <Icon size={16} /> {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
