// src/pages/SignInPage.jsx
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { COLORS } from '../utils/constants'
import { signInWithEmail, signInWithGoogle } from '../utils/auth'
import FormInput from '../components/FormInput'
import { useAuth } from '../hooks/useAuth'

export default function SignInPage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  // Redirect if already logged in
  if (user) {
    navigate('/upload')
    return null
  }

  const handleSignIn = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await signInWithEmail(email, password)
      navigate('/upload')
    } catch (err) {
      const errorMessage = err.code === 'auth/invalid-credential'
        ? 'Invalid email or password'
        : err.message
      setError(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleSignIn = async () => {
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
          Welcome Back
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
          Verify media. Expose deepfakes.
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

        <form onSubmit={handleSignIn}>
          <FormInput
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            required
          />
          <FormInput
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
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
                Signing in...
              </>
            ) : (
              'Sign In'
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
            Or continue with
          </span>
          <div style={{ flex: 1, height: 1, background: COLORS.borderSubtle }} />
        </div>

        <button
          onClick={handleGoogleSignIn}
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
          🔐 Sign in with Google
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
          Don't have an account?{' '}
          <Link
            to="/signup"
            style={{
              color: COLORS.accent,
              textDecoration: 'none',
              fontWeight: 600,
            }}
            onMouseEnter={(e) => (e.currentTarget.style.textDecoration = 'underline')}
            onMouseLeave={(e) => (e.currentTarget.style.textDecoration = 'none')}
          >
            Sign up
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
