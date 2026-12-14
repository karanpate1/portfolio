import { useEffect, useState, useCallback } from 'react'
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

const MAX_Z = 10.2

function getRackFocusStyle(itemZ: number, currentZ: number) {
  const delta = itemZ - currentZ
  // Visible window: from 3.4m ahead down to -1.1m behind camera
  if (delta > 3.4 || delta < -1.15) {
    return {
      opacity: 0,
      pointerEvents: 'none' as const,
      transform: `translate3d(0, 0, 0) scale(${delta > 0 ? 0.65 : 1.25})`,
      filter: 'blur(14px)',
      zIndex: 1,
    }
  }

  const dist = Math.abs(delta)
  const focus = Math.max(0, 1 - dist / 1.45)
  const scale = delta >= 0 ? 1 - delta * 0.12 : 1 + Math.abs(delta) * 0.22
  const blur = Math.max(0, (dist - 0.22) * 3.8)
  const opacity = delta >= 0 ? Math.max(0.08, 1 - delta * 0.28) : Math.max(0, 1 - Math.abs(delta) * 0.95)

  return {
    opacity,
    pointerEvents: (focus > 0.45 ? 'auto' : 'none') as 'auto' | 'none',
    transform: `translate3d(0, ${delta * -18}px, 0) scale(${scale.toFixed(3)})`,
    filter: `blur(${blur.toFixed(1)}px)`,
    zIndex: Math.round(20 - dist * 4),
  }
}

