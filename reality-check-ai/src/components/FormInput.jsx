// src/components/FormInput.jsx
import { COLORS } from '../utils/constants'

export default function FormInput({
  label,
  type = 'text',
  value,
  onChange,
  onBlur,
  error,
  placeholder,
  disabled = false,
  required = false,
}) {
  return (
    <div style={{ marginBottom: 20 }}>
      {label && (
        <label
          style={{
            display: 'block',
            fontSize: 14,
            fontWeight: 500,
            color: COLORS.text,
            marginBottom: 8,
            fontFamily: "'Outfit', sans-serif",
          }}
        >
          {label}
          {required && <span style={{ color: COLORS.danger }}>*</span>}
        </label>
      )}
      <input
        type={type}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        disabled={disabled}
        style={{
          width: '100%',
          padding: '12px 16px',
          fontSize: 14,
          fontFamily: "'Outfit', sans-serif",
          color: COLORS.text,
          background: COLORS.surface,
          border: `1px solid ${error ? COLORS.danger : COLORS.borderSubtle}`,
          borderRadius: 8,
          transition: 'border-color 0.2s',
          boxSizing: 'border-box',
          outlineStyle: 'none',
        }}
        onFocus={(e) => {
          if (!error) {
            e.target.style.borderColor = COLORS.accent
          }
        }}
        onMouseEnter={(e) => {
          if (!error && e.target === document.activeElement) {
            e.target.style.borderColor = COLORS.accent
          }
        }}
        onMouseLeave={(e) => {
          if (!error && e.target !== document.activeElement) {
            e.target.style.borderColor = COLORS.borderSubtle
          }
        }}
      />
      {error && (
        <div
          style={{
            fontSize: 12,
            color: COLORS.danger,
            marginTop: 6,
            fontFamily: "'Outfit', sans-serif",
          }}
        >
          {error}
        </div>
      )}
    </div>
  )
}
