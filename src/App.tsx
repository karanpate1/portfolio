import { useEffect, useState, useCallback, useRef, type MouseEvent } from 'react'
import {
  CONTACT_LINKS,
  PROJECTS,
  STACK_GROUPS,
  VMUKTI_EXPERIENCE,
  type LutMode,
  type ProjectItem,
} from './data/portfolio'
import { FlutedDollyCanvas } from './components/FlutedDollyCanvas'
import { CinemaHUD } from './components/CinemaHUD'
import { ProjectVisual } from './components/ProjectVisual'
import { CaseStudyModal } from './components/CaseStudyModal'
import { FocusBracketIcon, PlayheadIcon, ReticleIcon, SlateIcon } from './components/Icons'

const MAX_Z = 6.6
const Z_STOPS = [0, 2.2, 4.4, 6.6]

function getRackFocusStyle(itemZ: number, currentZ: number) {
  const delta = itemZ - currentZ
  if (delta > 3.2 || delta < -1.4) {
    return {
      opacity: 0,
      pointerEvents: 'none' as const,
      transform: `translate3d(0, 0, 0) scale(${delta > 0 ? 0.72 : 1.24})`,
      filter: 'blur(14px)',
      zIndex: 1,
    }
  }

  const dist = Math.abs(delta)
  const focus = Math.max(0, 1 - dist / 1.4)
  const scale = delta >= 0 ? 1 - delta * 0.1 : 1 + Math.abs(delta) * 0.18
  const blur = Math.max(0, (dist - 0.3) * 4.2)
  const opacity =
    delta >= 0 ? Math.max(0.06, 1 - delta * 0.34) : Math.max(0, 1 - Math.abs(delta) * 0.85)

  return {
    opacity,
    pointerEvents: (focus > 0.45 ? 'auto' : 'none') as 'auto' | 'none',
    transform: `translate3d(0, ${delta * -14}px, 0) scale(${scale.toFixed(3)})`,
    filter: `blur(${blur.toFixed(1)}px)`,
    zIndex: Math.round(20 - dist * 4),
  }
}

