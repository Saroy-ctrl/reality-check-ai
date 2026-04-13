# Auth & Info Pages Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement Firebase authentication with sign-in/sign-up pages, protect upload/analysis routes, and create FAQ/About info pages.

**Architecture:** Firebase SDK manages authentication. React Context (AuthContext) tracks login state globally. ProtectedRoute component wraps restricted pages. New pages (SignIn, SignUp, FAQ, About) follow existing dark theme styling with COLORS constants.

**Tech Stack:** Firebase (auth), React Context, React Router, Tailwind CSS, Outfit/Playfair Display fonts

---

## File Structure

**Files to Create:**
- `src/contexts/AuthContext.jsx` — Auth state provider
- `src/hooks/useAuth.js` — Custom hook to access auth state
- `src/components/ProtectedRoute.jsx` — Route wrapper for protected pages
- `src/components/FormInput.jsx` — Reusable text input with validation
- `src/components/Accordion.jsx` — Reusable accordion component for FAQ
- `src/pages/SignInPage.jsx` — Email + password + Google login
- `src/pages/SignUpPage.jsx` — Create account with password strength
- `src/pages/FAQPage.jsx` — FAQ with accordion
- `src/pages/AboutPage.jsx` — Mission, pipeline, tech stack, trust
- `src/utils/auth.js` — Firebase initialization and auth helpers
- `src/utils/faqData.js` — FAQ question/answer content

**Files to Modify:**
- `src/App.jsx` — Add routes, wrap with AuthProvider, update imports
- `src/components/Navbar.jsx` — Add auth state, logout button, user menu
- `reality-check-ai/package.json` — Add Firebase dependency
- `reality-check-ai/.env` — Verify Firebase config exists

---

## Tasks

### Task 1: Install Firebase SDK

**Files:**
- Modify: `reality-check-ai/package.json`

- [ ] **Step 1: Add Firebase dependency**

```bash
cd reality-check-ai
npm install firebase
```

Verify output shows `firebase` added to dependencies.

- [ ] **Step 2: Commit**

```bash
git add package.json package-lock.json
git commit -m "chore: install firebase sdk"
```

---

### Task 2: Create Firebase Utilities

**Files:**
- Create: `src/utils/auth.js`

- [ ] **Step 1: Write Firebase initialization and auth helpers**

```javascript
// src/utils/auth.js
import { initializeApp } from 'firebase/app'
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  signInWithPopup,
  GoogleAuthProvider,
} from 'firebase/auth'

// Firebase config from .env
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)

// Auth provider
export const googleProvider = new GoogleAuthProvider()

// Sign up with email/password
export const signUpWithEmail = (email, password) => {
  return createUserWithEmailAndPassword(auth, email, password)
}

// Sign in with email/password
export const signInWithEmail = (email, password) => {
  return signInWithEmailAndPassword(auth, email, password)
}

// Sign in with Google
export const signInWithGoogle = () => {
  return signInWithPopup(auth, googleProvider)
}

// Sign out
export const logOut = () => {
  return signOut(auth)
}

// Get current auth state listener
export const onAuthStateChangedListener = (callback) => {
  return auth.onAuthStateChanged(callback)
}
```

- [ ] **Step 2: Verify .env has Firebase config**

