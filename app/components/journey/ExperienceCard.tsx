import { ArrowUpRight } from 'lucide-react'
import type { experience } from '../../content/profile'
import styles from './Journey.module.css'

type ExperienceItem = (typeof experience)[number]

export default function ExperienceCard({ item }: { item: ExperienceItem }) {
  return (
    <article className={styles.experienceCard}>
      <div className={styles.experienceMeta}>
        <span>{item.period}</span>
        {item.current && <span className={styles.currentStatus}><i aria-hidden /> Current</span>}
      </div>
      <div className={styles.experienceBody}>
        <div>
          <h3 className={styles.experienceTitle}>{item.title}</h3>
          <p className={styles.experienceCompany}>{item.company}</p>
        </div>
        <ArrowUpRight className={styles.experienceIcon} size={19} aria-hidden />
        <ul className={styles.experiencePoints}>
          {item.points.map((point) => <li key={point}>{point}</li>)}
        </ul>
        <div className={styles.experienceStack} aria-label="Technologies used">
          {item.stack.map((technology) => <span key={technology}>{technology}</span>)}
        </div>
      </div>
    </article>
  )
}
