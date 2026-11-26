'use client'

import { useEffect, useMemo, useState } from 'react'
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Database,
  Globe2,
  Layers3,
  Network,
  Pause,
  Play,
  RotateCcw,
  Server,
  Workflow,
  Zap,
} from 'lucide-react'
import {
  architectureCaseStudy,
  architectureConnections,
  architectureNodes,
  type ArchitectureNodeId,
} from '../../content/architecture'
import styles from './ArchitectureLab.module.css'

type ScenarioId = 'read' | 'write' | 'async'
type CacheResult = 'hit' | 'miss'

type ScenarioStep = {
  component: ArchitectureNodeId
  action: string
  result: string
}

const icons = {
  frontend: Globe2,
  gateway: Network,
  services: Server,
  database: Database,
  redis: Zap,
  queue: Workflow,
}

const scenarios: Record<ScenarioId, { label: string; description: string }> = {
  read: { label: 'Read data', description: 'Fetch a therapist profile and return the result to the browser.' },
  write: { label: 'Save a booking', description: 'Validate and persist an appointment, then publish follow-up work.' },
  async: { label: 'Queue background work', description: 'Accept a task quickly and hand longer processing to a worker.' },
}

const paths: Record<ScenarioId, Record<CacheResult, ScenarioStep[]>> = {
  read: {
    hit: [
      { component: 'frontend', action: 'The browser requests a profile.', result: 'GET /profiles/42' },
      { component: 'gateway', action: 'The API boundary validates the request and applies access policy.', result: 'Request accepted' },
      { component: 'services', action: 'The profile service checks its read path.', result: 'Cache lookup' },
      { component: 'redis', action: 'Redis has a fresh cached profile.', result: 'Cache hit · skip database read' },
      { component: 'services', action: 'The service shapes the response.', result: 'Profile ready' },
      { component: 'frontend', action: 'The browser renders the returned profile.', result: '200 · profile displayed' },
    ],
    miss: [
      { component: 'frontend', action: 'The browser requests a profile.', result: 'GET /profiles/42' },
      { component: 'gateway', action: 'The API boundary validates the request and applies access policy.', result: 'Request accepted' },
      { component: 'services', action: 'The profile service checks its read path.', result: 'Cache lookup' },
      { component: 'redis', action: 'No fresh profile is cached, so the service falls back to durable storage.', result: 'Cache miss · read-through' },
      { component: 'database', action: 'The database returns the authoritative profile record.', result: 'Record found' },
      { component: 'redis', action: 'The service caches the result with an expiry before responding.', result: 'Cache populated' },
      { component: 'services', action: 'The service shapes the response.', result: 'Profile ready' },
      { component: 'frontend', action: 'The browser renders the returned profile.', result: '200 · profile displayed' },
    ],
  },
  write: {
    hit: [
      { component: 'frontend', action: 'The client submits an appointment booking.', result: 'POST /bookings' },
      { component: 'gateway', action: 'The API validates identity, payload, and request limits.', result: 'Request accepted' },
      { component: 'services', action: 'The booking service checks availability and applies business rules.', result: 'Booking validated' },
      { component: 'database', action: 'The booking is stored durably within the appropriate transaction boundary.', result: 'Booking committed' },
      { component: 'queue', action: 'Follow-up work is published outside the user-facing request.', result: 'Confirmation work queued' },
      { component: 'frontend', action: 'The client receives the booking result.', result: '201 · booking confirmed' },
    ],
    miss: [
      { component: 'frontend', action: 'The client submits an appointment booking.', result: 'POST /bookings' },
      { component: 'gateway', action: 'The API validates identity, payload, and request limits.', result: 'Request accepted' },
      { component: 'services', action: 'The booking service checks availability and applies business rules.', result: 'Booking validated' },
      { component: 'database', action: 'The booking is stored durably within the appropriate transaction boundary.', result: 'Booking committed' },
      { component: 'queue', action: 'Follow-up work is published outside the user-facing request.', result: 'Confirmation work queued' },
      { component: 'frontend', action: 'The client receives the booking result.', result: '201 · booking confirmed' },
    ],
  },
  async: {
    hit: [
      { component: 'frontend', action: 'The client requests a longer-running task.', result: 'POST /tasks' },
      { component: 'gateway', action: 'The API checks access and validates the task request.', result: 'Request accepted' },
      { component: 'services', action: 'The service creates a task record and prepares a work message.', result: 'Task accepted' },
      { component: 'database', action: 'The task state is recorded for status tracking.', result: 'Status: queued' },
      { component: 'queue', action: 'A worker consumes the message and processes work independently.', result: 'Background work started' },
      { component: 'frontend', action: 'The client gets an identifier and can check status later.', result: '202 · task queued' },
    ],
    miss: [
      { component: 'frontend', action: 'The client requests a longer-running task.', result: 'POST /tasks' },
      { component: 'gateway', action: 'The API checks access and validates the task request.', result: 'Request accepted' },
      { component: 'services', action: 'The service creates a task record and prepares a work message.', result: 'Task accepted' },
      { component: 'database', action: 'The task state is recorded for status tracking.', result: 'Status: queued' },
      { component: 'queue', action: 'A worker consumes the message and processes work independently.', result: 'Background work started' },
      { component: 'frontend', action: 'The client gets an identifier and can check status later.', result: '202 · task queued' },
    ],
  },
}

