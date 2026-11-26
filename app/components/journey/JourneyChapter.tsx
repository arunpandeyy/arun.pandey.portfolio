import type { ReactNode } from 'react'
import styles from './Journey.module.css'

type Props = {
  id: string
  number: string
  label: string
  title: string
  intro?: string
  children: ReactNode
}

export default function JourneyChapter({ id, number, label, title, intro, children }: Props) {
  return (
    <section id={id} className={styles.chapter} aria-labelledby={`${id}-title`}>
      <div className={styles.chapterHeading}>
        <span className={styles.chapterKicker}>
          <span>{number}</span>
          {label}
        </span>
        <h2 id={`${id}-title`} className={styles.chapterTitle}>{title}</h2>
        {intro && <p className={styles.chapterIntro}>{intro}</p>}
      </div>
      <div className={styles.chapterContent}>{children}</div>
    </section>
  )
}