Check `reality-check-ai/.env` contains:
```
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

If missing, these need to be added from your Firebase project console.

- [ ] **Step 3: Commit**

```bash
git add src/utils/auth.js
git commit -m "feat: add firebase auth utilities"
```

---

### Task 3: Create AuthContext

**Files:**
- Create: `src/contexts/AuthContext.jsx`

- [ ] **Step 1: Write AuthContext with provider**

```jsx
// src/contexts/AuthContext.jsx
import { createContext, useState, useEffect } from 'react'
import { onAuthStateChangedListener, logOut } from '../utils/auth'

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    // Listen for auth state changes
    const unsubscribe = onAuthStateChangedListener((currentUser) => {
      setUser(currentUser)
      setLoading(false)
    })

    // Cleanup subscription
    return () => unsubscribe()
  }, [])

  const logout = async () => {
    try {
      await logOut()
      setUser(null)
    } catch (err) {
      setError(err.message)
    }
  }

  const value = {
    user,
    loading,
    error,
    logout,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add src/contexts/AuthContext.jsx
git commit -m "feat: create auth context and provider"
```

---

### Task 4: Create useAuth Hook

**Files:**
- Create: `src/hooks/useAuth.js`

- [ ] **Step 1: Write custom hook**

```javascript
// src/hooks/useAuth.js
import { useContext } from 'react'
import { AuthContext } from '../contexts/AuthContext'

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
```

- [ ] **Step 2: Commit**

```bash
git add src/hooks/useAuth.js
git commit -m "feat: create useAuth hook"
```

---

### Task 5: Create ProtectedRoute Component

**Files:**
- Create: `src/components/ProtectedRoute.jsx`

- [ ] **Step 1: Write ProtectedRoute wrapper**

```jsx
// src/components/ProtectedRoute.jsx
import { Navigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { COLORS } from '../utils/constants'

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
          background: COLORS.bg,
        }}
      >
        <div style={{ textAlign: 'center' }}>
          <div
            style={{
              width: 40,
              height: 40,
              border: `3px solid ${COLORS.borderSubtle}`,
              borderTop: `3px solid ${COLORS.accent}`,
              borderRadius: '50%',
              animation: 'spin 1s linear infinite',
              margin: '0 auto 20px',
            }}
          />
          <p style={{ color: COLORS.textMuted, fontFamily: "'Outfit', sans-serif" }}>
            Loading...
          </p>
        </div>
      </div>
    )
  }

  if (!user) {
    return <Navigate to={`/signin?next=${window.location.pathname}`} replace />
  }

  return children
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/ProtectedRoute.jsx
git commit -m "feat: create protected route component"
```

---

### Task 6: Create FormInput Component

**Files:**
- Create: `src/components/FormInput.jsx`

- [ ] **Step 1: Write reusable form input**

```jsx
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
```

- [ ] **Step 2: Commit**

```bash
git add src/components/FormInput.jsx
git commit -m "feat: create reusable form input component"
```

---

### Task 7: Create Accordion Component

**Files:**
- Create: `src/components/Accordion.jsx`

- [ ] **Step 1: Write accordion component**

```jsx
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
```

- [ ] **Step 2: Commit**

```bash
git add src/components/Accordion.jsx
git commit -m "feat: create reusable accordion component"
```

---

### Task 8: Create FAQ Data

**Files:**
- Create: `src/utils/faqData.js`

- [ ] **Step 1: Write FAQ content**

```javascript
// src/utils/faqData.js
export const FAQ_ITEMS = [
  {
    category: 'How It Works',
    items: [
      {
        question: 'How does the detection work?',
        answer: 'Our deepfake detection system analyzes videos frame-by-frame using advanced deep learning. First, we extract 30 uniform frames from your video. Next, we detect and isolate facial regions using RetinaFace (224×224 resolution). We then extract spatial features using EfficientNetV2-B3, a state-of-the-art neural network. A Bidirectional LSTM layer analyzes temporal patterns across frames to detect inconsistencies. Finally, a Temporal Attention mechanism weights which frames show the strongest signs of manipulation. The model outputs a confidence score from 0 to 1, where values closer to 1 indicate fake media.',
      },
      {
        question: 'What is the model accuracy?',
        answer: 'Our model achieves 99.54% AUC-ROC, 96.91% accuracy, and 97.65% F1 on the Celeb-DF v2 test set. This was achieved using EfficientNetV2-B3 backbone with Bidirectional LSTM and Temporal Attention layers, trained on a diverse dataset of real and AI-manipulated videos.',
      },
      {
        question: 'How long does analysis take?',
        answer: 'Video analysis completes in under 10 seconds on average, depending on video length and your system\'s GPU availability. Most analyses complete in 5-8 seconds.',
      },
    ],
  },
  {
    category: 'Upload & Formats',
    items: [
      {
        question: 'What video formats are supported?',
        answer: 'We support .mp4, .avi, .mov, .webm, and .mkv video files. We also support image formats like .jpg and .png.',
      },
      {
        question: "What's the maximum file size?",
        answer: 'Maximum upload size is 500MB. If your file is larger, please compress it before uploading.',
      },
      {
        question: 'Can I upload images?',
        answer: 'Yes! You can upload images in .jpg, .png, and other common formats. The detection model works on both images and video frames.',
      },
    ],
  },
  {
    category: 'Privacy & Security',
    items: [
      {
        question: 'Is my video stored after analysis?',
        answer: 'No. Your uploaded files are automatically deleted immediately after analysis completes. We do not store your media.',
      },
      {
        question: 'Is my data encrypted?',
        answer: 'Yes. All uploads are protected with 256-bit encryption. Your data is secure in transit and at rest.',
      },
      {
        question: 'Are you GDPR compliant?',
        answer: 'Yes. Reality Check AI is fully GDPR compliant. We do not track personal data, do not share information with third parties, and delete uploads immediately after processing.',
      },
    ],
  },
  {
    category: 'Getting Started',
    items: [
      {
        question: 'Do I need to sign in?',
        answer: 'Yes. To upload and analyze videos, you need to create a free account. Sign-up takes less than one minute.',
      },
      {
        question: 'How do I interpret the results?',
        answer: 'After analysis, you\'ll see: is_fake (true/false), confidence score (0–100%), label (REAL/FAKE), and frame attention weights showing which frames triggered the detection.',
      },
    ],
  },
]
```

- [ ] **Step 2: Commit**

```bash
git add src/utils/faqData.js
git commit -m "feat: add FAQ content"
```

---

### Task 9: Create SignInPage

**Files:**
- Create: `src/pages/SignInPage.jsx`

- [ ] **Step 1: Write sign-in page**

```jsx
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
```

- [ ] **Step 2: Commit**

```bash
git add src/pages/SignInPage.jsx
git commit -m "feat: create sign-in page with firebase auth"
```

---

### Task 10: Create SignUpPage

**Files:**
- Create: `src/pages/SignUpPage.jsx`

- [ ] **Step 1: Write sign-up page**

```jsx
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
```

- [ ] **Step 2: Commit**

```bash
git add src/pages/SignUpPage.jsx
git commit -m "feat: create sign-up page with password strength"
```

---

### Task 11: Create FAQPage

**Files:**
- Create: `src/pages/FAQPage.jsx`

- [ ] **Step 1: Write FAQ page**

```jsx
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
```

- [ ] **Step 2: Commit**

```bash
git add src/pages/FAQPage.jsx
git commit -m "feat: create FAQ page with accordion"
```

---

### Task 12: Create AboutPage

**Files:**
- Create: `src/pages/AboutPage.jsx`

- [ ] **Step 1: Write About page**

```jsx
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
```

- [ ] **Step 2: Commit**

```bash
git add src/pages/AboutPage.jsx
git commit -m "feat: create about page with pipeline and tech stack"
```

---

### Task 13: Update Navbar for Auth

**Files:**
- Modify: `src/components/Navbar.jsx`

- [ ] **Step 1: Read current Navbar to understand structure**

(Already provided in context from earlier task)

- [ ] **Step 2: Update Navbar with auth integration**

Replace the entire `src/components/Navbar.jsx`:

```jsx
// src/components/Navbar.jsx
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
```

- [ ] **Step 3: Commit**

```bash
git add src/components/Navbar.jsx
git commit -m "feat: integrate auth state into navbar with user menu"
```

---

### Task 14: Update App.jsx Routes

**Files:**
- Modify: `src/App.jsx`

- [ ] **Step 1: Read App.jsx to see current structure**

(You'll read this to understand existing routes)

- [ ] **Step 2: Update App.jsx with new routes and AuthProvider**

Wrap the app with `AuthProvider` and add new routes. Replace `src/App.jsx`:

```jsx
// src/App.jsx
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'

