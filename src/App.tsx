import { useEffect, useRef, useState } from 'react'
import { PROJECTS, type LutMode, type ProjectItem } from './data/portfolio'
import { OrbitalGlassCanvas } from './components/OrbitalGlassCanvas'
import { ProjectVisual } from './components/ProjectVisual'
import { CaseStudyModal } from './components/CaseStudyModal'
import { PipelineDrawer, SlateDrawer } from './components/StudioDrawers'
import { FocusBracketIcon, ReticleIcon } from './components/Icons'

type ActiveDrawer = 'none' | 'pipeline' | 'slate'

export function App() {
  const [lut, setLut] = useState<LutMode>('raw')
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)
  const [drawer, setDrawer] = useState<ActiveDrawer>('none')
  const anchorRefs = useRef<(HTMLButtonElement | null)[]>([])

  useEffect(() => {
    document.documentElement.setAttribute('data-lut', lut)
  }, [lut])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null)
        setDrawer('none')
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const hoveredProject = hoveredIdx !== null ? PROJECTS[hoveredIdx] : null

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Subtle film grain & corner viewfinder brackets */}
      <div className="film-grain pointer-events-none fixed inset-0 z-40" />
      <div className="pointer-events-none fixed inset-4 sm:inset-6 z-30">
        <span className="absolute top-0 left-0 w-3.5 h-3.5 border-t border-l border-[var(--border-hairline)]" />
        <span className="absolute top-0 right-0 w-3.5 h-3.5 border-t border-r border-[var(--border-hairline)]" />
        <span className="absolute bottom-0 left-0 w-3.5 h-3.5 border-b border-l border-[var(--border-hairline)]" />
        <span className="absolute bottom-0 right-0 w-3.5 h-3.5 border-b border-r border-[var(--border-hairline)]" />
      </div>

      {/* Top Minimal Telemetry */}
      <header className="fixed top-0 inset-x-0 z-30 px-7 sm:px-10 py-6 flex items-center justify-between pointer-events-none font-mono-tech text-[11px] text-[var(--text-muted)]">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
          <span>REC · 24.00 FPS</span>
        </div>
        <div>OPTICAL STUDIO // CLICK ANY LENS</div>
      </header>

      {/* DESKTOP: 3D Orbital Glass Lenses + Screen-Projected Clickable Reticles */}
      <div className="hidden md:block">
        <OrbitalGlassCanvas lut={lut} hoveredIndex={hoveredIdx} anchorRefs={anchorRefs} />

        {/* Screen-space interactive lens tags locked to each orbiting 3D sphere */}
        <div className="fixed inset-0 z-20 pointer-events-none">
          {PROJECTS.map((project, idx) => (
            <button
              key={project.id}
              ref={(el) => {
                anchorRefs.current[idx] = el
              }}
              type="button"
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              onClick={() => setSelectedProject(project)}
              className="pointer-events-auto absolute top-0 left-0 flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] backdrop-blur-md shadow-sm hover:border-[var(--accent)] transition-colors cursor-pointer"
            >
              <span className="font-mono-tech text-[10px] text-[var(--accent)]">
                {project.scene}
              </span>
              <span className="text-[11px] font-medium whitespace-nowrap">
                {project.title}
              </span>
              <FocusBracketIcon className="w-3 h-3 text-[var(--text-subtle)]" />
            </button>
          ))}
        </div>

        {/* Centered Editorial Bio */}
        <main className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 text-center pointer-events-none">
          <div className="max-w-lg space-y-3">
            <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.2em] text-[var(--accent)]">
              <ReticleIcon className="w-3.5 h-3.5" />
              <span>COMPUTER VISION · AGENTIC SYSTEMS</span>
            </div>
            <h1 className="text-4xl lg:text-5xl font-semibold tracking-tight">Karan Patel</h1>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed">
              ML &amp; Computer Vision Engineer building real-time perception pipelines and
              multi-agent workflows. Previously scaled 1,000+ live camera streams at VMukti Solutions.
            </p>
          </div>

          {/* Live Hover Preview Card (appears softly below bio when hovering a lens) */}
          {hoveredProject && (
            <div className="mt-6 w-80 border border-[var(--border-hairline)] bg-[var(--bg-elevated)] backdrop-blur-md rounded-lg overflow-hidden shadow-xl">
              <div className="aspect-[21/9] w-full bg-black/80">
                <ProjectVisual kind={hoveredProject.visual} />
              </div>
              <div className="px-3 py-2 flex items-center justify-between font-mono-tech text-[10px] text-[var(--text-muted)]">
                <span>{hoveredProject.metric}</span>
                <span className="text-[var(--accent)]">CLICK TO INSPECT</span>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* MOBILE: Clean Gallery Stack */}
      <main className="md:hidden relative z-20 px-5 pt-20 pb-28 space-y-8">
        <div className="space-y-2">
          <div className="font-mono-tech text-[11px] text-[var(--accent)] tracking-widest">
            COMPUTER VISION · AGENTIC SYSTEMS
          </div>
          <h1 className="text-3xl font-semibold tracking-tight">Karan Patel</h1>
          <p className="text-sm text-[var(--text-muted)]">
            ML &amp; Computer Vision Engineer. Scaled 1,000+ camera streams at VMukti Solutions.
          </p>
        </div>

        <div className="space-y-4">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] rounded-lg overflow-hidden"
            >
              <div className="px-3.5 py-2 border-b border-[var(--border-hairline)] flex items-center justify-between font-mono-tech text-[11px]">
                <span className="text-[var(--accent)]">
                  {project.scene} // {project.title}
                </span>
                <FocusBracketIcon className="w-3.5 h-3.5 text-[var(--accent)]" />
              </div>
              <div className="aspect-[21/9] w-full bg-black/80">
                <ProjectVisual kind={project.visual} />
              </div>
            </article>
          ))}
        </div>
      </main>

      {/* Floating Bottom Pill Dock */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 flex items-center gap-1 p-1.5 rounded-full bg-[#111113]/90 text-zinc-100 border border-white/15 backdrop-blur-xl shadow-2xl font-mono-tech text-[11px]">
        <button
          type="button"
          onClick={() => {
            setDrawer('none')
            setSelectedProject(PROJECTS[0])
          }}
          className="px-3.5 py-1.5 rounded-full hover:bg-white/10 transition-colors cursor-pointer flex items-center gap-1.5"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
          REEL
        </button>
        <button
          type="button"
          onClick={() => setDrawer(drawer === 'pipeline' ? 'none' : 'pipeline')}
          className={`px-3.5 py-1.5 rounded-full transition-colors cursor-pointer ${
            drawer === 'pipeline' ? 'bg-[var(--accent)] text-black font-medium' : 'hover:bg-white/10'
          }`}
        >
          PIPELINE
        </button>
        <button
          type="button"
          onClick={() => setDrawer(drawer === 'slate' ? 'none' : 'slate')}
          className={`px-3.5 py-1.5 rounded-full transition-colors cursor-pointer ${
            drawer === 'slate' ? 'bg-[var(--accent)] text-black font-medium' : 'hover:bg-white/10'
          }`}
        >
          SLATE
        </button>
        <div className="w-px h-4 bg-white/15 mx-1" />
        <button
          type="button"
          onClick={() => setLut(lut === 'raw' ? 'rec709' : 'raw')}
          className="px-3 py-1.5 rounded-full hover:bg-white/10 transition-colors cursor-pointer text-zinc-400 hover:text-white"
        >
          {lut === 'raw' ? 'DARK' : 'LIGHT'}
        </button>
      </nav>

      <CaseStudyModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <PipelineDrawer open={drawer === 'pipeline'} onClose={() => setDrawer('none')} />
      <SlateDrawer open={drawer === 'slate'} onClose={() => setDrawer('none')} />
    </div>
  )
}

export default App
