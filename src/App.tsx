import { useEffect, useState } from 'react'
import {
  CONTACT_LINKS,
  PROJECTS,
  STACK_GROUPS,
  VMUKTI_EXPERIENCE,
} from './data/portfolio'
import { OpticalLoupePlate } from './components/OpticalLoupePlate'
import { ApertureIcon, SlateIcon } from './components/Icons'

export function App() {
  const [plateIndex, setPlateIndex] = useState(0)
  const [activeStageId, setActiveStageId] = useState(VMUKTI_EXPERIENCE.stages[0].id)

  const currentProject = PROJECTS[plateIndex]
  const activeStage =
    VMUKTI_EXPERIENCE.stages.find((s) => s.id === activeStageId) ?? VMUKTI_EXPERIENCE.stages[0]

  const prevPlate = () =>
    setPlateIndex((i) => (i - 1 + PROJECTS.length) % PROJECTS.length)
  const nextPlate = () =>
    setPlateIndex((i) => (i + 1) % PROJECTS.length)

  // Keyboard arrow navigation between storyboard plates
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setPlateIndex((i) => (i + 1) % PROJECTS.length)
      } else if (e.key === 'ArrowLeft') {
        setPlateIndex((i) => (i - 1 + PROJECTS.length) % PROJECTS.length)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <div className="relative min-h-screen">
      <div className="paper-grain pointer-events-none fixed inset-0 z-40" />

      {/* Editorial Header */}
      <header className="relative z-20 max-w-6xl mx-auto px-6 pt-10 pb-8 border-b border-[var(--rule-line)] text-center">
        <h1 className="font-serif-editorial text-5xl sm:text-6xl tracking-tight text-[var(--ink-primary)]">
          Karan Patel
        </h1>
        <p className="mt-2 font-mono-tech text-[11px] tracking-[0.22em] text-[var(--ink-muted)] uppercase">
          ML Engineer · Computer Vision · Agentic Systems
        </p>

        <nav className="mt-6 flex flex-wrap items-center justify-center gap-6 font-mono-tech text-xs text-[var(--ink-muted)]">
          <a href="#storyboard" className="hover:text-[var(--accent)] transition-colors">
            STORYBOARD
          </a>
          <a href="#index" className="hover:text-[var(--accent)] transition-colors">
            INDEX (06)
          </a>
          <a href="#pipeline" className="hover:text-[var(--accent)] transition-colors">
            VMUKTI PIPELINE
          </a>
          <a href="#contact" className="hover:text-[var(--accent)] transition-colors">
            CONTACT
          </a>
        </nav>
      </header>

      <main className="relative z-20 max-w-6xl mx-auto px-6 py-12 space-y-20">
        {/* OPEN 2-PAGE STORYBOARD SPREAD */}
        <section id="storyboard" className="space-y-5">
          {/* Spread Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4 font-mono-tech text-xs">
            <div className="flex items-center gap-1.5">
              {PROJECTS.map((proj, idx) => (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => setPlateIndex(idx)}
                  className={`px-2.5 py-1 border rounded transition-colors cursor-pointer ${
                    idx === plateIndex
                      ? 'border-[var(--accent)] bg-[var(--accent)] text-[#FBF8F1]'
                      : 'border-[var(--rule-line)] text-[var(--ink-muted)] hover:border-[var(--ink-primary)]'
                  }`}
                >
                  {proj.scene}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevPlate}
                className="px-3 py-1 border border-[var(--rule-line)] hover:border-[var(--ink-primary)] rounded cursor-pointer transition-colors"
              >
                ← PREV
              </button>
              <button
                type="button"
                onClick={nextPlate}
                className="px-3 py-1 border border-[var(--rule-line)] hover:border-[var(--ink-primary)] rounded cursor-pointer transition-colors"
              >
                NEXT →
              </button>
            </div>
          </div>

          {/* Physical 2-Page Notebook Spread */}
          <div className="relative grid lg:grid-cols-12 border border-[var(--rule-line)] bg-[var(--paper-sheet)] shadow-xl rounded-sm overflow-hidden">
            {/* Subtle Center Spine Shadow on Desktop */}
            <div className="hidden lg:block pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-8 notebook-spine z-10" />

            {/* LEFT PAGE: Engineering Brief */}
            <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[var(--rule-line)]">
              <div className="space-y-5">
                <div className="font-mono-tech text-[11px] text-[var(--accent)] tracking-widest">
                  PLATE {currentProject.scene} / 06 · {currentProject.category}
                </div>

                <h2 className="font-serif-editorial text-4xl text-[var(--ink-primary)] leading-none">
                  {currentProject.title}
                </h2>

                <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                  {currentProject.summary}
                </p>

                <div className="pt-4 border-t border-[var(--rule-line)]">
                  <div className="flex items-center gap-2 font-mono-tech text-[10px] text-[var(--ink-subtle)] mb-2.5">
                    <ApertureIcon className="w-3.5 h-3.5 text-[var(--accent)]" />
                    PIPELINE ARCHITECTURE
                  </div>
                  <ol className="space-y-1.5 font-mono-tech text-xs text-[var(--ink-muted)]">
                    {currentProject.architecture.map((step, idx) => (
                      <li key={step} className="flex items-center gap-2.5">
                        <span className="text-[var(--accent)]">0{idx + 1}</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="pt-4 border-t border-[var(--rule-line)]">
                  <div className="font-mono-tech text-[10px] text-[var(--ink-subtle)] mb-1.5">
                    FIELD NOTE
                  </div>
                  <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
                    {currentProject.challenge}
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-[var(--rule-line)] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {currentProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-tech text-[10px] px-2 py-0.5 border border-[var(--rule-line)] text-[var(--ink-muted)] rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {currentProject.repoUrl ? (
                  <a
                    href={currentProject.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono-tech text-xs text-[var(--accent)] hover:underline"
                  >
                    GITHUB ↗
                  </a>
                ) : (
                  <span className="font-mono-tech text-[10px] text-[var(--ink-subtle)]">
                    PRODUCTION WORK
                  </span>
                )}
              </div>
            </div>

            {/* RIGHT PAGE: Interactive Optical Loupe Plate */}
            <div className="lg:col-span-7 p-7 sm:p-10 relative">
              <OpticalLoupePlate
                kind={currentProject.visual}
                scene={currentProject.scene}
                metric={currentProject.metric}
              />

              {/* Subtle curled page corner affordance */}
              <button
                type="button"
                onClick={nextPlate}
                title="Turn to next plate"
                className="hidden sm:block absolute bottom-0 right-0 w-10 h-10 bg-gradient-to-tl from-[var(--paper-edge)] via-[var(--paper-bg)] to-transparent border-t border-l border-[var(--rule-line)] cursor-pointer hover:from-[var(--accent-soft)] transition-colors"
              />
            </div>
          </div>
        </section>

        {/* EDITORIAL PLATE INDEX (Quick Recruiter Skim) */}
        <section id="index" className="space-y-6">
          <div className="flex items-center justify-between border-b border-[var(--rule-line)] pb-3">
            <h2 className="font-serif-editorial text-3xl">Plate Index</h2>
            <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
              CLICK ANY ENTRY TO FLIP STORYBOARD
            </span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PROJECTS.map((project, idx) => {
              const active = idx === plateIndex
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => {
                    setPlateIndex(idx)
                    document.getElementById('storyboard')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                  className={`text-left p-4 border rounded-sm transition-all cursor-pointer ${
                    active
                      ? 'border-[var(--accent)] bg-[var(--paper-sheet)] shadow-sm'
                      : 'border-[var(--rule-line)] bg-[var(--paper-sheet)]/60 hover:border-[var(--ink-primary)]'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono-tech text-[10px] text-[var(--ink-muted)] mb-1.5">
                    <span className={active ? 'text-[var(--accent)]' : ''}>
                      PLATE {project.scene}
                    </span>
                    <span>{project.metric}</span>
                  </div>
                  <div className="font-medium text-base text-[var(--ink-primary)]">
                    {project.title}
                  </div>
                </button>
              )
            })}
          </div>
        </section>

        {/* VMUKTI SOLUTIONS — FIELD NOTES */}
        <section
          id="pipeline"
          className="border border-[var(--rule-line)] bg-[var(--paper-sheet)] p-7 sm:p-10 rounded-sm"
        >
          <div className="grid md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-5 space-y-3">
              <div className="font-mono-tech text-[11px] text-[var(--accent)] tracking-widest">
                EXPERIENCE // {VMUKTI_EXPERIENCE.period}
              </div>
              <h2 className="font-serif-editorial text-4xl">{VMUKTI_EXPERIENCE.company}</h2>
              <p className="font-mono-tech text-xs text-[var(--ink-muted)]">
                {VMUKTI_EXPERIENCE.role}
              </p>
              <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                {VMUKTI_EXPERIENCE.summary}
              </p>
            </div>

            <div className="md:col-span-7 space-y-2.5">
              {VMUKTI_EXPERIENCE.stages.map((stage) => {
                const isActive = stage.id === activeStage.id
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setActiveStageId(stage.id)}
                    className={`w-full text-left p-4 border rounded-sm transition-all cursor-pointer ${
                      isActive
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                        : 'border-[var(--rule-line)] hover:border-[var(--ink-primary)]'
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono-tech text-[11px]">
                      <span className={isActive ? 'text-[var(--accent)] font-medium' : 'text-[var(--ink-primary)]'}>
                        {stage.layer} · {stage.title}
                      </span>
                      <span className="text-[var(--ink-muted)]">{stage.metric}</span>
                    </div>
                    {isActive && (
                      <p className="mt-2 text-xs text-[var(--ink-muted)] leading-relaxed">
                        {stage.detail}
                      </p>
                    )}
                  </button>
                )
              })}
            </div>
          </div>
        </section>

        {/* COLOPHON & CONTACT */}
        <footer
          id="contact"
          className="border-t border-[var(--rule-line)] pt-12 pb-8 grid md:grid-cols-12 gap-10"
        >
          <div className="md:col-span-5 space-y-4">
            <div className="font-mono-tech text-[11px] text-[var(--ink-subtle)] tracking-widest">
              TECHNICAL STACK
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
                      className="font-mono-tech text-[11px] px-2 py-0.5 border border-[var(--rule-line)] text-[var(--ink-muted)] rounded-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="md:col-span-7 space-y-5">
            <div className="flex items-center gap-2 font-mono-tech text-[11px] text-[var(--accent)]">
              <SlateIcon className="w-4 h-4" />
              <span>SCENE: COLLABORATION // STATUS: AVAILABLE</span>
            </div>
            <h2 className="font-serif-editorial text-4xl">Let&apos;s build something sharp.</h2>
            <div className="space-y-2.5">
              {CONTACT_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  className="flex items-center justify-between px-4 py-2.5 border border-[var(--rule-line)] bg-[var(--paper-sheet)] hover:border-[var(--accent)] transition-colors rounded-sm font-mono-tech text-xs"
                >
                  <span className="text-[var(--ink-muted)]">{link.label}</span>
                  <span>{link.handle} ↗</span>
                </a>
              ))}
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}

export default App
