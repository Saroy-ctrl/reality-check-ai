// src/pages/SignUpPage.jsx
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { COLORS } from '../utils/constants'
import { signUpWithEmail, signInWithGoogle } from '../utils/auth'
import FormInput from '../components/FormInput'
import { useAuth } from '../hooks/useAuth'

export default function SignUpPage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  // Redirect if already logged in
  if (user) {
    navigate('/upload')
    return null
  }

  const getPasswordStrength = (pwd) => {
    if (!pwd) return null
    if (pwd.length < 8) return 'weak'
    if (/[A-Z]/.test(pwd) && /[0-9]/.test(pwd)) return 'strong'
    return 'medium'
  }

  const strength = getPasswordStrength(password)
  const strengthColor =
    strength === 'weak' ? COLORS.danger : strength === 'medium' ? '#ffa500' : COLORS.accent

  const validateForm = () => {
    if (!email || !password || !confirmPassword) {
      setError('All fields are required')
      return false
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Invalid email format')
      return false
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters')
      return false
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return false
    }
    return true
  }

  const handleSignUp = async (e) => {
    e.preventDefault()
    if (!validateForm()) return

    setError('')
    setLoading(true)

    try {
      await signUpWithEmail(email, password)
      navigate('/upload')
    } catch (err) {
      const errorMessage = err.code === 'auth/email-already-in-use'
        ? 'Email already registered. Sign in instead?'
        : err.message
      setError(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleSignUp = async () => {
    setError('')
    setLoading(true)

    try {
      await signInWithGoogle()
      navigate('/upload')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      style={{
        minHeight: 'calc(100vh - 64px)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '40px 20px',
        background: COLORS.bg,
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 400,
          background: COLORS.surface,
          border: `1px solid ${COLORS.borderSubtle}`,
          borderRadius: 16,
          padding: 48,
        }}
      >
        <h1
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 32,
            fontWeight: 800,
            color: COLORS.text,
            marginBottom: 8,
            textAlign: 'center',
          }}
        >
          Create Account
        </h1>
        <p
          style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: 14,
            color: COLORS.textMuted,
            textAlign: 'center',
            marginBottom: 32,
          }}
        >
          Join thousands protecting against deepfakes
        </p>

        {error && (
          <div
            style={{
              background: `${COLORS.danger}20`,
              border: `1px solid ${COLORS.danger}`,
              color: COLORS.danger,
              padding: 12,
              borderRadius: 8,
              fontSize: 13,
              marginBottom: 20,
              fontFamily: "'Outfit', sans-serif",
            }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSignUp}>
          <FormInput
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            required
          />

          <div style={{ marginBottom: 20 }}>
            <FormInput
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
            {password && (
              <div style={{ marginTop: 8 }}>
                <div
                  style={{
                    fontSize: 12,
                    color: COLORS.textMuted,
                    marginBottom: 6,
                    fontFamily: "'Outfit', sans-serif",
                  }}
                >
                  Strength:{' '}
                  <span style={{ color: strengthColor, fontWeight: 600 }}>
                    {strength?.toUpperCase()}
                  </span>
                </div>
                <div
                  style={{
                    height: 4,
                    background: COLORS.borderSubtle,
                    borderRadius: 2,
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      height: '100%',
                      background: strengthColor,
                      width: strength === 'weak' ? '33%' : strength === 'medium' ? '66%' : '100%',
                      transition: 'width 0.2s',
                    }}
                  />
                </div>
              </div>
            )}
          </div>

          <FormInput
            label="Confirm Password"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="••••••••"
            error={confirmPassword && password !== confirmPassword ? 'Passwords do not match' : ''}
            required
          />

          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: 12,
              fontSize: 15,
              fontWeight: 600,
              fontFamily: "'Outfit', sans-serif",
              color: COLORS.bgDark,
              background: COLORS.accent,
              border: 'none',
              borderRadius: 8,
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.7 : 1,
              transition: 'transform 0.2s',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
            }}
            onMouseEnter={(e) => {
              if (!loading) e.currentTarget.style.transform = 'translateY(-2px)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)'
            }}
          >
            {loading ? (
              <>
                <span
                  style={{
                    display: 'inline-block',
                    width: 14,
                    height: 14,
                    border: '2px solid rgba(0,0,0,0.3)',
                    borderTop: '2px solid rgba(0,0,0,0.9)',
                    borderRadius: '50%',
                    animation: 'spin 0.6s linear infinite',
                  }}
                />
                Creating account...
              </>
            ) : (
              'Create Account'
            )}
          </button>
        </form>

        <div
          style={{
            margin: '24px 0',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <div style={{ flex: 1, height: 1, background: COLORS.borderSubtle }} />
          <span style={{ color: COLORS.textMuted, fontSize: 12, fontFamily: "'Outfit', sans-serif" }}>
            Or sign up with
          </span>
          <div style={{ flex: 1, height: 1, background: COLORS.borderSubtle }} />
        </div>

        <button
          onClick={handleGoogleSignUp}
          disabled={loading}
          style={{
            width: '100%',
            padding: 12,
            fontSize: 14,
            fontWeight: 600,
            fontFamily: "'Outfit', sans-serif",
            color: COLORS.text,
            background: COLORS.surface,
            border: `1px solid ${COLORS.borderSubtle}`,
            borderRadius: 8,
            cursor: loading ? 'not-allowed' : 'pointer',
            opacity: loading ? 0.7 : 1,
            transition: 'border-color 0.2s',
          }}
          onMouseEnter={(e) => {
            if (!loading) e.currentTarget.style.borderColor = COLORS.accent
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = COLORS.borderSubtle
          }}
        >
          🔐 Sign up with Google
        </button>

        <p
          style={{
            textAlign: 'center',
            fontSize: 13,
            color: COLORS.textMuted,
            marginTop: 24,
            fontFamily: "'Outfit', sans-serif",
          }}
        >
          Already have an account?{' '}
          <Link
            to="/signin"
            style={{
              color: COLORS.accent,
              textDecoration: 'none',
              fontWeight: 600,
            }}
            onMouseEnter={(e) => (e.currentTarget.style.textDecoration = 'underline')}
            onMouseLeave={(e) => (e.currentTarget.style.textDecoration = 'none')}
          >
            Sign in
          </Link>
        </p>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}
