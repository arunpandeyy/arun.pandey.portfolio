'use client'

import { useState, type FormEvent, type ReactNode } from 'react'
import { Check, Copy, Send } from 'lucide-react'
import { profile } from '../content/profile'
import LocalTime from './LocalTime'
import Reveal from './Reveal'
import { Tag, btnPrimary } from './ui'

const field =
  'w-full border border-line bg-bg px-4 py-3 text-sm text-fg placeholder:text-subtle outline-none transition focus:border-accent'
const label = 'mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-subtle'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {}
  }

  // Opens the visitor's mail client pre-filled, so no backend or API key is needed.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = String(data.get('name') || '')
    const subject = `Portfolio enquiry from ${name}`
    const body = `${data.get('message')}\n\n— ${name} (${data.get('email')})`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  const facts: [string, ReactNode][] = [
    ['local_time', <><LocalTime /> · {profile.location}</>],
    ['current', `${profile.currentTitle} @ ${profile.currentCompany}`],
    ['stack', 'MERN · FastAPI · Web3'],
  ]

  return (
    <section id="contact" className="relative border-t border-line py-16 sm:py-20">
      <span aria-hidden className="absolute -top-px left-0 h-px w-16 bg-accent" />
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
        <Reveal>
          <Tag>let&apos;s_talk</Tag>
          <h2 className="mt-5 font-serif text-5xl leading-[1] text-fg sm:text-7xl">
            Have a system to build?
            <br />
            <em className="text-accent">Let&apos;s make it solid.</em>
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
            Whether it&apos;s a product to ship, a backend to scale or a role to fill, I&apos;d like to hear about it.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`mailto:${profile.email}`} className={btnPrimary}>
              <Send size={16} /> Get in touch
            </a>
            <button
              onClick={copyEmail}
              className="inline-flex items-center gap-2.5 border border-line bg-surface/60 px-5 py-3.5 font-mono text-sm text-muted transition hover:border-accent hover:text-accent"
            >
              {copied ? <Check size={15} className="text-ok" /> : <Copy size={15} />}
              {copied ? 'Copied!' : profile.email}
            </button>
          </div>

          <dl className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-dashed border-line pt-6">
            {facts.map(([k, v], i) => (
              <div key={k} className="flex items-center gap-2 text-sm">
                {i > 0 && <span className="mr-4 hidden text-line sm:inline">|</span>}
                <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">[{k}]</dt>
                <dd className="text-muted">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={120}>
          <form onSubmit={onSubmit} className="frame-corners space-y-5 border-2 border-line-strong bg-surface p-6 sm:p-8">
            <p className="font-display text-lg font-bold text-fg">Send a message</p>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <label className="block">
                <span className={label}>Name</span>
                <input name="name" required autoComplete="name" placeholder="Jane Doe" className={field} />
              </label>
              <label className="block">
                <span className={label}>Email</span>
                <input name="email" type="email" required autoComplete="email" placeholder="jane@company.com" className={field} />
              </label>
            </div>
            <label className="block">
              <span className={label}>Message</span>
              <textarea name="message" required rows={5} placeholder="Tell me about your project or role…" className={`${field} resize-none`} />
            </label>
            <button type="submit" className={`${btnPrimary} w-full`}>
              Send message <Send size={15} className="transition group-hover:translate-x-0.5" />
            </button>
            <p className="text-center font-mono text-[11px] text-subtle">Opens your email app with the message ready to send.</p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