export function App() {
  const [lut, setLut] = useState<LutMode>('rec709')
  const [zDepth, setZDepth] = useState(0)
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)
  const [activeLayerId, setActiveLayerId] = useState(VMUKTI_EXPERIENCE.stages[0].id)
  const snapTimerRef = useRef<number | null>(null)

  useEffect(() => {
    document.documentElement.setAttribute('data-lut', lut)
  }, [lut])

  useEffect(() => {
    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      if (scrollable <= 0) return
      const ratio = Math.min(1, Math.max(0, window.scrollY / scrollable))
      const currentZ = ratio * MAX_Z
      setZDepth(currentZ)

      // Gentle magnetic snap after scroll settles (desktop only)
      if (window.innerWidth < 768) return
      if (snapTimerRef.current !== null) {
        window.clearTimeout(snapTimerRef.current)
      }
      snapTimerRef.current = window.setTimeout(() => {
        const nearestZ = Z_STOPS.reduce((prev, curr) =>
          Math.abs(curr - currentZ) < Math.abs(prev - currentZ) ? curr : prev,
        )
        if (Math.abs(nearestZ - currentZ) > 0.04) {
          const targetY = (nearestZ / MAX_Z) * scrollable
          window.scrollTo({ top: targetY, behavior: 'smooth' })
        }
      }, 140)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (snapTimerRef.current !== null) {
        window.clearTimeout(snapTimerRef.current)
      }
    }
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const handleJumpTo = useCallback((targetZ: number) => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight
    const targetY = (targetZ / MAX_Z) * scrollable
    window.scrollTo({ top: targetY, behavior: 'smooth' })
  }, [])

  const activeStage =
    VMUKTI_EXPERIENCE.stages.find((s) => s.id === activeLayerId) ?? VMUKTI_EXPERIENCE.stages[0]

  const handleSpotlightMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }

  return (
    <div className="relative min-h-screen">
      {/* Three.js Fluted Glass + 3D Aperture Corridor */}
      <FlutedDollyCanvas zDepth={zDepth} lut={lut} />

      {/* Cinema Viewfinder HUD */}
      <CinemaHUD zDepth={zDepth} lut={lut} onLutChange={setLut} onJumpTo={handleJumpTo} />

      {/* DESKTOP: Tight 4-Stop 3D Camera Dolly */}
      <div className="hidden md:block" style={{ height: '320vh' }}>
        <div className="fixed inset-0 z-20 flex items-center justify-center overflow-hidden pointer-events-none">
          {/* STOP 0 (Z = 0.0m): Hero Title Frame */}
          <section
            style={getRackFocusStyle(0, zDepth)}
            className="absolute w-full max-w-4xl px-8 transition-opacity duration-150"
          >
            <div className="font-mono-tech text-xs tracking-[0.22em] text-[var(--accent)] mb-4 flex items-center gap-2">
              <ReticleIcon className="w-3.5 h-3.5" />
              <span>COMPUTER VISION · AGENTIC SYSTEMS</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-semibold tracking-tight leading-[1.02]">
              Real-time vision pipelines &amp; multi-agent systems.
            </h1>
            <p className="mt-5 text-base text-[var(--text-muted)] max-w-xl leading-relaxed">
              Karan Patel — ML/CV Engineer. Previously scaled real-time YOLO surveillance across
              1,000+ live camera streams at VMukti Solutions.
            </p>
            <div className="mt-8 flex items-center gap-5">
              <button
                type="button"
                onClick={() => handleJumpTo(2.2)}
                className="shutter-btn inline-flex items-center gap-2.5 px-5 py-2.5 border border-[var(--accent)] text-[var(--accent)] font-mono-tech text-xs tracking-wider transition-colors active:translate-y-px cursor-pointer"
              >
                <PlayheadIcon className="w-3.5 h-3.5" />
                VIEW EXPERIENCE
              </button>
              <span className="font-mono-tech text-[11px] text-[var(--text-subtle)]">
                SCROLL TO DOLLY
              </span>
            </div>
          </section>

          {/* STOP 1 (Z = 2.2m): VMukti Solutions Experience (Promoted Right After Hero!) */}
          <section
            style={getRackFocusStyle(2.2, zDepth)}
            className="absolute w-full max-w-5xl px-8"
          >
            <div
              onMouseMove={handleSpotlightMove}
              className="spotlight-card grid md:grid-cols-12 gap-8 items-center border border-[var(--border-hairline)] bg-[var(--bg-surface)] backdrop-blur-md p-8 rounded-md"
            >
              <div className="md:col-span-5 space-y-4">
                <div className="font-mono-tech text-[11px] text-[var(--accent)] tracking-widest">
                  00:02 // EXPERIENCE · {VMUKTI_EXPERIENCE.period}
                </div>
                <h2 className="text-3xl font-semibold tracking-tight">
                  {VMUKTI_EXPERIENCE.company}
                </h2>
                <p className="font-mono-tech text-xs text-[var(--text-muted)]">
                  {VMUKTI_EXPERIENCE.role}
                </p>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                  {VMUKTI_EXPERIENCE.summary}
                </p>
              </div>

              {/* Interactive Layered Pipeline */}
              <div className="md:col-span-7 space-y-2.5">
                {VMUKTI_EXPERIENCE.stages.map((stage) => {
                  const isActive = stage.id === activeStage.id
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => setActiveLayerId(stage.id)}
                      className={`w-full text-left p-3.5 border rounded transition-all cursor-pointer ${
                        isActive
                          ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                          : 'border-[var(--border-hairline)] hover:border-[var(--text-subtle)]'
                      }`}
                    >
                      <div className="flex items-center justify-between font-mono-tech text-[11px]">
                        <span className={isActive ? 'text-[var(--accent)]' : 'text-[var(--text-subtle)]'}>
                          {stage.layer} · {stage.title}
                        </span>
                        <span className="text-[var(--text-muted)]">{stage.metric}</span>
                      </div>
                      {isActive && (
                        <p className="mt-2 text-xs text-[var(--text-muted)] leading-relaxed">
                          {stage.detail}
                        </p>
                      )}
                    </button>
                  )
                })}
              </div>
            </div>
          </section>

          {/* STOP 2 (Z = 4.4m): All 6 Projects in ONE Anamorphic Contact Sheet */}
          <section
            style={getRackFocusStyle(4.4, zDepth)}
            className="absolute w-full max-w-6xl px-8"
          >
            <div className="flex items-center justify-between mb-4 font-mono-tech text-[11px]">
              <span className="text-[var(--accent)] tracking-widest">
                00:03 // SELECTED REEL (06)
              </span>
              <span className="text-[var(--text-muted)]">CLICK ANY FRAME TO INSPECT CASE STUDY</span>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
              {PROJECTS.map((project) => (
                <article
                  key={project.id}
                  onMouseMove={handleSpotlightMove}
                  onClick={() => setSelectedProject(project)}
                  className="spotlight-card group border border-[var(--border-hairline)] bg-[var(--bg-surface)] backdrop-blur-md rounded-md overflow-hidden cursor-pointer transition-all duration-200 hover:-translate-y-0.5"
                >
                  <div className="px-3.5 py-2 border-b border-[var(--border-hairline)] flex items-center justify-between font-mono-tech text-[10px]">
                    <span className="text-[var(--text-primary)] font-medium truncate">
                      <span className="text-[var(--accent)] mr-1.5">{project.scene}</span>
                      {project.title}
                    </span>
                    <FocusBracketIcon className="w-3.5 h-3.5 shrink-0 text-[var(--accent)] opacity-70 group-hover:opacity-100" />
                  </div>

                  <div className="aspect-[21/9] w-full bg-black/35 overflow-hidden">
                    <div className="w-full h-full transition-transform duration-300 group-hover:scale-[1.03]">
                      <ProjectVisual kind={project.visual} />
                    </div>
                  </div>

                  <div className="px-3.5 py-2 border-t border-[var(--border-hairline)] flex items-center justify-between font-mono-tech text-[9px] text-[var(--text-muted)]">
                    <span className="truncate">{project.metric}</span>
                    <span className="text-[var(--accent)] shrink-0 ml-2">[ + ]</span>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* STOP 3 (Z = 6.6m): Film Slate Contact & Stack */}
          <section
            style={getRackFocusStyle(6.6, zDepth)}
            className="absolute w-full max-w-4xl px-8"
          >
            <div
              onMouseMove={handleSpotlightMove}
              className="spotlight-card grid md:grid-cols-12 gap-8 border border-[var(--border-hairline)] bg-[var(--bg-surface)] backdrop-blur-md p-8 rounded-md"
            >
              <div className="md:col-span-5 space-y-5">
                <div className="font-mono-tech text-[11px] text-[var(--text-subtle)] tracking-widest">
                  CORE_STACK
                </div>
                {STACK_GROUPS.map((group) => (
                  <div key={group.label}>
                    <div className="font-mono-tech text-[10px] text-[var(--accent)] mb-1.5">
                      {group.label}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="font-mono-tech text-[11px] px-2 py-0.5 border border-[var(--border-hairline)] text-[var(--text-muted)] rounded"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="md:col-span-7 flex flex-col justify-between border-t md:border-t-0 md:border-l border-[var(--border-hairline)] pt-6 md:pt-0 md:pl-8">
                <div>
                  <div className="flex items-center gap-2 font-mono-tech text-[11px] text-[var(--accent)] mb-3">
                    <SlateIcon className="w-4 h-4" />
                    <span>SCENE: COLLABORATION // STATUS: OPEN</span>
                  </div>
                  <h2 className="text-3xl font-semibold tracking-tight">
                    Let&apos;s build something sharp.
                  </h2>
                  <p className="mt-2 text-sm text-[var(--text-muted)]">
                    Open to ML / Computer Vision Engineering roles and ambitious AI builds.
                  </p>
                </div>

                <div className="mt-6 space-y-2.5">
                  {CONTACT_LINKS.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target={link.href.startsWith('http') ? '_blank' : undefined}
                      rel="noreferrer"
                      className="group flex items-center justify-between px-4 py-2.5 border border-[var(--border-hairline)] hover:border-[var(--accent)] transition-colors rounded font-mono-tech text-xs"
                    >
                      <span className="text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors">
                        {link.label}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[var(--text-primary)]">
                        <span>{link.handle}</span>
                        <span className="transition-transform duration-150 group-hover:translate-x-1">
                          ↗
                        </span>
                      </span>
                    </a>
                  ))}
                </div>

                <div className="mt-6 flex items-center justify-between font-mono-tech text-[10px] text-[var(--text-subtle)]">
                  <span>KARAN PATEL // 24.00 FPS</span>
                  <button
                    type="button"
                    onClick={() => handleJumpTo(0)}
                    className="text-[var(--accent)] hover:underline cursor-pointer"
                  >
                    REWIND TO 00:00:00 ↺
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* MOBILE: Full Experience Pipeline + Compact 2-Col Project Grid */}
      <main className="md:hidden relative z-20 px-5 pt-24 pb-16 space-y-10">
        <section>
          <div className="font-mono-tech text-[11px] tracking-[0.2em] text-[var(--accent)] mb-3">
            COMPUTER VISION · AGENTIC SYSTEMS
          </div>
          <h1 className="text-3xl font-semibold tracking-tight leading-tight">
            Real-time vision pipelines &amp; multi-agent systems.
          </h1>
          <p className="mt-3 text-sm text-[var(--text-muted)] leading-relaxed">
            Karan Patel — scaled YOLO surveillance across 1,000+ live streams at VMukti Solutions.
          </p>
        </section>

        <section className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] backdrop-blur-md p-5 rounded-md space-y-4">
          <div className="space-y-1.5">
            <div className="font-mono-tech text-[10px] text-[var(--accent)] tracking-widest">
              00:02 // EXPERIENCE · {VMUKTI_EXPERIENCE.period}
            </div>
            <h2 className="text-xl font-semibold tracking-tight">{VMUKTI_EXPERIENCE.company}</h2>
            <p className="font-mono-tech text-[11px] text-[var(--text-muted)]">
              {VMUKTI_EXPERIENCE.role}
            </p>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed pt-1">
              {VMUKTI_EXPERIENCE.summary}
            </p>
          </div>

          <div className="space-y-2">
            {VMUKTI_EXPERIENCE.stages.map((stage) => {
              const isActive = stage.id === activeStage.id
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveLayerId(stage.id)}
                  className={`w-full text-left p-3 border rounded transition-all cursor-pointer ${
                    isActive
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                      : 'border-[var(--border-hairline)]'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono-tech text-[10px]">
                    <span className={isActive ? 'text-[var(--accent)]' : 'text-[var(--text-subtle)]'}>
                      {stage.layer} · {stage.title}
                    </span>
                    <span className="text-[var(--text-muted)]">{stage.metric}</span>
                  </div>
                  {isActive && (
                    <p className="mt-1.5 text-[11px] text-[var(--text-muted)] leading-relaxed">
                      {stage.detail}
                    </p>
                  )}
                </button>
              )
            })}
          </div>
        </section>

        <section className="space-y-3">
          <div className="flex items-center justify-between font-mono-tech text-[10px]">
            <span className="text-[var(--accent)] tracking-widest">00:03 // SELECTED REEL</span>
            <span className="text-[var(--text-subtle)]">TAP TO INSPECT</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {PROJECTS.map((project) => (
              <article
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] backdrop-blur-md rounded-md overflow-hidden cursor-pointer active:scale-[0.98] transition-transform"
              >
                <div className="px-2.5 py-1.5 border-b border-[var(--border-hairline)] flex items-center justify-between font-mono-tech text-[9px]">
                  <span className="text-[var(--text-primary)] truncate">
                    <span className="text-[var(--accent)] mr-1">{project.scene}</span>
                    {project.title}
                  </span>
                </div>
                <div className="aspect-[16/9] w-full bg-black/35">
                  <ProjectVisual kind={project.visual} />
                </div>
                <div className="px-2.5 py-1.5 border-t border-[var(--border-hairline)] flex items-center justify-between font-mono-tech text-[8px] text-[var(--text-muted)]">
                  <span className="truncate">{project.stack[0]}</span>
                  <span className="text-[var(--accent)]">[ + ]</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] backdrop-blur-md p-5 rounded-md space-y-4">
          <div className="font-mono-tech text-[11px] text-[var(--accent)]">
            00:04 // COLLABORATION · OPEN
          </div>
          <div className="space-y-2">
            {CONTACT_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                className="flex items-center justify-between px-3 py-2 border border-[var(--border-hairline)] rounded font-mono-tech text-xs"
              >
                <span className="text-[var(--text-muted)]">{link.label}</span>
                <span>{link.handle} ↗</span>
              </a>
            ))}
          </div>
        </section>
      </main>

      <CaseStudyModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  )
}

export default App
