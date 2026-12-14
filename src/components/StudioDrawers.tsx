import { useState } from 'react'
import { CONTACT_LINKS, STACK_GROUPS, VMUKTI_EXPERIENCE } from '../data/portfolio'
import { SlateIcon } from './Icons'

interface PipelineDrawerProps {
  open: boolean
  onClose: () => void
}

export function PipelineDrawer({ open, onClose }: PipelineDrawerProps) {
  const [activeId, setActiveId] = useState(VMUKTI_EXPERIENCE.stages[0].id)
  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/55 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-primary)] rounded-xl p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-4 border-b border-[var(--border-hairline)]">
          <div className="font-mono-tech text-xs text-[var(--accent)]">
            EXPERIENCE // {VMUKTI_EXPERIENCE.period}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="font-mono-tech text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            [ ESC · CLOSE ]
          </button>
        </div>

        <div className="grid md:grid-cols-12 gap-8 pt-6 items-start">
          <div className="md:col-span-5 space-y-3">
            <h2 className="text-2xl font-semibold tracking-tight">{VMUKTI_EXPERIENCE.company}</h2>
            <p className="font-mono-tech text-xs text-[var(--text-muted)]">
              {VMUKTI_EXPERIENCE.role}
            </p>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed">
              {VMUKTI_EXPERIENCE.summary}
            </p>
          </div>

          <div className="md:col-span-7 space-y-2.5">
            {VMUKTI_EXPERIENCE.stages.map((stage) => {
              const isActive = stage.id === activeId
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveId(stage.id)}
                  className={`w-full text-left p-3.5 border rounded-lg transition-all cursor-pointer ${
                    isActive
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                      : 'border-[var(--border-hairline)] hover:border-[var(--text-subtle)]'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono-tech text-[11px]">
                    <span className={isActive ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]'}>
                      {stage.layer} · {stage.title}
                    </span>
                    <span className="text-[var(--text-subtle)]">{stage.metric}</span>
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
      </div>
    </div>
  )
}

interface SlateDrawerProps {
  open: boolean
  onClose: () => void
}

export function SlateDrawer({ open, onClose }: SlateDrawerProps) {
  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/55 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-primary)] rounded-xl p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-4 border-b border-[var(--border-hairline)]">
          <div className="flex items-center gap-2 font-mono-tech text-xs text-[var(--accent)]">
            <SlateIcon className="w-4 h-4" />
            <span>SCENE: COLLABORATION // STATUS: OPEN</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="font-mono-tech text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            [ ESC · CLOSE ]
          </button>
        </div>

        <div className="grid md:grid-cols-12 gap-8 pt-6">
          <div className="md:col-span-5 space-y-4">
            <div className="font-mono-tech text-[11px] text-[var(--text-subtle)]">CORE STACK</div>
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

          <div className="md:col-span-7 flex flex-col justify-between space-y-4">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">
                Let&apos;s build something sharp.
              </h2>
              <p className="mt-2 text-sm text-[var(--text-muted)]">
                Open to ML / Computer Vision Engineering roles and ambitious AI builds.
              </p>
            </div>
            <div className="space-y-2.5">
              {CONTACT_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  className="flex items-center justify-between px-4 py-2.5 border border-[var(--border-hairline)] hover:border-[var(--accent)] transition-colors rounded-lg font-mono-tech text-xs"
                >
                  <span className="text-[var(--text-muted)]">{link.label}</span>
                  <span>{link.handle} ↗</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
