import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { COLORS } from '../utils/constants'
import TrustBadges from '../components/TrustBadges'

/* ─── animated scan visualization ─────────────────────────────────── */
const FRAME_ROWS = [
  { label: 'Frame 001', val: 97, color: COLORS.accent },
  { label: 'Frame 008', val: 94, color: COLORS.accent },
  { label: 'Frame 015', val: 96, color: COLORS.accent },
  { label: 'Frame 022', val: 31, color: '#ff4d6a' },
  { label: 'Frame 029', val: 89, color: COLORS.accent },
]

function ScanVisualization() {
  const [scanY, setScanY] = useState(0)
  const [activeFrame, setActiveFrame] = useState(-1)
  const [verdict, setVerdict] = useState(false)

  useEffect(() => {
    // sweep scan line
    let y = 0
    const sweep = setInterval(() => {
      y = (y + 1.8) % 100
      setScanY(y)
    }, 30)

    // reveal frame bars one by one
    FRAME_ROWS.forEach((_, i) => {
      setTimeout(() => setActiveFrame(i), 800 + i * 420)
    })
    setTimeout(() => setVerdict(true), 800 + FRAME_ROWS.length * 420 + 300)

    return () => clearInterval(sweep)
  }, [])

  return (
    <>
      <style>{`
        @keyframes scanPulse {
          0%, 100% { opacity: 0.7; }
          50% { opacity: 1; }
        }
        @keyframes boxAppear {
          from { opacity: 0; transform: scale(0.92); }
          to   { opacity: 1; transform: scale(1); }
        }
        @keyframes barGrow {
          from { width: 0; }
        }
        @keyframes verdictIn {
          from { opacity: 0; transform: translateY(6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes cornerBlink {
          0%, 100% { opacity: 0.4; }
          50%       { opacity: 1; }
        }
      `}</style>

      <div
        style={{
          width: 360,
          background: COLORS.bgDark,
          borderRadius: 20,
          border: `1px solid ${COLORS.borderSubtle}`,
          overflow: 'hidden',
          flexShrink: 0,
          fontFamily: "'Outfit', sans-serif",
        }}
      >
        {/* ── card header ── */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '14px 20px',
            borderBottom: `1px solid ${COLORS.borderSubtle}`,
            background: COLORS.surface,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div
              style={{
                width: 7,
                height: 7,
                borderRadius: '50%',
                background: COLORS.accent,
                boxShadow: `0 0 6px ${COLORS.accent}`,
                animation: 'scanPulse 1.4s ease-in-out infinite',
              }}
            />
            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, color: COLORS.accent }}>
              LIVE ANALYSIS
            </span>
          </div>
          <span style={{ fontSize: 11, color: COLORS.textDim, letterSpacing: 1 }}>
            Celeb-DF v2 Model
          </span>
        </div>

        {/* ── face scan area ── */}
        <div style={{ position: 'relative', height: 210, overflow: 'hidden', background: '#070d14' }}>
          {/* grid */}
          <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.07 }}>
            <defs>
              <pattern id="scanGrid" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke={COLORS.accent} strokeWidth="0.4" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#scanGrid)" />
          </svg>

          {/* face silhouette */}
          <svg
            viewBox="0 0 360 210"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.18 }}
          >
            {/* head outline */}
            <ellipse cx="180" cy="100" rx="64" ry="78" fill="none" stroke={COLORS.accent} strokeWidth="1" />
            {/* eyes */}
            <ellipse cx="158" cy="88" rx="10" ry="6" fill="none" stroke={COLORS.accent} strokeWidth="0.8" />
            <ellipse cx="202" cy="88" rx="10" ry="6" fill="none" stroke={COLORS.accent} strokeWidth="0.8" />
            {/* nose */}
            <path d="M 180 96 L 172 118 Q 180 122 188 118 Z" fill="none" stroke={COLORS.accent} strokeWidth="0.8" />
            {/* mouth */}
            <path d="M 163 133 Q 180 143 197 133" fill="none" stroke={COLORS.accent} strokeWidth="0.8" />
            {/* feature dots */}
            {[
              [158, 88], [202, 88], [180, 96], [180, 145],
              [163, 133], [197, 133], [144, 76], [216, 76],
              [136, 115], [224, 115],
            ].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="2.5" fill={COLORS.accent} opacity="0.5" />
            ))}
          </svg>

          {/* detection bounding box */}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -50%)',
              width: 148,
              height: 172,
              animation: 'boxAppear 0.4s ease-out forwards',
            }}
          >
            {/* corner brackets */}
            {[
              { top: 0, left: 0, borderTop: `2px solid ${COLORS.accent}`, borderLeft: `2px solid ${COLORS.accent}` },
              { top: 0, right: 0, borderTop: `2px solid ${COLORS.accent}`, borderRight: `2px solid ${COLORS.accent}` },
              { bottom: 0, left: 0, borderBottom: `2px solid ${COLORS.accent}`, borderLeft: `2px solid ${COLORS.accent}` },
              { bottom: 0, right: 0, borderBottom: `2px solid ${COLORS.accent}`, borderRight: `2px solid ${COLORS.accent}` },
            ].map((s, i) => (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  width: 16,
                  height: 16,
                  animation: 'cornerBlink 2s ease-in-out infinite',
                  animationDelay: `${i * 0.15}s`,
                  ...s,
                }}
              />
            ))}
            {/* face label */}
            <div
              style={{
                position: 'absolute',
                top: -22,
                left: 0,
                fontSize: 9,
                fontFamily: "'Outfit', sans-serif",
                fontWeight: 700,
                letterSpacing: 1.5,
                color: COLORS.accent,
              }}
            >
              FACE_REGION_01
            </div>
          </div>

          {/* sweeping scan line */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: `${scanY}%`,
              height: 2,
              background: `linear-gradient(90deg, transparent 0%, ${COLORS.accent}55 20%, ${COLORS.accent} 50%, ${COLORS.accent}55 80%, transparent 100%)`,
              boxShadow: `0 0 12px ${COLORS.accent}66`,
              pointerEvents: 'none',
            }}
          />

          {/* scatter confidence readouts */}
          <div
            style={{
              position: 'absolute',
              top: 12,
              right: 14,
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
              alignItems: 'flex-end',
            }}
          >
            {['EFF_V2B3', 'BILSTM', 'ATTN'].map((label) => (
              <div key={label} style={{ fontSize: 9, fontWeight: 700, letterSpacing: 1, color: COLORS.textDim }}>
                {label}
              </div>
            ))}
          </div>
        </div>

        {/* ── frame analysis log ── */}
        <div style={{ padding: '16px 20px 14px' }}>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 2, color: COLORS.textDim, marginBottom: 12 }}>
            TEMPORAL FRAME SCAN
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {FRAME_ROWS.map((row, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 10, color: COLORS.textDim, width: 62, flexShrink: 0 }}>{row.label}</span>
                <div
                  style={{
                    flex: 1,
                    height: 4,
                    background: 'rgba(255,255,255,0.05)',
                    borderRadius: 2,
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      height: '100%',
                      width: activeFrame >= i ? `${row.val}%` : '0%',
                      background: row.color,
                      borderRadius: 2,
                      transition: 'width 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
                      boxShadow: activeFrame >= i ? `0 0 6px ${row.color}88` : 'none',
                    }}
                  />
                </div>
                <span
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    color: activeFrame >= i ? row.color : COLORS.textDim,
                    width: 30,
                    textAlign: 'right',
                    transition: 'color 0.3s',
                  }}
                >
                  {activeFrame >= i ? `${row.val}%` : '—'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ── verdict ── */}
        <div
          style={{
            margin: '0 16px 16px',
            borderRadius: 12,
            padding: '14px 18px',
            background: verdict
              ? 'rgba(0,229,160,0.08)'
              : 'rgba(255,255,255,0.03)',
            border: verdict
              ? `1px solid rgba(0,229,160,0.25)`
              : `1px solid ${COLORS.borderSubtle}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            transition: 'all 0.5s ease',
            animation: verdict ? 'verdictIn 0.4s ease-out' : 'none',
          }}
        >
          <div>
            <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 2, color: COLORS.textDim, marginBottom: 3 }}>
              VERDICT
            </div>
            <div
              style={{
                fontSize: 18,
                fontFamily: "'Playfair Display', serif",
                fontWeight: 800,
                color: verdict ? COLORS.accent : COLORS.textDim,
                transition: 'color 0.4s',
              }}
            >
              {verdict ? 'AUTHENTIC' : 'ANALYZING...'}
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 2, color: COLORS.textDim, marginBottom: 3 }}>
              CONFIDENCE
            </div>
            <div
              style={{
                fontSize: 22,
                fontFamily: "'Playfair Display', serif",
                fontWeight: 800,
                color: verdict ? COLORS.accent : COLORS.textDim,
                transition: 'color 0.4s',
              }}
            >
              {verdict ? '94.2%' : '—'}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

/* ─── feature cards ────────────────────────────────────────────────── */
const FEATURES = [
  {
    icon: '🎞️',
    title: 'Frame-Level Analysis',
    desc: 'Extracts 30 uniform frames per video using PyAV — every critical moment is inspected.',
  },
  {
    icon: '👁️',
    title: 'Face Detection & Crop',
    desc: 'Haar cascade isolates facial regions at 224×224, focusing the model where manipulation hides.',
  },
  {
    icon: '🧠',
    title: 'EfficientNetV2-B3 Backbone',
    desc: 'State-of-the-art CNN extracts 1536-dimensional spatial feature vectors per frame.',
  },
  {
    icon: '⏱️',
    title: 'Temporal Attention LSTM',
    desc: 'BiLSTM with attention weights identifies which frames carry the strongest manipulation signal.',
  },
  {
    icon: '📊',
    title: '99.54% AUC-ROC',
    desc: 'Trained on Celeb-DF v2 — one of the most rigorous deepfake benchmarks available.',
  },
  {
    icon: '⚡',
    title: 'Sub-10s Results',
    desc: 'Full pipeline — upload, extract, detect, classify — completes in under 10 seconds.',
  },
]

/* ─── model benchmark metrics ─────────────────────────────────────── */
const METRICS = [
  { value: '99.54%', label: 'AUC-ROC', sub: 'Celeb-DF v2' },
  { value: '96.91%', label: 'Accuracy', sub: 'Test set' },
  { value: '97.65%', label: 'F1 Score', sub: 'Balanced' },
]

/* ─── page ─────────────────────────────────────────────────────────── */
export default function LandingPage() {
  return (
    <div style={{ minHeight: 'calc(100vh - 64px)', display: 'flex', flexDirection: 'column' }}>
      {/* Gradient accent line under nav */}
      <div
        style={{
          height: 2,
          background: `linear-gradient(90deg, transparent, ${COLORS.accent}, transparent)`,
          flexShrink: 0,
        }}
      />

      {/* ── Hero ── */}
      <section
        style={{
          padding: '72px 80px 64px',
          position: 'relative',
          overflow: 'hidden',
          flexShrink: 0,
        }}
      >
        {/* Subtle grid bg */}
        <svg
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            opacity: 0.03,
            pointerEvents: 'none',
          }}
        >
          <defs>
            <pattern id="heroGrid" width="80" height="80" patternUnits="userSpaceOnUse">
              <path d="M 80 0 L 0 0 0 80" fill="none" stroke={COLORS.accent} strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#heroGrid)" />
        </svg>

        {/* radial glow behind scan card */}
        <div
          style={{
            position: 'absolute',
            right: '8%',
            top: '50%',
            transform: 'translateY(-50%)',
            width: 460,
            height: 460,
            background: 'radial-gradient(circle, rgba(0,229,160,0.05) 0%, transparent 70%)',
            borderRadius: '50%',
            pointerEvents: 'none',
          }}
        />

        <h1
          className="animate-fade-in-up"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 52,
            fontWeight: 800,
            color: COLORS.text,
            lineHeight: 1.2,
            marginBottom: 40,
          }}
        >
          See Through <span style={{ color: COLORS.accent }}>The Lie</span>
        </h1>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 64,
          }}
        >
          {/* ── Left column ── */}
          <div className="animate-fade-in-up-delay-1" style={{ flex: 1, maxWidth: 520 }}>
            {/* AI badge */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '6px 16px',
                borderRadius: 20,
                border: `1px solid ${COLORS.border}`,
                marginBottom: 28,
              }}
            >
              <div
                className="animate-pulse-glow"
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: COLORS.accent,
                  boxShadow: `0 0 8px ${COLORS.accent}`,
                }}
              />
              <span
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontSize: 13,
                  fontWeight: 600,
                  color: COLORS.accent,
                }}
              >
                AI-Powered Detection
              </span>
            </div>

            <h2
              style={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: 32,
                fontWeight: 800,
                color: COLORS.text,
                lineHeight: 1.4,
                marginBottom: 20,
              }}
            >
              Verify Media.
              <br />
              Expose <span style={{ color: COLORS.danger }}>Deepfakes.</span>
              <br />
              Trust What's Real.
            </h2>

            <p
              style={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: 15,
                color: COLORS.textMuted,
                lineHeight: 1.7,
                marginBottom: 32,
                maxWidth: 420,
              }}
            >
              Upload any video and our AI analyzes it frame-by-frame using an
              EfficientNetV2-B3 + BiLSTM model trained on Celeb-DF v2.
            </p>

            {/* CTA Buttons */}
            <div style={{ display: 'flex', gap: 16, marginBottom: 44 }}>
              <Link
                to="/upload"
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontSize: 15,
                  fontWeight: 700,
                  color: COLORS.bgDark,
                  background: COLORS.accent,
                  border: 'none',
                  borderRadius: 8,
                  padding: '14px 28px',
                  textDecoration: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  boxShadow: '0 4px 20px rgba(0,229,160,0.25)',
                  transition: 'transform 0.2s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-2px)')}
                onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
              >
                ▲ Start Detection
              </Link>
              <button
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontSize: 15,
                  fontWeight: 600,
                  color: COLORS.text,
                  background: 'transparent',
                  border: `1px solid ${COLORS.borderSubtle}`,
                  borderRadius: 8,
                  padding: '14px 28px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  transition: 'border-color 0.2s',
                }}
                onMouseEnter={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.15)')}
                onMouseLeave={(e) => (e.target.style.borderColor = COLORS.borderSubtle)}
                onClick={() =>
                  document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                How It Works →
              </button>
            </div>

            {/* Model benchmark metrics */}
            <div
              style={{
                display: 'flex',
                gap: 0,
                borderRadius: 12,
                overflow: 'hidden',
                border: `1px solid ${COLORS.borderSubtle}`,
              }}
            >
              {METRICS.map((m, i) => (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    padding: '16px 20px',
                    background: i % 2 === 0 ? COLORS.surface : 'rgba(255,255,255,0.02)',
                    borderRight: i < METRICS.length - 1 ? `1px solid ${COLORS.borderSubtle}` : 'none',
                    textAlign: 'center',
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: 22,
                      fontWeight: 800,
                      color: COLORS.accent,
                      lineHeight: 1.1,
                    }}
                  >
                    {m.value}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Outfit', sans-serif",
                      fontSize: 11,
                      fontWeight: 700,
                      color: COLORS.text,
                      marginTop: 4,
                    }}
                  >
                    {m.label}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Outfit', sans-serif",
                      fontSize: 10,
                      color: COLORS.textDim,
                      marginTop: 2,
                    }}
                  >
                    {m.sub}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right column — Live Scan Visualization ── */}
          <div className="animate-fade-in-up-delay-2">
            <ScanVisualization />
          </div>
        </div>
      </section>

      {/* ── Divider ── */}
      <div
        style={{
          height: 1,
          margin: '0 80px',
          background: `linear-gradient(90deg, transparent, ${COLORS.borderSubtle}, transparent)`,
          flexShrink: 0,
        }}
      />

      {/* ── Features Grid ── */}
      <section id="features" style={{ padding: '64px 80px', flexShrink: 0 }}>
        <div style={{ marginBottom: 40 }}>
          <p
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: 3,
              textTransform: 'uppercase',
              color: COLORS.accent,
              marginBottom: 10,
            }}
          >
            Under the Hood
          </p>
          <h3
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 30,
              fontWeight: 800,
              color: COLORS.text,
              lineHeight: 1.2,
            }}
          >
            How the Detection Works
          </h3>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 20,
          }}
        >
          {FEATURES.map((f, i) => (
            <div
              key={i}
              style={{
                background: COLORS.surface,
                border: `1px solid ${COLORS.borderSubtle}`,
                borderRadius: 16,
                padding: '24px 28px',
                transition: 'border-color 0.2s, transform 0.2s',
                cursor: 'default',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = COLORS.border
                e.currentTarget.style.transform = 'translateY(-3px)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = COLORS.borderSubtle
                e.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              <div style={{ fontSize: 26, marginBottom: 14 }}>{f.icon}</div>
              <div
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontSize: 15,
                  fontWeight: 700,
                  color: COLORS.text,
                  marginBottom: 8,
                }}
              >
                {f.title}
              </div>
              <div
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontSize: 13,
                  color: COLORS.textMuted,
                  lineHeight: 1.6,
                }}
              >
                {f.desc}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Trust Badges ── */}
      <TrustBadges />
    </div>
  )
}