export default function ArchitectureLab() {
  const [selectedId, setSelectedId] = useState<ArchitectureNodeId>('gateway')
  const [scenario, setScenario] = useState<ScenarioId>('read')
  const [cacheResult, setCacheResult] = useState<CacheResult>('miss')
  const [stepIndex, setStepIndex] = useState(-1)
  const [playing, setPlaying] = useState(false)

  const steps = useMemo(() => paths[scenario][cacheResult], [scenario, cacheResult])
  const selectedNode = architectureNodes.find((node) => node.id === selectedId) ?? architectureNodes[1]
  const activeStep = stepIndex >= 0 ? steps[stepIndex] : null
  const activeStepIndex = activeStep ? stepIndex : steps.findIndex((step) => step.component === selectedId)

  useEffect(() => {
    if (!playing) return
    const timer = window.setTimeout(() => {
      if (stepIndex >= steps.length - 1) {
        setPlaying(false)
        return
      }
      const next = stepIndex + 1
      setStepIndex(next)
      setSelectedId(steps[next].component)
      if (next === steps.length - 1) setPlaying(false)
    }, 1100)
    return () => window.clearTimeout(timer)
  }, [playing, stepIndex, steps])

  const selectScenario = (nextScenario: ScenarioId) => {
    setScenario(nextScenario)
    setStepIndex(-1)
    setPlaying(false)
  }

  const selectCacheResult = (nextResult: CacheResult) => {
    setCacheResult(nextResult)
    setStepIndex(-1)
    setPlaying(false)
  }

  const startFlow = () => {
    setStepIndex(0)
    setSelectedId(steps[0].component)
    setPlaying(true)
  }

  const stepFlow = (direction: -1 | 1) => {
    setPlaying(false)
    const next = stepIndex < 0 ? (direction > 0 ? 0 : -1) : Math.max(-1, Math.min(steps.length - 1, stepIndex + direction))
    setStepIndex(next)
    if (next >= 0) setSelectedId(steps[next].component)
  }

  const resetFlow = () => {
    setPlaying(false)
    setStepIndex(-1)
    setSelectedId('gateway')
  }

  const selectNode = (id: ArchitectureNodeId) => {
    setPlaying(false)
    setStepIndex(-1)
    setSelectedId(id)
  }

  const activeConnections = new Set<string>()
  if (activeStepIndex >= 0) {
    const currentId = steps[activeStepIndex]?.component
    const previousId = steps[activeStepIndex - 1]?.component
    const nextId = steps[activeStepIndex + 1]?.component
    architectureConnections.forEach(({ from, to }) => {
      if ((from === currentId && to === nextId) || (from === previousId && to === currentId)) {
        activeConnections.add(`${from}-${to}`)
      }
    })
  } else {
    architectureConnections.forEach(({ from, to }) => {
      if (selectedId === from || selectedId === to) activeConnections.add(`${from}-${to}`)
    })
  }

  return (
    <section className={styles.lab} aria-labelledby="architecture-lab-title">
      <header className={styles.labHeader}>
        <div>
          <span className={styles.labEyebrow}><Layers3 size={15} aria-hidden /> Interactive system map</span>
          <h3 id="architecture-lab-title" className={styles.labTitle}>Architecture Lab</h3>
          <p className={styles.labIntro}>
            Choose a request, then step through the system. Select any component to inspect its role and the trade-offs behind it.
          </p>
        </div>
      </header>

      <div className={styles.scenarioPanel}>
        <div className={styles.scenarioHeader}>
          <div>
            <span className={styles.controlLabel}>01 / Choose a request</span>
            <p className={styles.scenarioDescription}>{scenarios[scenario].description}</p>
          </div>
          <div className={styles.scenarioChoices} role="group" aria-label="Request scenario">
            {(Object.keys(scenarios) as ScenarioId[]).map((id) => (
              <button
                type="button"
                key={id}
                onClick={() => selectScenario(id)}
                aria-pressed={scenario === id}
                className={scenario === id ? styles.scenarioChoiceActive : styles.scenarioChoice}
              >
                {scenarios[id].label}
              </button>
            ))}
          </div>
        </div>
        {scenario === 'read' && (
          <div className={styles.cacheChoices}>
            <span>Cache response</span>
            <button type="button" onClick={() => selectCacheResult('hit')} aria-pressed={cacheResult === 'hit'}>
              <Check size={13} aria-hidden /> Hit
            </button>
            <button type="button" onClick={() => selectCacheResult('miss')} aria-pressed={cacheResult === 'miss'}>
              <Database size={13} aria-hidden /> Miss · read database
            </button>
          </div>
        )}
      </div>

      <div className={styles.explorer}>
        <div className={styles.diagramPanel}>
          <div className={styles.diagramMeta}>
            <span>02 / Select a component</span>
            <span><i aria-hidden />{activeStep ? `STEP ${stepIndex + 1} OF ${steps.length}` : 'READY TO EXPLORE'}</span>
          </div>

          <div className={styles.desktopDiagram} role="group" aria-label="Interactive system architecture diagram">
            <svg className={styles.connections} viewBox="0 0 1000 380" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <marker id="architecture-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                  <path d="M0,0 L8,4 L0,8 z" />
                </marker>
              </defs>
              {architectureConnections.map((connection) => {
                const active = activeConnections.has(`${connection.from}-${connection.to}`)
                return (
                  <path
                    key={`${connection.from}-${connection.to}`}
                    d={connection.d}
                    className={active ? styles.connectionActive : styles.connection}
                    markerEnd="url(#architecture-arrow)"
                  />
                )
              })}
            </svg>

            {architectureNodes.map((node) => {
              const Icon = icons[node.id]
              const selected = node.id === selectedId
              const inFlow = stepIndex >= 0 && steps.slice(0, stepIndex + 1).some((step) => step.component === node.id)
              const isCurrentStep = activeStep?.component === node.id
              return (
                <button
                  type="button"
                  key={node.id}
                  className={`${styles.node} ${selected ? styles.nodeSelected : ''} ${inFlow ? styles.nodeInFlow : ''} ${isCurrentStep ? styles.nodeCurrent : ''}`}
                  style={{ left: `${node.position.x}%`, top: `${node.position.y}%` }}
                  onClick={() => selectNode(node.id)}
                  aria-pressed={selected}
                  aria-controls="architecture-component-details"
                >
                  <span className={styles.nodeTopline}><span>{String(architectureNodes.indexOf(node) + 1).padStart(2, '0')}</span><Icon size={18} aria-hidden /></span>
                  <span className={styles.nodeName}>{node.name}</span>
                  <span className={styles.nodeCategory}>{node.shortName}</span>
                  {isCurrentStep && <span className={styles.nodeLive}>IN REQUEST</span>}
                </button>
              )
            })}
          </div>

          <div className={styles.mobileDiagram} role="group" aria-label="Interactive system request flow">
            {architectureNodes.slice(0, 3).map((node, index) => {
              const Icon = icons[node.id]
              const selected = node.id === selectedId
              const isCurrentStep = activeStep?.component === node.id
              const inFlow = stepIndex >= 0 && steps.slice(0, stepIndex + 1).some((step) => step.component === node.id)
              return (
                <div className={styles.mobileFlowStep} key={node.id}>
                  <button
                    type="button"
                    className={`${styles.mobileNode} ${selected ? styles.nodeSelected : ''} ${inFlow ? styles.nodeInFlow : ''} ${isCurrentStep ? styles.nodeCurrent : ''}`}
                    onClick={() => selectNode(node.id)}
                    aria-pressed={selected}
                    aria-controls="architecture-component-details"
                  >
                    <span className={styles.mobileNodeNumber}>{String(index + 1).padStart(2, '0')}</span>
                    <Icon size={17} aria-hidden />
                    <span className={styles.mobileNodeCopy}><strong>{node.name}</strong><small>{node.shortName}</small></span>
                    {isCurrentStep && <span className={styles.mobileNodeLive}>HERE</span>}
                    <ArrowUpRight size={14} className={styles.mobileNodeArrow} aria-hidden />
                  </button>
                  {index < 2 && <ArrowDown className={styles.mobileArrow} size={16} aria-hidden />}
                </div>
              )
            })}
            <p className={styles.mobileBranchLabel}>SERVICE DEPENDENCIES · SELECT TO INSPECT</p>
            <div className={styles.mobileBranches}>
              {architectureNodes.slice(3).map((node, index) => {
                const Icon = icons[node.id]
                const selected = node.id === selectedId
                const isCurrentStep = activeStep?.component === node.id
                const inFlow = stepIndex >= 0 && steps.slice(0, stepIndex + 1).some((step) => step.component === node.id)
                return (
                  <button
                    type="button"
                    key={node.id}
                    className={`${styles.mobileNode} ${selected ? styles.nodeSelected : ''} ${inFlow ? styles.nodeInFlow : ''} ${isCurrentStep ? styles.nodeCurrent : ''}`}
                    onClick={() => selectNode(node.id)}
                    aria-pressed={selected}
                    aria-controls="architecture-component-details"
                  >
                    <span className={styles.mobileNodeNumber}>{String(index + 4).padStart(2, '0')}</span>
                    <Icon size={17} aria-hidden />
                    <span className={styles.mobileNodeCopy}><strong>{node.name}</strong><small>{node.shortName}</small></span>
                    {isCurrentStep && <span className={styles.mobileNodeLive}>HERE</span>}
                    <ArrowUpRight size={14} className={styles.mobileNodeArrow} aria-hidden />
                  </button>
                )
              })}
            </div>
          </div>

          <div className={styles.traceControls} aria-label="Request flow controls">
            <button
              type="button"
              className={styles.traceButton}
              onClick={() => {
                if (playing) setPlaying(false)
                else if (stepIndex >= 0 && stepIndex < steps.length - 1) setPlaying(true)
                else startFlow()
              }}
            >
              {playing ? <Pause size={15} aria-hidden /> : <Play size={15} aria-hidden />}
              {playing ? 'Pause trace' : stepIndex >= 0 && stepIndex < steps.length - 1 ? 'Resume trace' : stepIndex === steps.length - 1 ? 'Replay request' : 'Run request'}
            </button>
            <button type="button" className={styles.stepButton} onClick={() => stepFlow(-1)} disabled={stepIndex <= 0}>
              <ArrowLeft size={15} aria-hidden /> Previous step
            </button>
            <button type="button" className={styles.stepButton} onClick={() => stepFlow(1)} disabled={stepIndex >= steps.length - 1}>
              Next step <ArrowRight size={15} aria-hidden />
            </button>
            <button type="button" className={styles.resetButton} onClick={resetFlow} disabled={stepIndex < 0 && !playing}>
              <RotateCcw size={14} aria-hidden /> Reset
            </button>
            <span className={styles.traceProgress} aria-live="polite">
              {activeStep ? `${stepIndex + 1} / ${steps.length}` : 'No request running'}
            </span>
          </div>

          <p className={styles.diagramCaption}>
            Conceptual architecture. A project may use only the components that fit its requirements.
          </p>
        </div>

        <aside id="architecture-component-details" className={styles.details} aria-live="polite">
          <div className={styles.detailsTopline}>
            <span>{activeStep ? `LIVE REQUEST · ${selectedNode.category}` : selectedNode.category}</span>
            <span className={styles.detailsId}>SYS / {selectedNode.id.toUpperCase()}</span>
          </div>
          <h4 className={styles.detailsTitle}>{selectedNode.name}</h4>
          {activeStep ? (
            <div className={styles.activeStepCard}>
              <span>{activeStep.result}</span>
              <p>{activeStep.action}</p>
            </div>
          ) : (
            <p className={styles.detailsSummary}>{selectedNode.responsibility}</p>
          )}

          <div className={styles.detailBlock}>
            <h5>Design trade-off</h5>
            <p>{selectedNode.tradeoff}</p>
          </div>
          <div className={styles.detailBlock}>
            <h5>Relevant technologies</h5>
            <div className={styles.technologyList}>
              {selectedNode.technologies.map((technology) => <span key={technology}>{technology}</span>)}
            </div>
          </div>
          <div className={styles.experienceNote}>
            <span>From my experience</span>
            <p>{selectedNode.experience}</p>
          </div>
        </aside>
      </div>

      <article className={styles.caseStudy}>
        <div className={styles.caseIcon}><ArrowRight size={17} aria-hidden /></div>
        <div className={styles.caseCopy}>
          <span className={styles.caseEyebrow}>PROJECT CONNECTION · EXISTING PORTFOLIO DETAILS</span>
          <h4>{architectureCaseStudy.project}</h4>
          <p>{architectureCaseStudy.context}</p>
          <ul>
            {architectureCaseStudy.decisions.map((decision) => <li key={decision}>{decision}</li>)}
          </ul>
        </div>
      </article>
    </section>
  )
}
