import type { VisualKind } from '../data/portfolio'

interface ProjectVisualProps {
  kind: VisualKind
}

export function ProjectVisual({ kind }: ProjectVisualProps) {
  if (kind === 'traffic') {
    return (
      <svg viewBox="0 0 420 180" className="w-full h-full">
        <rect width="420" height="180" fill="rgba(12,12,15,0.65)" />
        {/* Road lane perspective */}
        <line x1="150" y1="0" x2="60" y2="180" stroke="currentColor" strokeOpacity="0.14" />
        <line x1="270" y1="0" x2="360" y2="180" stroke="currentColor" strokeOpacity="0.14" />
        <line
          x1="210"
          y1="0"
          x2="210"
          y2="180"
          stroke="currentColor"
          strokeOpacity="0.2"
          strokeDasharray="8 8"
        />
        {/* YOLO Tracked Vehicle 01 */}
        <g>
          <rect
            x="95"
            y="68"
            width="84"
            height="54"
            fill="rgba(255,255,255,0.04)"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <text x="98" y="62" fill="currentColor" fontSize="8" fontFamily="JetBrains Mono, monospace">
            ID:04 · CAR · 0.94
          </text>
        </g>
        {/* Wrong-way Violation Box */}
        <g>
          <rect
            x="248"
            y="50"
            width="92"
            height="62"
            fill="rgba(255,90,31,0.12)"
            stroke="var(--accent)"
            strokeWidth="1.5"
          />
          <rect x="248" y="36" width="92" height="14" fill="var(--accent)" />
          <text
            x="253"
            y="46"
            fill="#08080a"
            fontSize="8"
            fontWeight="600"
            fontFamily="JetBrains Mono, monospace"
          >
            WRONG_WAY · 0.97
          </text>
          <path d="M294 92 L294 70 M288 76 L294 70 L300 76" stroke="var(--accent)" strokeWidth="1.5" fill="none" />
        </g>
      </svg>
    )
  }

  if (kind === 'election') {
    return (
      <svg viewBox="0 0 420 180" className="w-full h-full">
        <rect width="420" height="180" fill="rgba(12,12,15,0.65)" />
        {/* 4x2 multi-stream surveillance matrix */}
        {[0, 1, 2, 3].map((col) =>
          [0, 1].map((row) => {
            const x = 18 + col * 98
            const y = 18 + row * 74
            const isAlert = col === 2 && row === 0
            return (
              <g key={`${col}-${row}`}>
                <rect
                  x={x}
                  y={y}
                  width="88"
                  height="64"
                  fill={isAlert ? 'rgba(255,90,31,0.12)' : 'rgba(255,255,255,0.03)'}
                  stroke={isAlert ? 'var(--accent)' : 'currentColor'}
                  strokeOpacity={isAlert ? 1 : 0.2}
                  strokeWidth={isAlert ? 1.4 : 1}
                />
                <text
                  x={x + 6}
                  y={y + 13}
                  fill={isAlert ? 'var(--accent)' : 'currentColor'}
                  fillOpacity={isAlert ? 1 : 0.55}
                  fontSize="7"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {isAlert ? 'CAM_418 ! ANOMALY' : `CAM_${102 + col * 14 + row * 7}`}
                </text>
                {isAlert && (
                  <circle cx={x + 44} cy={y + 38} r="14" fill="none" stroke="var(--accent)" strokeDasharray="3 3" />
                )}
              </g>
            )
          }),
        )}
      </svg>
    )
  }

  if (kind === 'rag') {
    return (
      <svg viewBox="0 0 420 180" className="w-full h-full">
        <rect width="420" height="180" fill="rgba(12,12,15,0.65)" />
        {/* Vector chunks -> Retriever -> Grounded Answer */}
        {[32, 74, 116].map((y, idx) => (
          <g key={y}>
            <rect
              x="24"
              y={y}
              width="108"
              height="28"
              fill={idx === 1 ? 'rgba(255,90,31,0.14)' : 'rgba(255,255,255,0.03)'}
              stroke={idx === 1 ? 'var(--accent)' : 'currentColor'}
              strokeOpacity={idx === 1 ? 1 : 0.2}
            />
            <text x="32" y={y + 17} fill="currentColor" fontSize="8" fontFamily="JetBrains Mono, monospace">
              {`CHUNK_0${idx + 1} · 0.${94 - idx * 7}`}
            </text>
            <line
              x1="132"
              y1={y + 14}
              x2="195"
              y2="88"
              stroke={idx === 1 ? 'var(--accent)' : 'currentColor'}
              strokeOpacity={idx === 1 ? 0.9 : 0.2}
            />
          </g>
        ))}
        <rect x="195" y="64" width="84" height="48" fill="rgba(255,255,255,0.05)" stroke="currentColor" strokeOpacity="0.4" />
        <text x="208" y="91" fill="currentColor" fontSize="8" fontFamily="JetBrains Mono, monospace">
          CHROMA_DB
        </text>
        <line x1="279" y1="88" x2="316" y2="88" stroke="var(--accent)" strokeWidth="1.4" />
        <rect x="316" y="54" width="82" height="68" fill="rgba(255,90,31,0.08)" stroke="var(--accent)" />
        <text x="325" y="84" fill="var(--accent)" fontSize="8" fontFamily="JetBrains Mono, monospace">
          GROUNDED
        </text>
        <text x="325" y="98" fill="currentColor" fontSize="8" fontFamily="JetBrains Mono, monospace">
          ANALYTICS
        </text>
      </svg>
    )
  }

  if (kind === 'agent') {
    return (
      <svg viewBox="0 0 420 180" className="w-full h-full">
        <rect width="420" height="180" fill="rgba(12,12,15,0.65)" />
        <rect x="26" y="34" width="110" height="40" fill="rgba(255,255,255,0.04)" stroke="currentColor" strokeOpacity="0.3" />
        <text x="36" y="57" fill="currentColor" fontSize="8" fontFamily="JetBrains Mono, monospace">
          USER_QUERY
        </text>
        <line x1="136" y1="54" x2="176" y2="54" stroke="currentColor" strokeOpacity="0.4" />
        <rect x="176" y="26" width="124" height="56" fill="rgba(255,90,31,0.12)" stroke="var(--accent)" />
        <text x="186" y="49" fill="var(--accent)" fontSize="8" fontFamily="JetBrains Mono, monospace">
          fn: get_live_price()
        </text>
        <text x="186" y="65" fill="currentColor" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
          Gemini Tool Schema
        </text>
        <path d="M238 82 L238 112 L308 112" stroke="var(--accent)" fill="none" strokeDasharray="4 3" />
        <rect x="242" y="102" width="146" height="44" fill="rgba(255,255,255,0.05)" stroke="currentColor" strokeOpacity="0.35" />
        <text x="254" y="128" fill="currentColor" fontSize="8" fontFamily="JetBrains Mono, monospace">
          LIVE_JSON → RESPONSE
        </text>
      </svg>
    )
  }

  if (kind === 'caption') {
    return (
      <svg viewBox="0 0 420 180" className="w-full h-full">
        <rect width="420" height="180" fill="rgba(12,12,15,0.65)" />
        {/* Filmstrip frames */}
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect
              x={26 + i * 94}
              y="28"
              width="82"
              height="56"
              fill={i === 2 ? 'rgba(255,90,31,0.12)' : 'rgba(255,255,255,0.04)'}
              stroke={i === 2 ? 'var(--accent)' : 'currentColor'}
              strokeOpacity={i === 2 ? 1 : 0.25}
            />
            <text
              x={34 + i * 94}
              y="60"
              fill="currentColor"
              fillOpacity="0.65"
              fontSize="7.5"
              fontFamily="JetBrains Mono, monospace"
            >
              {`t=${i * 8}f`}
            </text>
          </g>
        ))}
        {/* Sequence decoding bar */}
        <rect x="26" y="112" width="364" height="36" fill="rgba(255,255,255,0.04)" stroke="currentColor" strokeOpacity="0.25" />
        <text x="38" y="134" fill="var(--accent)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
          CNN-LSTM &gt; "a person crosses the frame at dusk"
        </text>
      </svg>
    )
  }

  // deepfake
  return (
    <svg viewBox="0 0 420 180" className="w-full h-full">
      <rect width="420" height="180" fill="rgba(12,12,15,0.65)" />
      {/* Facial landmark mesh reticle */}
      <ellipse cx="145" cy="90" rx="46" ry="60" fill="none" stroke="currentColor" strokeOpacity="0.3" />
      <polygon
        points="145,42 174,76 164,126 145,138 126,126 116,76"
        fill="rgba(255,90,31,0.1)"
        stroke="var(--accent)"
        strokeWidth="1.2"
      />
      <circle cx="130" cy="78" r="3" fill="var(--accent)" />
      <circle cx="160" cy="78" r="3" fill="var(--accent)" />
      <circle cx="145" cy="98" r="2.5" fill="currentColor" />
      <rect x="230" y="50" width="160" height="80" fill="rgba(255,255,255,0.03)" stroke="currentColor" strokeOpacity="0.2" />
      <text x="244" y="76" fill="currentColor" fontSize="8" fontFamily="JetBrains Mono, monospace">
        ViT ARTIFACT SCAN
      </text>
      <rect x="244" y="90" width="130" height="6" fill="rgba(255,255,255,0.1)" />
      <rect x="244" y="90" width="112" height="6" fill="var(--accent)" />
      <text x="244" y="114" fill="var(--accent)" fontSize="8" fontFamily="JetBrains Mono, monospace">
        SYNTHETIC_SCORE: 0.91
      </text>
    </svg>
  )
}
