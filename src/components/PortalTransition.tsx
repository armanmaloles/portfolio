import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { useReducedMotion } from 'framer-motion'

type TransitionStage = 'intro' | 'igniting' | 'opening' | 'entering' | 'complete'
type ParticleStyle = CSSProperties & {
  '--particle-angle': string
  '--particle-radius': string
  '--particle-travel': string
  '--particle-delay': string
  '--particle-duration': string
}

type FlameRay = {
  path: string
  color: string
  opacity: number
  width: number
  delay: number
}

const FLAME_COLORS = ['#ff6428', '#ff8b32', '#ffc15b', '#ffe8a0']

function flameNoise(index: number, salt: number) {
  const value = Math.sin((index + 1) * 127.1 + salt * 311.7) * 43758.5453
  return value - Math.floor(value)
}

function pointOnCircle(angle: number, radius: number) {
  return {
    x: 300 + Math.cos(angle) * radius,
    y: 300 + Math.sin(angle) * radius,
  }
}

function createFlameRays() {
  return Array.from({ length: 330 }, (_, index): FlameRay => {
    const angle = (index / 330) * Math.PI * 2 + (flameNoise(index, 1) - 0.5) * 0.05
    const innerRadius = 169 + flameNoise(index, 2) * 29
    const length = 5 + Math.pow(flameNoise(index, 3), 2.45) * 60
    const curve = 0.3 + flameNoise(index, 4) * 0.35
    const start = pointOnCircle(angle, innerRadius)
    const controlStart = pointOnCircle(angle + curve * 0.28, innerRadius + length * 0.24)
    const controlEnd = pointOnCircle(angle + curve * 0.88, innerRadius + length * 0.78)
    const end = pointOnCircle(angle + curve, innerRadius + length)

    return {
      path: `M${start.x.toFixed(1)} ${start.y.toFixed(1)} C${controlStart.x.toFixed(1)} ${controlStart.y.toFixed(1)} ${controlEnd.x.toFixed(1)} ${controlEnd.y.toFixed(1)} ${end.x.toFixed(1)} ${end.y.toFixed(1)}`,
      color: FLAME_COLORS[Math.floor(flameNoise(index, 5) * FLAME_COLORS.length)],
      opacity: 0.35 + flameNoise(index, 6) * 0.65,
      width: 0.55 + flameNoise(index, 7) * 1.55,
      delay: flameNoise(index, 8) * -1.6,
    }
  })
}

export function IntroScreen({ active, onEnter }: { active: boolean; onEnter: () => void }) {
  return (
    <section className={`intro-screen${active ? '' : ' intro-screen-exiting'}`} aria-label="Portfolio introduction">
      <div className="intro-content">
        <p className="intro-eyebrow">ARMAN MALOLES · DEVELOPER</p>
        <h1>Welcome to My Portfolio</h1>
        <p className="intro-subtitle">Step into my world of development.</p>
        <button className="intro-enter-button" type="button" onClick={onEnter} disabled={!active}>
          ENTER PORTFOLIO
          <span aria-hidden="true">↗</span>
        </button>
      </div>
    </section>
  )
}

export function PortalParticles() {
  const particles = useMemo(() => Array.from({ length: 32 }, (_, index) => index), [])

  return (
    <div className="portal-particles" aria-hidden="true">
      {particles.map((particle) => {
        const style: ParticleStyle = {
          '--particle-angle': `${(particle * 137.5) % 360}deg`,
          '--particle-radius': `${40 + (particle % 5) * 1.5}%`,
          '--particle-travel': `${88 + ((particle * 37) % 132)}px`,
          '--particle-delay': `${-((particle % 11) * 0.13)}s`,
          '--particle-duration': `${1.35 + ((particle * 17) % 13) / 10}s`,
        }
        return <span className="portal-particle" key={particle} style={style} />
      })}
    </div>
  )
}

export function MagicPortal({ stage }: { stage: Exclude<TransitionStage, 'intro' | 'complete'> }) {
  const flameLayers = useMemo(() => {
    const rays = createFlameRays()
    return [0, 1, 2].map((layer) => rays.filter((_, index) => index % 3 === layer))
  }, [])

  return (
    <div className={`magic-portal magic-portal-${stage}`} aria-hidden="true">
      <div className="portal-fire-rotator">
        <svg className="portal-fire-art" viewBox="0 0 600 600" role="presentation">
          <defs>
            <linearGradient id="portal-inner-heat" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff7429" />
              <stop offset="38%" stopColor="#fff0a5" />
              <stop offset="61%" stopColor="#ffb344" />
              <stop offset="100%" stopColor="#ff6426" />
            </linearGradient>
            <filter id="portal-fire-glow" x="-35%" y="-35%" width="170%" height="170%">
              <feGaussianBlur stdDeviation="3.5" result="softFire" />
              <feMerge>
                <feMergeNode in="softFire" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {flameLayers.map((rays, layer) => (
            <g className={`portal-flame-stream portal-flame-stream-${layer}`} key={layer}>
              {rays.map((ray, index) => (
                <path
                  d={ray.path}
                  fill="none"
                  key={index}
                  stroke={ray.color}
                  strokeLinecap="round"
                  strokeOpacity={ray.opacity}
                  strokeWidth={ray.width}
                  style={{ animationDelay: `${ray.delay}s` }}
                />
              ))}
            </g>
          ))}
          <g className="portal-inner-orbit">
            <circle
              className="portal-inner-glow"
              cx="300"
              cy="300"
              fill="none"
              filter="url(#portal-fire-glow)"
              r="174"
              stroke="#ff782d"
              strokeWidth="19"
            />
            <circle
              className="portal-inner-core"
              cx="300"
              cy="300"
              fill="none"
              r="174"
              stroke="url(#portal-inner-heat)"
              strokeWidth="6"
            />
            <circle
              className="portal-inner-trace"
              cx="300"
              cy="300"
              fill="none"
              r="180"
              stroke="#ffe59a"
              strokeDasharray="1 8 2 5 1 11"
              strokeLinecap="round"
              strokeOpacity=".86"
              strokeWidth="2"
            />
          </g>
        </svg>
      </div>
      <PortalParticles />
    </div>
  )
}

export function PortalTransition({ children }: { children: ReactNode }) {
  const [stage, setStage] = useState<TransitionStage>('intro')
  const started = useRef(false)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (stage === 'complete') return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [stage])

  useEffect(() => {
    if (stage === 'intro' || stage === 'complete') return

    const durations = reduceMotion ? [50, 50, 220] : [520, 1550, 1150]
    const nextStage: Record<Exclude<TransitionStage, 'intro' | 'complete'>, TransitionStage> = {
      igniting: 'opening',
      opening: 'entering',
      entering: 'complete',
    }
    const delay = stage === 'igniting' ? durations[0] : stage === 'opening' ? durations[1] : durations[2]
    const timer = window.setTimeout(() => setStage(nextStage[stage]), delay)

    return () => window.clearTimeout(timer)
  }, [reduceMotion, stage])

  const beginTransition = () => {
    if (started.current) return
    started.current = true
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    setStage('igniting')
  }

  return (
    <>
      <div className="portfolio-layer" inert={stage !== 'complete'} aria-hidden={stage !== 'complete'}>
        {children}
      </div>
      {stage !== 'complete' && (
        <div className={`portal-overlay portal-phase-${stage}`}>
          <span className="portal-shroud" aria-hidden="true" />
          <IntroScreen active={stage === 'intro'} onEnter={beginTransition} />
          {stage !== 'intro' && <MagicPortal stage={stage} />}
        </div>
      )}
    </>
  )
}