// Pages
import LandingPage from './pages/LandingPage'
import UploadPage from './pages/UploadPage'
import AnalysisPage from './pages/AnalysisPage'
import ResultPage from './pages/ResultPage'
import SignInPage from './pages/SignInPage'
import SignUpPage from './pages/SignUpPage'
import FAQPage from './pages/FAQPage'
import AboutPage from './pages/AboutPage'

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <Navbar />
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/signin" element={<SignInPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/about" element={<AboutPage />} />

          {/* Protected Routes */}
          <Route
            path="/upload"
            element={
              <ProtectedRoute>
                <UploadPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/analysis"
            element={
              <ProtectedRoute>
                <AnalysisPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/result"
            element={
              <ProtectedRoute>
                <ResultPage />
              </ProtectedRoute>
            }
          />

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </Router>
  )
}
```

- [ ] **Step 3: Commit**

```bash
git add src/App.jsx
git commit -m "feat: add new routes and wrap app with auth provider"
```

---

### Task 15: Test Complete Auth Flow

**Files:**
- No files modified (testing only)

- [ ] **Step 1: Start dev server**

```bash
cd reality-check-ai
npm run dev
```

Expected: Server starts on http://localhost:3000

- [ ] **Step 2: Test unauthenticated flow**

1. Visit http://localhost:3000 — should see Landing page
2. Visit http://localhost:3000/faq — should see FAQ page
3. Visit http://localhost:3000/about — should see About page
4. Click "Get Started" button → should redirect to /signin
5. Verify Sign In page loads with email/password/Google fields

- [ ] **Step 3: Test sign-up flow**

1. On /signin, click "Sign up" link → should go to /signup
2. Enter email, password, confirm password
3. Verify password strength indicator works (weak/medium/strong)
4. Verify confirm password mismatch error appears
5. Fill in all fields correctly and submit
6. Should redirect to /upload automatically
7. Verify user menu appears in navbar with email

- [ ] **Step 4: Test sign-in flow**

1. Click user menu → "Sign Out"
2. Should redirect to home
3. Go to /signin
4. Enter email and password from created account
5. Click "Sign In"
6. Should redirect to /upload
7. Verify user menu shows in navbar

- [ ] **Step 5: Test Google login**

1. On /signin, click "Sign in with Google"
2. If you're not already logged in to Google, it will show Google login
3. After logging in, should redirect to /upload
4. Verify user menu shows email in navbar

- [ ] **Step 6: Test protected routes**

1. Sign out (user menu → Sign Out)
2. Try to visit http://localhost:3000/upload
3. Should redirect to /signin automatically
4. Sign in again
5. Should go to /upload
6. Verify AnalysisPage and ResultPage are also protected

- [ ] **Step 7: Test navbar navigation**

1. When logged in, click navbar links (Home, FAQ, About)
2. All should work without issues
3. When logged out, Sign In link should appear
4. FAQ and About should be accessible when logged out

- [ ] **Step 8: Test session persistence**

1. Logged in, refresh page
2. Should stay logged in (Firebase session persists)
3. Close browser, reopen
4. Visit site again → should still be logged in

---

### Task 16: Final Verification & Cleanup

**Files:**
- No specific files (review task)

- [ ] **Step 1: Run npm build to check for errors**

```bash
npm run build
```

Expected: Build succeeds without errors

- [ ] **Step 2: Check git log to verify all commits**

```bash
git log --oneline | head -20
```

Expected: See commits for all tasks

- [ ] **Step 3: Verify no console errors**

Open browser DevTools (F12), check Console tab while:
- Loading each page
- Signing up
- Signing in
- Signing out
- Navigating between pages

Expected: No red errors

- [ ] **Step 4: Final commit**

```bash
git log --oneline --all
git status
```

Expected: All changes committed, clean working directory

---

## Summary

This plan creates a complete authentication system with protected routes and informational pages:

✅ Firebase authentication (email + password + Google)  
✅ AuthContext for global state management  
✅ ProtectedRoute component for restricted pages  
✅ Sign-In page with validation and error handling  
✅ Sign-Up page with password strength indicator  
✅ FAQ page with accordion component  
✅ About page with tech stack and pipeline  
✅ Navbar integration with user menu  
✅ Session persistence across page reloads  
✅ Proper error messages and user feedback  

**Estimated task count:** 16 tasks
**Testing included:** Yes, comprehensive manual testing in Task 15
