import type { ProjectItem } from '../data/portfolio'
import { ProjectVisual } from './ProjectVisual'
import { ApertureIcon } from './Icons'

interface CaseStudyModalProps {
  project: ProjectItem | null
  onClose: () => void
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  if (!project) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/75 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-primary)] rounded-lg overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--border-hairline)]">
          <div className="flex items-center gap-3 font-mono-tech text-xs">
            <span className="text-[var(--accent)]">SCENE {project.scene}</span>
            <span className="text-[var(--text-subtle)]">/</span>
            <span className="text-[var(--text-muted)]">{project.category}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="font-mono-tech text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            [ ESC · CLOSE ]
          </button>
        </div>

        {/* Visual Frame */}
        <div className="aspect-[21/9] w-full border-b border-[var(--border-hairline)] bg-black/40">
          <ProjectVisual kind={project.visual} />
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">{project.title}</h2>
              <p className="mt-2 text-sm text-[var(--text-muted)] leading-relaxed max-w-xl">
                {project.summary}
              </p>
            </div>
            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="font-mono-tech text-xs px-4 py-2 border border-[var(--accent)] text-[var(--accent)] hover:bg-[var(--accent)] hover:text-black transition-colors rounded"
              >
                VIEW REPOSITORY ↗
              </a>
            ) : (
              <span className="font-mono-tech text-[11px] px-3 py-1.5 border border-[var(--border-hairline)] text-[var(--text-muted)] rounded">
                PRODUCTION / PRIVATE CASE STUDY
              </span>
            )}
          </div>

          <div className="grid sm:grid-cols-2 gap-6 pt-2 border-t border-[var(--border-hairline)]">
            <div>
              <div className="flex items-center gap-2 font-mono-tech text-[11px] text-[var(--text-subtle)] mb-3">
                <ApertureIcon className="w-3.5 h-3.5 text-[var(--accent)]" />
                PIPELINE ARCHITECTURE
              </div>
              <ol className="space-y-2 text-xs font-mono-tech text-[var(--text-muted)]">
                {project.architecture.map((step, i) => (
                  <li key={step} className="flex items-center gap-2.5">
                    <span className="text-[var(--accent)]">0{i + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <div className="font-mono-tech text-[11px] text-[var(--text-subtle)] mb-3">
                ENGINEERING FOCUS
              </div>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed mb-4">
                {project.challenge}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((item) => (
                  <span
                    key={item}
                    className="font-mono-tech text-[10px] px-2 py-1 border border-[var(--border-hairline)] text-[var(--text-muted)] rounded"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
