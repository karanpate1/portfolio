import { useState, type MouseEvent } from 'react'
import type { VisualKind } from '../data/portfolio'
import { StoryboardVisual } from './StoryboardVisual'

interface OpticalLoupePlateProps {
  kind: VisualKind
  scene: string
  metric: string
}

export function OpticalLoupePlate({ kind, scene, metric }: OpticalLoupePlateProps) {
  const [loupeEnabled, setLoupeEnabled] = useState(true)
  const [pos, setPos] = useState<{ x: number; y: number; active: boolean }>({
    x: 52,
    y: 48,
    active: false,
  })

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setPos({ x, y, active: true })
  }

  return (
    <div className="space-y-3">
      {/* Plate Top Bar */}
      <div className="flex items-center justify-between font-mono-tech text-[11px] text-[var(--ink-muted)]">
        <span>PLATE {scene} // {metric}</span>
        <button
          type="button"
          onClick={() => setLoupeEnabled((v) => !v)}
          className={`px-2.5 py-1 border rounded cursor-pointer transition-colors ${
            loupeEnabled
              ? 'border-[var(--accent)] text-[var(--accent)] bg-[var(--accent-soft)]'
              : 'border-[var(--rule-line)] text-[var(--ink-muted)]'
          }`}
        >
          LOUPE: {loupeEnabled ? 'ON (1.85x)' : 'OFF'}
        </button>
      </div>

      {/* Interactive Loupe Canvas */}
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setPos((p) => ({ ...p, active: false }))}
        className={`relative aspect-[460/280] w-full border border-[var(--rule-line)] bg-[var(--paper-sheet)] overflow-hidden shadow-inner ${
          loupeEnabled ? 'cursor-none' : 'cursor-default'
        }`}
      >
        <StoryboardVisual kind={kind} />

        {/* Circular Optical Magnifying Loupe */}
        {loupeEnabled && pos.active && (
          <div
            className="pointer-events-none absolute w-40 h-40 -ml-20 -mt-20 rounded-full border-2 border-[#231F1B] shadow-2xl overflow-hidden bg-[#FBF8F1]"
            style={{
              left: `${pos.x}%`,
              top: `${pos.y}%`,
            }}
          >
            {/* Zoomed 1.85x interior aligned to cursor */}
            <div
              className="absolute inset-0 origin-top-left"
              style={{
                width: '250%',
                height: '250%',
                transform: `translate(${-pos.x * 1.85 + 32}%, ${-pos.y * 1.85 + 32}%) scale(1.85)`,
              }}
            >
              <StoryboardVisual kind={kind} />
            </div>

            {/* Subtle optical crosshair inside loupe */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-5 h-px bg-[#D9532F]/70" />
              <div className="absolute h-5 w-px bg-[#D9532F]/70" />
            </div>
            <div className="absolute bottom-2 inset-x-0 text-center font-mono-tech text-[8px] text-[#D9532F] bg-[#FBF8F1]/85 py-0.5">
              1.85× · {Math.round(pos.x)}%,{Math.round(pos.y)}%
            </div>
          </div>
        )}

        {/* Hint pill when mouse isn't over plate */}
        {loupeEnabled && !pos.active && (
          <div className="pointer-events-none absolute bottom-3 right-3 px-2.5 py-1 bg-[#231F1B]/85 text-[#FBF8F1] font-mono-tech text-[10px] rounded-full">
            HOVER PLATE TO INSPECT WITH LOUPE
          </div>
        )}
      </div>
    </div>
  )
}