export function App() {
  const [lut, setLut] = useState<LutMode>('rec709')
  const [zDepth, setZDepth] = useState(0)
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)
  const [activeLayerId, setActiveLayerId] = useState(VMUKTI_EXPERIENCE.stages[0].id)

  // Sync LUT attribute for CSS theme tokens
  useEffect(() => {
    document.documentElement.setAttribute('data-lut', lut)
  }, [lut])

  // Map vertical scroll position to Z-depth on desktop
  useEffect(() => {
    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      if (scrollable <= 0) return
      const ratio = Math.min(1, Math.max(0, window.scrollY / scrollable))
      setZDepth(ratio * MAX_Z)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close modal with Escape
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

  return (
    <div className="relative min-h-screen">
      {/* Three.js Fluted Glass + 3D Aperture Corridor */}
      <FlutedDollyCanvas zDepth={zDepth} lut={lut} />

      {/* Cinema Viewfinder HUD */}
      <CinemaHUD zDepth={zDepth} lut={lut} onLutChange={setLut} onJumpTo={handleJumpTo} />

      {/* DESKTOP: 3D Camera Dolly Z-Space (hidden on mobile) */}
      <div className="hidden md:block" style={{ height: '540vh' }}>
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
                onClick={() => handleJumpTo(1.6)}
                className="inline-flex items-center gap-2.5 px-5 py-2.5 border border-[var(--accent)] text-[var(--accent)] hover:bg-[var(--accent)] hover:text-black font-mono-tech text-xs tracking-wider transition-all active:translate-y-px cursor-pointer"
              >
                <PlayheadIcon className="w-3.5 h-3.5" />
                ENTER REEL
              </button>
              <span className="font-mono-tech text-[11px] text-[var(--text-subtle)]">
                SCROLL TO DOLLY · CLICK FRAME TO INSPECT
              </span>
            </div>
          </section>

          {/* STOP 1 (Z = 1.6m - 6.6m): 6 Staggered 3D Project Frames */}
          {PROJECTS.map((project) => {
            const style = getRackFocusStyle(project.zStop, zDepth)
            const xOffset = project.side === 'left' ? '-translate-x-10 lg:-translate-x-20' : 'translate-x-10 lg:translate-x-20'

            return (
              <article
                key={project.id}
                style={style}
                className={`absolute w-full max-w-2xl px-6 ${xOffset}`}
              >
                <div
                  onClick={() => setSelectedProject(project)}
                  className="group border border-[var(--border-hairline)] bg-[var(--bg-surface)] backdrop-blur-md rounded-md overflow-hidden shadow-2xl cursor-pointer transition-transform duration-200 hover:-translate-y-0.5"
                >
                  {/* Frame Top Metadata */}
                  <div className="px-4 py-2.5 border-b border-[var(--border-hairline)] flex items-center justify-between font-mono-tech text-[11px]">
                    <div className="flex items-center gap-2.5">
                      <span className="text-[var(--accent)]">{project.scene}</span>
                      <span className="text-[var(--text-subtle)]">//</span>
                      <span className="text-[var(--text-primary)] font-medium uppercase">
                        {project.title}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-[var(--text-muted)]">
                      <span>{project.metric}</span>
                      <FocusBracketIcon className="w-3.5 h-3.5 text-[var(--accent)] opacity-70 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>

                  {/* 2.39:1 Anamorphic Visual */}
                  <div className="aspect-[21/9] w-full bg-black/35 overflow-hidden">
                    <div className="w-full h-full transition-transform duration-300 group-hover:scale-[1.02]">
                      <ProjectVisual kind={project.visual} />
                    </div>
                  </div>

                  {/* Minimal Tech Strip (House rule: no verbose caption under visual) */}
                  <div className="px-4 py-2.5 border-t border-[var(--border-hairline)] flex items-center justify-between font-mono-tech text-[10px] text-[var(--text-muted)]">
                    <div className="flex items-center gap-2">
                      {project.stack.map((tech) => (
                        <span key={tech} className="px-1.5 py-0.5 border border-[var(--border-hairline)] rounded">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <span className="text-[var(--accent)]">[ + ] INSPECT</span>
                  </div>
                </div>
              </article>
            )
          })}

          {/* STOP 2 (Z = 8.0m): VMukti Solutions 3D Layered Pipeline */}
          <section
            style={getRackFocusStyle(8.0, zDepth)}
            className="absolute w-full max-w-5xl px-8"
          >
            <div className="grid md:grid-cols-12 gap-8 items-center border border-[var(--border-hairline)] bg-[var(--bg-surface)] backdrop-blur-md p-8 rounded-md">
              <div className="md:col-span-5 space-y-4">
                <div className="font-mono-tech text-[11px] text-[var(--accent)] tracking-widest">
                  EXPERIENCE // {VMUKTI_EXPERIENCE.period}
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

              {/* Interactive Layered Planes */}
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

          {/* STOP 3 (Z = 10.0m): Film Slate Contact & Stack */}
          <section
            style={getRackFocusStyle(10.0, zDepth)}
            className="absolute w-full max-w-4xl px-8"
          >
            <div className="grid md:grid-cols-12 gap-8 border border-[var(--border-hairline)] bg-[var(--bg-surface)] backdrop-blur-md p-8 rounded-md">
              {/* Grouped Stack */}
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

              {/* Film Slate Contact */}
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
                      className="flex items-center justify-between px-4 py-2.5 border border-[var(--border-hairline)] hover:border-[var(--accent)] transition-colors rounded font-mono-tech text-xs"
                    >
                      <span className="text-[var(--text-muted)]">{link.label}</span>
                      <span className="text-[var(--text-primary)]">{link.handle} ↗</span>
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

      {/* MOBILE: Clean Vertical Rack-Focus Stack */}
      <main className="md:hidden relative z-20 px-5 pt-24 pb-16 space-y-14">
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

        <section className="space-y-5">
          <div className="font-mono-tech text-[11px] text-[var(--text-subtle)] tracking-widest">
            00:02 // SELECTED REEL
          </div>
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] rounded-md overflow-hidden"
            >
              <div className="px-3.5 py-2 border-b border-[var(--border-hairline)] flex items-center justify-between font-mono-tech text-[11px]">
                <span className="text-[var(--accent)]">{project.scene} // {project.title}</span>
                <FocusBracketIcon className="w-3.5 h-3.5 text-[var(--accent)]" />
              </div>
              <div className="aspect-[21/9] w-full bg-black/35">
                <ProjectVisual kind={project.visual} />
              </div>
            </article>
          ))}
        </section>

        <section className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 rounded-md space-y-4">
          <div className="font-mono-tech text-[11px] text-[var(--accent)]">
            {VMUKTI_EXPERIENCE.company} · {VMUKTI_EXPERIENCE.period}
          </div>
          <p className="text-xs text-[var(--text-muted)] leading-relaxed">
            {VMUKTI_EXPERIENCE.summary}
          </p>
        </section>

        <section className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 rounded-md space-y-3">
          <div className="font-mono-tech text-[11px] text-[var(--accent)]">
            SCENE: COLLABORATION // OPEN
          </div>
          {CONTACT_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="flex items-center justify-between px-3 py-2 border border-[var(--border-hairline)] rounded font-mono-tech text-xs"
            >
              <span className="text-[var(--text-muted)]">{link.label}</span>
              <span>{link.handle} ↗</span>
            </a>
          ))}
        </section>
      </main>

      <CaseStudyModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  )
}

export default App
