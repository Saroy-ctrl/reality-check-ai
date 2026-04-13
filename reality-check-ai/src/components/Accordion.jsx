// src/components/Accordion.jsx
import { useState } from 'react'
import { COLORS } from '../utils/constants'

export default function Accordion({ items = [] }) {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <div
      style={{
        maxWidth: 700,
        margin: '0 auto',
      }}
    >
      {items.map((item, index) => (
        <div
          key={index}
          style={{
            borderTop: `1px solid ${COLORS.borderSubtle}`,
            borderBottom: index === items.length - 1 ? `1px solid ${COLORS.borderSubtle}` : 'none',
          }}
        >
          <button
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            style={{
              width: '100%',
              padding: '20px 24px',
              background: openIndex === index ? COLORS.surface : 'transparent',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              transition: 'background 0.2s',
            }}
            onMouseEnter={(e) => {
              if (openIndex !== index) {
                e.currentTarget.style.background = COLORS.surface
              }
            }}
            onMouseLeave={(e) => {
              if (openIndex !== index) {
                e.currentTarget.style.background = 'transparent'
              }
            }}
          >
            <span
              style={{
                fontSize: 16,
                fontWeight: 600,
                color: COLORS.text,
                fontFamily: "'Outfit', sans-serif",
                textAlign: 'left',
              }}
            >
              {item.question}
            </span>
            <span
              style={{
                fontSize: 20,
                color: COLORS.accent,
                transition: 'transform 0.2s',
                transform: openIndex === index ? 'rotate(180deg)' : 'rotate(0deg)',
                minWidth: 24,
                textAlign: 'center',
              }}
            >
              +
            </span>
          </button>

          {openIndex === index && (
            <div
              style={{
                padding: '0 24px 20px',
                fontSize: 14,
                color: COLORS.textMuted,
                fontFamily: "'Outfit', sans-serif",
                lineHeight: 1.6,
              }}
            >
              {item.answer}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
