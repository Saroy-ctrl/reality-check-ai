// src/pages/FAQPage.jsx
import { COLORS } from '../utils/constants'
import Accordion from '../components/Accordion'
import { FAQ_ITEMS } from '../utils/faqData'

export default function FAQPage() {
  return (
    <div
      style={{
        minHeight: 'calc(100vh - 64px)',
        display: 'flex',
        flexDirection: 'column',
        padding: '60px 40px',
        background: COLORS.bg,
      }}
    >
      {/* Gradient accent line */}
      <div
        style={{
          height: 2,
          background: `linear-gradient(90deg, transparent, ${COLORS.accent}, transparent)`,
          marginBottom: 60,
        }}
      />

      {/* Header */}
      <div
        style={{
          textAlign: 'center',
          marginBottom: 60,
        }}
      >
        <h1
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 48,
            fontWeight: 800,
            color: COLORS.text,
            marginBottom: 16,
          }}
        >
          Frequently Asked Questions
        </h1>
        <p
          style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: 15,
            color: COLORS.textMuted,
            maxWidth: 600,
            margin: '0 auto',
            lineHeight: 1.6,
          }}
        >
          Everything you need to know about deepfake detection and how Reality Check AI works.
        </p>
      </div>

      {/* FAQ Sections */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 80,
        }}
      >
        {FAQ_ITEMS.map((section) => (
          <div key={section.category}>
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 28,
                fontWeight: 800,
                color: COLORS.accent,
                marginBottom: 40,
                textAlign: 'center',
              }}
            >
              {section.category}
            </h2>
            <Accordion items={section.items} />
          </div>
        ))}
      </div>
    </div>
  )
}
