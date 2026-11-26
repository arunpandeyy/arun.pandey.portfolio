'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { profile } from '../../content/profile'
import { journeyChapters } from '../../content/journey'
import styles from './Journey.module.css'

export default function JourneyShell({ children }: { children: ReactNode }) {
  const [activeChapter, setActiveChapter] = useState<string>(journeyChapters[0].id)
  const progressRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observed = journeyChapters
      .map(({ id }) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActiveChapter(visible.target.id)
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0, 0.15, 0.4, 0.7] },
    )

    observed.forEach((element) => observer.observe(element))

    let frame = 0
    const updateProgress = () => {
      frame = 0
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0
      progressRef.current?.style.setProperty('--journey-progress', String(progress))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(updateProgress)
    }

    updateProgress()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div className={styles.journey} data-theme="light">
      <a className={styles.skipLink} href="#main-content">Skip to journey</a>
      <header className={styles.header}>
        <nav className={styles.nav} aria-label="Engineering journey">
          <a className={styles.brand} href="#top" aria-label={`${profile.name} — start of journey`}>
            <span className={styles.brandMark} aria-hidden>AP</span>
            <span className={styles.brandName}>{profile.name}</span>
          </a>

          <div className={styles.chapterNav}>
            {journeyChapters.map((chapter) => (
              <a
                key={chapter.id}
                href={`#${chapter.id}`}
                aria-current={activeChapter === chapter.id ? 'step' : undefined}
                className={activeChapter === chapter.id ? styles.chapterLinkActive : styles.chapterLink}
              >
                <span>{chapter.number}</span>
                {chapter.label}
              </a>
            ))}
          </div>

          <a className={styles.contactLink} href="#contact">
            Let&apos;s talk <ArrowUpRight size={15} aria-hidden />
          </a>
        </nav>
        <div className={styles.progressTrack} aria-hidden>
          <div ref={progressRef} className={styles.progressFill} />
        </div>
      </header>

      {children}
    </div>
  )
}
