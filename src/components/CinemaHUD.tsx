import { useEffect, useState } from 'react'
import type { LutMode } from '../data/portfolio'

interface CinemaHUDProps {
  zDepth: number
  lut: LutMode
  onLutChange: (lut: LutMode) => void
  onJumpTo: (z: number) => void
}

const TIMELINE_STOPS = [
  { tc: '00:01', label: 'FRAME', z: 0 },
  { tc: '00:02', label: 'EXP', z: 2.2 },
  { tc: '00:03', label: 'REEL', z: 4.4 },
  { tc: '00:04', label: 'SLATE', z: 6.6 },
]

export function CinemaHUD({ zDepth, lut, onLutChange, onJumpTo }: CinemaHUDProps) {
  const [coords, setCoords] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      setCoords({ x: Math.round(e.clientX), y: Math.round(e.clientY) })
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    return () => window.removeEventListener('pointermove', onPointerMove)
  }, [])

  const pad4 = (n: number) => String(Math.max(0, n)).padStart(4, '0')

  return (
    <>
      {/* Subtle film grain & corner viewfinder crop brackets */}
      <div className="film-grain pointer-events-none fixed inset-0 z-40" />
      <div className="pointer-events-none fixed inset-3 sm:inset-5 z-30">
        <span className="absolute top-0 left-0 w-3.5 h-3.5 border-t border-l border-[var(--border-hairline)]" />
        <span className="absolute top-0 right-0 w-3.5 h-3.5 border-t border-r border-[var(--border-hairline)]" />
        <span className="absolute bottom-0 left-0 w-3.5 h-3.5 border-b border-l border-[var(--border-hairline)]" />
        <span className="absolute bottom-0 right-0 w-3.5 h-3.5 border-b border-r border-[var(--border-hairline)]" />
      </div>

      {/* Top Cinema Telemetry Bar */}
      <header className="fixed top-0 inset-x-0 z-40 px-6 sm:px-10 py-5 flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-4 pointer-events-auto">
          <button
            type="button"
            onClick={() => onJumpTo(0)}
            className="text-sm font-semibold tracking-tight hover:opacity-80 transition-opacity cursor-pointer"
          >
            KARAN PATEL
          </button>
          <span className="hidden sm:inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-[var(--text-muted)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
            REC · 24.00 FPS
          </span>
        </div>

        {/* Quick Jump Links with Playhead Nudge + Drawing Underline */}
        <nav className="hidden md:flex items-center gap-6 pointer-events-auto font-mono-tech text-[11px] tracking-widest text-[var(--text-muted)]">
          {TIMELINE_STOPS.map((stop) => {
            const active = Math.abs(zDepth - stop.z) < 1.05
            return (
              <button
                key={stop.label}
                type="button"
                onClick={() => onJumpTo(stop.z)}
                className={`group inline-flex items-center gap-1.5 link-underline cursor-pointer transition-colors ${
                  active ? 'text-[var(--accent)]' : 'hover:text-[var(--text-primary)]'
                }`}
              >
                <span className="text-[9px] text-[var(--accent)] opacity-0 -translate-x-1 transition-all duration-150 group-hover:opacity-100 group-hover:translate-x-0">
                  ▶
                </span>
                <span>{stop.label}</span>
              </button>
            )
          })}
        </nav>

        {/* Color Space Switcher (BGR / GRAYSCALE) + Focal Readout */}
        <div className="flex items-center gap-3 pointer-events-auto">
          <span className="hidden lg:inline font-mono-tech text-[11px] text-[var(--text-muted)]">
            f/1.4 · Z:{zDepth.toFixed(1)}m
          </span>
          <div className="flex items-center border border-[var(--border-hairline)] bg-[var(--bg-surface)] backdrop-blur-md rounded-full p-0.5 font-mono-tech text-[10px]">
            {(
              [
                { mode: 'rec709', label: 'BGR' },
                { mode: 'noir', label: 'GRAYSCALE' },
              ] as { mode: LutMode; label: string }[]
            ).map(({ mode, label }) => (
              <button
                key={mode}
                type="button"
                onClick={() => onLutChange(mode)}
                className={`px-2.5 py-1 rounded-full uppercase cursor-pointer transition-colors ${
                  lut === mode
                    ? 'bg-[var(--accent)] text-black font-medium'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Bottom-Left Live Pixel Coordinate Probe */}
      <div className="pointer-events-none fixed bottom-5 left-6 sm:left-10 z-40 font-mono-tech text-[11px] text-[var(--text-muted)] flex items-center gap-2">
        <span className="text-[var(--accent)]">PX</span>
        <span>
          X:{pad4(coords.x)} · Y:{pad4(coords.y)}
        </span>
      </div>

      {/* Right-Edge NLE Timeline Scrubber (Desktop) */}
      <aside className="hidden lg:flex fixed right-7 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-5 font-mono-tech text-[10px]">
        {TIMELINE_STOPS.map((stop) => {
          const active = Math.abs(zDepth - stop.z) < 1.05
          return (
            <button
              key={stop.tc}
              type="button"
              onClick={() => onJumpTo(stop.z)}
              className="group flex items-center gap-2.5 cursor-pointer"
            >
              <span
                className={`transition-colors ${
                  active ? 'text-[var(--accent)]' : 'text-[var(--text-subtle)] group-hover:text-[var(--text-primary)]'
                }`}
              >
                {stop.tc}
              </span>
              <span
                className={`h-[1px] transition-all ${
                  active ? 'w-6 bg-[var(--accent)]' : 'w-3 bg-[var(--border-hairline)] group-hover:w-5'
                }`}
              />
            </button>
          )
        })}
      </aside>
    </>
  )
}
