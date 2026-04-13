// src/pages/AboutPage.jsx
import { COLORS, PIPELINE_STEPS, TRUST_BADGES } from '../utils/constants'

export default function AboutPage() {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: COLORS.bg,
      }}
    >
      {/* Gradient accent line */}
      <div
        style={{
          height: 2,
          background: `linear-gradient(90deg, transparent, ${COLORS.accent}, transparent)`,
        }}
      />

      {/* Hero Section */}
      <div
        style={{
          padding: '80px 40px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        <h1
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 52,
            fontWeight: 800,
            color: COLORS.text,
            marginBottom: 16,
          }}
        >
          About Reality Check AI
        </h1>
        <p
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 24,
            color: COLORS.accent,
            marginBottom: 32,
          }}
        >
          AI-Powered Deepfake Detection
        </p>
        <p
          style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: 16,
            color: COLORS.textMuted,
            maxWidth: 700,
            lineHeight: 1.8,
            marginBottom: 60,
          }}
        >
          Reality Check AI analyzes videos to classify them as real or AI-manipulated using
          state-of-the-art deep learning. In seconds, our model can detect digital forgeries with
          99.54% accuracy.
        </p>

        {/* Stats */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: 24,
            width: '100%',
            maxWidth: 800,
          }}
        >
          {[
            { value: '99.54%', label: 'AUC-ROC' },
            { value: '96.91%', label: 'Accuracy' },
            { value: '97.65%', label: 'F1 Score' },
            { value: '<10s', label: 'Analysis Time' },
          ].map((stat) => (
            <div
              key={stat.label}
              style={{
                background: COLORS.surface,
                border: `1px solid ${COLORS.borderSubtle}`,
                borderRadius: 12,
                padding: 24,
              }}
            >
              <div
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: 32,
                  fontWeight: 800,
                  color: COLORS.accent,
                  marginBottom: 8,
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontSize: 13,
                  color: COLORS.textMuted,
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pipeline Section */}
      <div
        style={{
          padding: '80px 40px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <h2
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 40,
            fontWeight: 800,
            color: COLORS.text,
            marginBottom: 16,
            textAlign: 'center',
          }}
        >
          The Detection Pipeline
        </h2>
        <p
          style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: 15,
            color: COLORS.textMuted,
            marginBottom: 60,
            textAlign: 'center',
          }}
        >
          Advanced AI in 5 Steps
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: 20,
            width: '100%',
            maxWidth: 800,
          }}
        >
          {PIPELINE_STEPS.map((step) => (
            <div
              key={step.id}
              style={{
                background: COLORS.surface,
                border: `1px solid ${COLORS.borderSubtle}`,
                borderRadius: 12,
                padding: 24,
                display: 'flex',
                gap: 20,
              }}
            >
              <div
                style={{
                  fontSize: 32,
                  minWidth: 50,
                  textAlign: 'center',
                }}
              >
                {step.icon}
              </div>
              <div>
                <h3
                  style={{
                    fontFamily: "'Outfit', sans-serif",
                    fontSize: 16,
                    fontWeight: 700,
                    color: COLORS.text,
                    marginBottom: 4,
                  }}
                >
                  {step.label}
                </h3>
                <p
                  style={{
                    fontFamily: "'Outfit', sans-serif",
                    fontSize: 13,
                    color: COLORS.textMuted,
                  }}
                >
                  {step.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tech Stack Section */}
      <div
        style={{
          padding: '80px 40px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <h2
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 40,
            fontWeight: 800,
            color: COLORS.text,
            marginBottom: 16,
            textAlign: 'center',
          }}
        >
          Built With Cutting-Edge Technology
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 40,
            width: '100%',
            maxWidth: 1000,
            marginTop: 60,
          }}
        >
          <div>
            <h3
              style={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: 18,
                fontWeight: 700,
                color: COLORS.accent,
                marginBottom: 20,
              }}
            >
              Frontend
            </h3>
            {['React 18', 'Vite 6', 'Tailwind CSS 3', 'Framer Motion', 'Axios'].map((tech) => (
              <div
                key={tech}
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontSize: 14,
                  color: COLORS.textMuted,
                  marginBottom: 12,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <span style={{ color: COLORS.accent }}>▸</span>
                {tech}
              </div>
            ))}
          </div>

          <div>
            <h3
              style={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: 18,
                fontWeight: 700,
                color: COLORS.accent,
                marginBottom: 20,
              }}
            >
              Backend & ML
            </h3>
            {['FastAPI', 'Uvicorn', 'PyTorch 2.5', 'EfficientNetV2-B3', 'Bidirectional LSTM'].map(
              (tech) => (
                <div
                  key={tech}
                  style={{
                    fontFamily: "'Outfit', sans-serif",
                    fontSize: 14,
                    color: COLORS.textMuted,
                    marginBottom: 12,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <span style={{ color: COLORS.accent }}>▸</span>
                  {tech}
                </div>
              )
            )}
          </div>
        </div>
      </div>

      {/* Trust & Security Section */}
      <div
        style={{
          padding: '80px 40px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          borderTop: `1px solid ${COLORS.borderSubtle}`,
        }}
      >
        <h2
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 40,
            fontWeight: 800,
            color: COLORS.text,
            marginBottom: 16,
            textAlign: 'center',
          }}
        >
          We Protect Your Data
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 24,
            width: '100%',
            maxWidth: 1000,
            marginTop: 60,
          }}
        >
          {TRUST_BADGES.map((badge) => (
            <div
              key={badge.text}
              style={{
                background: COLORS.surface,
                border: `1px solid ${COLORS.borderSubtle}`,
                borderRadius: 12,
                padding: 24,
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  fontSize: 32,
                  marginBottom: 12,
                }}
              >
                {badge.icon}
              </div>
              <p
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontSize: 13,
                  color: COLORS.textMuted,
                  lineHeight: 1.5,
                }}
              >
                {badge.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
