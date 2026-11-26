import About, { Approach } from './components/About'
import Contact from './components/Contact'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Skills from './components/Skills'
import { SpotlightTracker } from './components/Effects'
import ArchitectureLab from './components/journey/ArchitectureLab'
import JourneyChapter from './components/journey/JourneyChapter'
import JourneyShell from './components/journey/JourneyShell'
import styles from './components/journey/Journey.module.css'

export default function Home() {
  return (
    <JourneyShell>
      <main id="main-content">
        <div className={styles.intro}>
          <Hero />
        </div>

        <JourneyChapter
          id="architect"
          number="01"
          label="The architect"
          title="Start with the system."
          intro="I work from the shape of the problem toward secure, maintainable software—connecting product decisions to the systems that support them."
        >
          <About />
          <ArchitectureLab />
          <Approach />
        </JourneyChapter>

        <JourneyChapter
          id="builder"
          number="02"
          label="The builder"
          title="Make the idea real."
          intro="Explore selected products and the technologies behind them, from full-stack platforms to Web3 applications."
        >
          <Projects />
          <Skills />
        </JourneyChapter>

        <JourneyChapter
          id="engineer"
          number="03"
          label="The engineer"
          title="Built through experience."
          intro="A configurable timeline of professional experience, education, and ways to connect."
        >
          <Experience />
          <Contact />
        </JourneyChapter>
      </main>

      <Footer />
      <div aria-hidden className="grain pointer-events-none fixed inset-0 z-[60]" />
      <SpotlightTracker />
    </JourneyShell>
  )
}
