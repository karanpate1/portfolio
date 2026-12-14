import type { VisualKind } from '../data/portfolio'

interface StoryboardVisualProps {
  kind: VisualKind
}

export function StoryboardVisual({ kind }: StoryboardVisualProps) {
  const ink = '#231F1B'
  const muted = '#6E655A'
  const accent = '#D9532F'

  return (
    <svg viewBox="0 0 460 280" className="w-full h-full select-none">
      <defs>
        <pattern id="draftGrid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke={ink} strokeOpacity="0.06" strokeWidth="0.7" />
        </pattern>
      </defs>
      <rect width="460" height="280" fill="#FBF8F1" />
      <rect width="460" height="280" fill="url(#draftGrid)" />

      {/* Plate Corner Registration Marks */}
      <path d="M14 26V14h12M434 14h12v12M14 254v12h12M434 266h12v-12" fill="none" stroke={ink} strokeOpacity="0.35" strokeWidth="1" />

      {kind === 'traffic' && (
        <g>
          {/* Perspective road */}
          <line x1="165" y1="28" x2="55" y2="252" stroke={ink} strokeOpacity="0.3" strokeWidth="1.2" />
          <line x1="295" y1="28" x2="405" y2="252" stroke={ink} strokeOpacity="0.3" strokeWidth="1.2" />
          <line x1="230" y1="28" x2="230" y2="252" stroke={ink} strokeOpacity="0.25" strokeDasharray="7 7" />
          {/* Tracked Vehicle */}
          <rect x="92" y="118" width="106" height="72" fill="rgba(35,31,27,0.03)" stroke={ink} strokeWidth="1.3" />
          <text x="96" y="110" fill={ink} fontSize="9" fontFamily="JetBrains Mono, monospace">
            ID:04 · CAR · 0.94
          </text>
          {/* Wrong-way Violation */}
          <rect x="262" y="88" width="114" height="82" fill="rgba(217,83,47,0.08)" stroke={accent} strokeWidth="1.6" />
          <rect x="262" y="70" width="114" height="18" fill={accent} />
          <text x="268" y="82" fill="#FBF8F1" fontSize="8.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            WRONG_WAY · 0.97
          </text>
          <path d="M319 144 V112 M311 120 L319 112 L327 120" stroke={accent} strokeWidth="1.6" fill="none" />
          <text x="24" y="258" fill={muted} fontSize="8" fontFamily="JetBrains Mono, monospace">
            FIG 1.1 // YOLOv8 + DEEPSORT VECTOR TRACKING (30 FPS)
          </text>
        </g>
      )}

      {kind === 'election' && (
        <g>
          {[0, 1, 2, 3].map((col) =>
            [0, 1].map((row) => {
              const x = 28 + col * 102
              const y = 38 + row * 96
              const isAlert = col === 2 && row === 0
              return (
                <g key={`${col}-${row}`}>
                  <rect
                    x={x}
                    y={y}
                    width="92"
                    height="82"
                    fill={isAlert ? 'rgba(217,83,47,0.08)' : 'rgba(35,31,27,0.02)'}
                    stroke={isAlert ? accent : ink}
                    strokeOpacity={isAlert ? 1 : 0.28}
                    strokeWidth={isAlert ? 1.5 : 1}
                  />
                  <text
                    x={x + 6}
                    y={y + 15}
                    fill={isAlert ? accent : muted}
                    fontSize="7.5"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {isAlert ? 'CAM_418 ! ALERT' : `CAM_${102 + col * 14 + row * 7}`}
                  </text>
                  {isAlert && (
                    <circle cx={x + 46} cy={y + 48} r="18" fill="none" stroke={accent} strokeDasharray="3 3" strokeWidth="1.3" />
                  )}
                </g>
              )
            }),
          )}
          <text x="28" y="258" fill={muted} fontSize="8" fontFamily="JetBrains Mono, monospace">
            FIG 2.1 // 1,000+ CONCURRENT STREAMS ON VAST.AI GPU POOL
          </text>
        </g>
      )}

      {kind === 'rag' && (
        <g>
          {[56, 114, 172].map((y, idx) => (
            <g key={y}>
              <rect
                x="30"
                y={y}
                width="124"
                height="36"
                fill={idx === 1 ? 'rgba(217,83,47,0.09)' : '#FBF8F1'}
                stroke={idx === 1 ? accent : ink}
                strokeOpacity={idx === 1 ? 1 : 0.3}
              />
              <text x="40" y={y + 21} fill={ink} fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                {`CHUNK_0${idx + 1} · 0.${94 - idx * 7}`}
              </text>
              <line
                x1="154"
                y1={y + 18}
                x2="216"
                y2="132"
                stroke={idx === 1 ? accent : ink}
                strokeOpacity={idx === 1 ? 1 : 0.25}
                strokeWidth={idx === 1 ? 1.4 : 1}
              />
            </g>
          ))}
          <rect x="216" y="102" width="92" height="60" fill="#FBF8F1" stroke={ink} strokeWidth="1.3" />
          <text x="233" y="135" fill={ink} fontSize="9" fontFamily="JetBrains Mono, monospace">
            CHROMA_DB
          </text>
          <line x1="308" y1="132" x2="342" y2="132" stroke={accent} strokeWidth="1.5" />
          <rect x="342" y="90" width="90" height="84" fill="rgba(217,83,47,0.08)" stroke={accent} strokeWidth="1.4" />
          <text x="353" y="128" fill={accent} fontSize="8.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            GROUNDED
          </text>
          <text x="353" y="144" fill={ink} fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            ANALYTICS
          </text>
          <text x="30" y="258" fill={muted} fontSize="8" fontFamily="JetBrains Mono, monospace">
            FIG 3.1 // LANGCHAIN SEMANTIC RETRIEVAL PIPELINE
          </text>
        </g>
      )}

      {kind === 'agent' && (
        <g>
          <rect x="32" y="56" width="118" height="48" fill="#FBF8F1" stroke={ink} strokeOpacity="0.4" />
          <text x="46" y="83" fill={ink} fontSize="9" fontFamily="JetBrains Mono, monospace">
            USER_QUERY
          </text>
          <line x1="150" y1="80" x2="188" y2="80" stroke={ink} strokeOpacity="0.5" />
          <rect x="188" y="44" width="144" height="72" fill="rgba(217,83,47,0.08)" stroke={accent} strokeWidth="1.4" />
          <text x="200" y="75" fill={accent} fontSize="9" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            fn: get_live_price()
          </text>
          <text x="200" y="95" fill={muted} fontSize="8" fontFamily="JetBrains Mono, monospace">
            Gemini Tool Schema
          </text>
          <path d="M260 116 V154 H338" stroke={accent} fill="none" strokeDasharray="4 3" strokeWidth="1.4" />
          <rect x="264" y="142" width="160" height="54" fill="#FBF8F1" stroke={ink} strokeOpacity="0.45" />
          <text x="278" y="173" fill={ink} fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            LIVE_JSON → RESPONSE
          </text>
          <text x="32" y="258" fill={muted} fontSize="8" fontFamily="JetBrains Mono, monospace">
            FIG 4.1 // DETERMINISTIC FUNCTION CALLING TRACE
          </text>
        </g>
      )}

      {kind === 'caption' && (
        <g>
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect
                x={30 + i * 102}
                y="50"
                width="90"
                height="72"
                fill={i === 2 ? 'rgba(217,83,47,0.08)' : '#FBF8F1'}
                stroke={i === 2 ? accent : ink}
                strokeOpacity={i === 2 ? 1 : 0.35}
                strokeWidth={i === 2 ? 1.5 : 1}
              />
              <text x={42 + i * 102} y="90" fill={muted} fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                {`FRAME t=${i * 8}`}
              </text>
            </g>
          ))}
          <line x1="230" y1="122" x2="230" y2="162" stroke={accent} strokeWidth="1.4" strokeDasharray="3 3" />
          <rect x="30" y="162" width="396" height="48" fill="#FBF8F1" stroke={ink} strokeOpacity="0.4" />
          <text x="44" y="190" fill={accent} fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            CNN-LSTM &gt; &quot;a person crosses the frame at dusk&quot;
          </text>
          <text x="30" y="258" fill={muted} fontSize="8" fontFamily="JetBrains Mono, monospace">
            FIG 5.1 // MSR-VTT SPATIAL-TEMPORAL SEQUENCE DECODER
          </text>
        </g>
      )}

      {kind === 'deepfake' && (
        <g>
          <ellipse cx="152" cy="136" rx="56" ry="74" fill="none" stroke={ink} strokeOpacity="0.3" strokeWidth="1.2" />
          <polygon
            points="152,74 188,118 176,182 152,198 128,182 116,118"
            fill="rgba(217,83,47,0.08)"
            stroke={accent}
            strokeWidth="1.4"
          />
          <circle cx="134" cy="120" r="3.5" fill={accent} />
          <circle cx="170" cy="120" r="3.5" fill={accent} />
          <circle cx="152" cy="146" r="3" fill={ink} />
          <rect x="242" y="88" width="184" height="96" fill="#FBF8F1" stroke={ink} strokeOpacity="0.3" />
          <text x="258" y="118" fill={ink} fontSize="9" fontFamily="JetBrains Mono, monospace">
            ViT ARTIFACT SCAN
          </text>
          <rect x="258" y="134" width="148" height="7" fill="rgba(35,31,27,0.1)" />
          <rect x="258" y="134" width="128" height="7" fill={accent} />
          <text x="258" y="164" fill={accent} fontSize="9" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            SYNTHETIC_SCORE: 0.91
          </text>
          <text x="30" y="258" fill={muted} fontSize="8" fontFamily="JetBrains Mono, monospace">
            FIG 6.1 // FACEFORENSICS++ PATCH ATTENTION MESH
          </text>
        </g>
      )}
    </svg>
  )
}
