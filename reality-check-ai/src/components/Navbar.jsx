import { Link, useLocation, useNavigate } from 'react-router-dom'
import { COLORS } from '../utils/constants'
import { useAuth } from '../hooks/useAuth'
import { useState } from 'react'

export default function Navbar() {
  const location = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const [showUserMenu, setShowUserMenu] = useState(false)

  const linkStyle = {
    fontFamily: "'Outfit', sans-serif",
    fontSize: 14,
    fontWeight: 500,
    color: COLORS.textMuted,
    textDecoration: 'none',
    transition: 'color 0.2s',
  }

  const handleLogout = async () => {
    await logout()
    setShowUserMenu(false)
    navigate('/')
  }

  return (
    <nav
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 48px',
        height: 64,
        background: COLORS.bgDark,
        borderBottom: `1px solid ${COLORS.borderSubtle}`,
        position: 'sticky',
        top: 0,
        zIndex: 100,
      }}
    >
      {/* Logo */}
      <Link to="/" style={{ textDecoration: 'none' }}>
        <span
          style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: 6,
            color: COLORS.text,
            textTransform: 'uppercase',
          }}
        >
          RE<span style={{ color: COLORS.accent }}>∧</span>LITY CHECK AI
        </span>
      </Link>

      {/* Nav Links */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 32, position: 'relative' }}>
        {[
          { label: 'Home', to: '/' },
          { label: 'FAQ', to: '/faq' },
          { label: 'About', to: '/about' },
        ].map(({ label, to }) => (
          <Link
            key={label}
            to={to}
            style={{
              ...linkStyle,
              color: location.pathname === to ? COLORS.text : COLORS.textMuted,
            }}
            onMouseEnter={(e) => (e.target.style.color = COLORS.text)}
            onMouseLeave={(e) =>
              (e.target.style.color =
                location.pathname === to ? COLORS.text : COLORS.textMuted)
            }
          >
            {label}
          </Link>
        ))}

        {/* Auth Section */}
        {user ? (
          <>
            {/* User Menu Button */}
            <div
              style={{
                position: 'relative',
              }}
            >
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '8px 12px',
                  background: COLORS.surface,
                  border: `1px solid ${COLORS.borderSubtle}`,
                  borderRadius: 6,
                  cursor: 'pointer',
                  fontFamily: "'Outfit', sans-serif",
                  fontSize: 13,
                  color: COLORS.text,
                  transition: 'border-color 0.2s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = COLORS.accent
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = COLORS.borderSubtle
                }}
              >
                👤 {user.email.split('@')[0]}
              </button>

              {/* Dropdown Menu */}
              {showUserMenu && (
                <div
                  style={{
                    position: 'absolute',
                    top: '100%',
                    right: 0,
                    marginTop: 8,
                    background: COLORS.surface,
                    border: `1px solid ${COLORS.borderSubtle}`,
                    borderRadius: 8,
                    overflow: 'hidden',
                    minWidth: 160,
                    boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
                    zIndex: 101,
                  }}
                >
                  <div
                    style={{
                      padding: '12px 16px',
                      fontSize: 12,
                      color: COLORS.textMuted,
                      fontFamily: "'Outfit', sans-serif",
                      borderBottom: `1px solid ${COLORS.borderSubtle}`,
                    }}
                  >
                    {user.email}
                  </div>
                  <button
                    onClick={handleLogout}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      textAlign: 'left',
                      background: 'transparent',
                      border: 'none',
                      color: COLORS.danger,
                      cursor: 'pointer',
                      fontFamily: "'Outfit', sans-serif",
                      fontSize: 13,
                      transition: 'background 0.2s',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = `${COLORS.danger}10`
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'transparent'
                    }}
                  >
                    Sign Out
                  </button>
                </div>
              )}
            </div>

            {/* CTA Button (Logged In) */}
            <Link
              to="/upload"
              style={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: 14,
                fontWeight: 600,
                color: COLORS.bgDark,
                background: COLORS.accent,
                border: 'none',
                borderRadius: 6,
                padding: '8px 20px',
                textDecoration: 'none',
                transition: 'transform 0.15s, box-shadow 0.15s',
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-1px)'
                e.target.style.boxShadow = `0 4px 16px ${COLORS.accentDim}`
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)'
                e.target.style.boxShadow = 'none'
              }}
            >
              Get Started
            </Link>
          </>
        ) : (
          <>
            {/* Sign In Link (Logged Out) */}
            <Link
              to="/signin"
              style={{
                ...linkStyle,
                color: location.pathname === '/signin' ? COLORS.text : COLORS.textMuted,
              }}
              onMouseEnter={(e) => (e.target.style.color = COLORS.text)}
              onMouseLeave={(e) =>
                (e.target.style.color =
                  location.pathname === '/signin' ? COLORS.text : COLORS.textMuted)
              }
            >
              Sign In
            </Link>

            {/* CTA Button (Logged Out) */}
            <Link
              to="/upload"
              style={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: 14,
                fontWeight: 600,
                color: COLORS.bgDark,
                background: COLORS.accent,
                border: 'none',
                borderRadius: 6,
                padding: '8px 20px',
                textDecoration: 'none',
                transition: 'transform 0.15s, box-shadow 0.15s',
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-1px)'
                e.target.style.boxShadow = `0 4px 16px ${COLORS.accentDim}`
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)'
                e.target.style.boxShadow = 'none'
              }}
            >
              Get Started
            </Link>
          </>
        )}
      </div>
    </nav>
  )
}
