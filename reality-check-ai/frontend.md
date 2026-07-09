# Reality Check AI — Frontend Documentation

## Overview

The frontend is a React single-page application built with Vite. It provides the user interface for uploading media, running deepfake detection analysis, and viewing results. It also includes authentication (Firebase), informational pages (FAQ, About), and a consistent dark-themed design system.

---

## Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18 | UI framework |
| Vite | 6 | Build tool and dev server |
| React Router | v6 | Client-side routing |
| Firebase | 12.x | Authentication (email + Google) |
| Axios | — | HTTP client for API requests |
| Tailwind CSS | 3 | Utility classes (custom animations) |
| Framer Motion | — | Animations |
| Outfit (Google Font) | — | Body/UI typeface |
| Playfair Display (Google Font) | — | Display/heading typeface |
| JetBrains Mono (Google Font) | — | Monospace / data labels |

---

## Running Locally

```bash
cd reality-check-ai
npm install
npm run dev          # Dev server on http://localhost:3000
npm run build        # Production build
npm run preview      # Preview production build
```

Vite proxies `/api/*` → `http://localhost:8000` (FastAPI backend).

### Environment Variables (`.env`)

```
VITE_API_URL=http://localhost:8000
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

---

## Project Structure

```
src/
├── App.jsx                    # Root: Router, AuthProvider, routes
├── main.jsx                   # Entry point
│
├── pages/                     # Full-page route components
│   ├── LandingPage.jsx        # Public — hero, stats, trust badges
│   ├── SignInPage.jsx         # Public — email/password + Google login
│   ├── SignUpPage.jsx         # Public — create account with password strength
│   ├── FAQPage.jsx            # Public — accordion FAQ from faqData.js
│   ├── AboutPage.jsx          # Public — mission, pipeline, tech, trust
│   ├── UploadPage.jsx         # Protected — drag & drop file upload
│   ├── AnalysisPage.jsx       # Protected — pipeline progress animation
│   └── ResultPage.jsx         # Protected — confidence gauge + frame grid
│
├── components/                # Reusable UI components
│   ├── Navbar.jsx             # Sticky nav — auth-aware, user menu, logout
│   ├── ProtectedRoute.jsx     # Auth guard — redirects to /signin if no user
│   ├── FormInput.jsx          # Text input with label, validation, error state
│   ├── Accordion.jsx          # Collapsible FAQ items
│   ├── DropZone.jsx           # Drag & drop file upload area
│   ├── ConfidenceGauge.jsx    # Circular gauge for fake/real confidence score
│   ├── FrameGrid.jsx          # Grid of analyzed video frames
│   ├── PipelineTracker.jsx    # Step-by-step analysis progress
│   ├── PipelineStep.jsx       # Single step in analysis pipeline
│   ├── DonutChart.jsx         # Real vs fake donut chart (Landing page)
│   ├── AnimatedStat.jsx       # Animated counter stat display
│   ├── TrustBadges.jsx        # Row of 4 security/privacy badges
│   └── InfoCard.jsx           # Small info card with icon and text
│
├── contexts/
│   └── AuthContext.jsx        # Global auth state — user, loading, logout()
│
├── hooks/
│   ├── useAuth.js             # Access AuthContext (throws if outside Provider)
│   ├── useFileUpload.js       # Drag & drop, file validation, selection state
│   ├── useAnalysis.js         # Pipeline animation + API call logic
│   └── useAnimatedCounter.js  # Animated number counter for stats
│
├── services/
│   ├── api.js                 # Axios instance — JWT interceptor, 401 handler
│   ├── analysisService.js     # Analysis API methods
│   └── authService.js        # Auth service helpers
│
├── utils/
│   ├── constants.js           # COLORS, PIPELINE_STEPS, TRUST_BADGES, limits
│   ├── auth.js                # Firebase init + signIn/signUp/signOut helpers
│   ├── faqData.js             # FAQ_ITEMS data (4 categories, 11 questions)
│   └── formatters.js         # formatConfidence, formatFileSize, isValidFileType
│
└── styles/
    └── globals.css            # Global styles + Tailwind + custom animations
```

---

## Routing

| Path | Page | Auth Required |
|------|------|--------------|
| `/` | LandingPage | No |
| `/signin` | SignInPage | No |
| `/signup` | SignUpPage | No |
| `/faq` | FAQPage | No |
| `/about` | AboutPage | No |
| `/upload` | UploadPage | **Yes** |
| `/analysis` | AnalysisPage | **Yes** |
| `/result` | ResultPage | **Yes** |
| `/*` | → redirect `/` | — |

Protected routes are wrapped with `<ProtectedRoute>` in `App.jsx`. If the user is not signed in, `ProtectedRoute` redirects to `/signin?next=<current-path>`.

App structure in `App.jsx`:
```
<Router>
  <AuthProvider>
    <Navbar />
    <Routes>...</Routes>
  </AuthProvider>
</Router>
```

---

## Design System

### Colors (`src/utils/constants.js`)

| Token | Value | Usage |
|-------|-------|-------|
| `COLORS.bg` | `#0d1520` | Page background |
| `COLORS.bgDark` | `#0a1018` | Navbar background |
| `COLORS.surface` | `#111d2e` | Cards, panels, inputs |
| `COLORS.surfaceLight` | `#162236` | Hover states on cards |
| `COLORS.accent` | `#00e5a0` | Primary accent (cyan-green) |
| `COLORS.accentDim` | `rgba(0,229,160,0.12)` | Accent background tint |
| `COLORS.danger` | `#ff4d6a` | Fake detection, errors |
| `COLORS.dangerDim` | `rgba(255,77,106,0.12)` | Error background tint |
| `COLORS.border` | `rgba(0,229,160,0.15)` | Accent borders |
| `COLORS.borderSubtle` | `rgba(255,255,255,0.06)` | Subtle dividers |
| `COLORS.text` | `#ffffff` | Primary text |
| `COLORS.textMuted` | `rgba(255,255,255,0.5)` | Secondary text |
| `COLORS.textDim` | `rgba(255,255,255,0.3)` | Tertiary / label text |

### Typography

All fonts are loaded via Google Fonts.

| Font | Variable | Usage |
|------|----------|-------|
| Playfair Display | `'Playfair Display', serif` | Page headings (italic, bold) |
| Outfit | `'Outfit', sans-serif` | Body text, nav, buttons, labels |
| JetBrains Mono | `'JetBrains Mono', monospace` | Data labels, stats subtitles |

### Styling Approach

- **Inline styles** used throughout (not Tailwind classes) — enables direct use of COLORS tokens
- **Tailwind** used only for custom animations (`animate-fade-in-up`, `animate-pulse-glow`)
- All measurements in `px` — no rem/em except where inherited
- Consistent hover patterns: `translateY(-2px)` lift, border color change to accent

### Animations (globals.css)

| Class | Effect |
|-------|--------|
| `animate-fade-in-up` | Fade in + slide up (stagger 0) |
| `animate-fade-in-up-delay-1` | Same, 150ms delay |
| `animate-fade-in-up-delay-2` | Same, 300ms delay |
| `animate-fade-in-up-delay-3` | Same, 450ms delay |
| `animate-fade-in-up-delay-4` | Same, 600ms delay |
| `animate-pulse-glow` | Pulsing glow on accent dot |

---

## Authentication

### Architecture

Firebase Authentication manages sessions. React Context (`AuthContext`) exposes the state globally.

```
Firebase SDK
  ↓
src/utils/auth.js         (signInWithEmail, signUpWithEmail, signInWithGoogle, logOut)
  ↓
src/contexts/AuthContext.jsx   (AuthProvider — user, loading, error, logout)
  ↓
src/hooks/useAuth.js      (useAuth() — access context in any component)
  ↓
Components: Navbar, ProtectedRoute, SignInPage, SignUpPage
```

### AuthContext

Provided via `AuthProvider` wrapping the entire app. Values:

| Property | Type | Description |
|----------|------|-------------|
| `user` | `FirebaseUser \| null` | Current authenticated user |
| `loading` | `boolean` | `true` while Firebase checks session on load |
| `error` | `string \| null` | Last auth error message |
| `logout` | `() => Promise<void>` | Signs out + clears user state |

### Auth Flows

**Sign In (`/signin`):**
1. User submits email + password
2. `signInWithEmail(email, password)` called → Firebase validates
3. `onAuthStateChanged` fires → `user` set in context
4. Redirect to `/upload`

**Sign Up (`/signup`):**
1. User submits email + password (validated: 8+ chars, match)
2. `signUpWithEmail(email, password)` called → Firebase creates account
3. Auto-logged in, redirect to `/upload`

**Google Login:**
1. `signInWithGoogle()` opens Firebase popup
2. On success, `user` set in context
3. Redirect to `/upload`

**Sign Out:**
1. User clicks "Sign Out" in navbar dropdown
2. `logout()` called → Firebase clears session
3. Context sets `user = null`
4. Redirect to `/`

**Session Persistence:**
- Firebase automatically restores session on page refresh via `onAuthStateChanged`
- `loading = true` until initial auth check completes (prevents flash-redirect)

### API Authentication

`src/services/api.js` attaches a JWT token to every request:

```javascript
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})
```

On 401 response, clears token and redirects to `/signin`.

---

## Pages

### LandingPage `/`

Hero section with animated headline, stats, CTA buttons, and a DonutChart. Shows 83% real vs 17% fake distribution sample.

**Components used:** `DonutChart`, `TrustBadges`, `AnimatedStat`

**Key elements:**
- SVG grid background pattern (3% opacity)
- Animated pulsing dot on "AI-Powered Detection" badge
- Stats: 2.4M+ files analyzed, 85%+ accuracy, <8s analysis time

---

### SignInPage `/signin`

Centered card form for returning users.

**Components used:** `FormInput`

**Features:**
- Email + password inputs
- Firebase error messages (e.g. "Invalid email or password" for `auth/invalid-credential`)
- Loading spinner on submit button during request
- Google login button
- Link to `/signup`
- Redirects to `/upload` on success (or if already logged in)

---

### SignUpPage `/signup`

Centered card form for new users.

**Components used:** `FormInput`

**Features:**
- Email, password, confirm password fields
- Real-time password strength indicator (weak/medium/strong → red/orange/cyan)
  - Weak: `< 8 chars`
  - Medium: `≥ 8 chars`
  - Strong: `≥ 8 chars + uppercase + number`
- Confirm password mismatch error
- Google signup button
- Firebase error handling (e.g. "Email already registered" for `auth/email-already-in-use`)
- Redirects to `/upload` on success

---

### FAQPage `/faq`

Accordion FAQ page with 4 categories and 11 questions sourced from project knowledge.

**Components used:** `Accordion`

**Categories:**
1. How It Works (3 questions)
2. Upload & Formats (3 questions)
3. Privacy & Security (3 questions)
4. Getting Started (2 questions)

---

### AboutPage `/about`

Four-section informational page.

**Components used:** none (uses `PIPELINE_STEPS`, `TRUST_BADGES` from constants)

**Sections:**
1. **Hero** — Tagline + 4 stats cards (99.54% AUC-ROC, 96.91% accuracy, 97.65% F1, <10s)
2. **Detection Pipeline** — 5-step cards using `PIPELINE_STEPS` constant
3. **Tech Stack** — Two-column list: Frontend (React, Vite, etc.) + Backend & ML (FastAPI, PyTorch, etc.)
4. **Trust & Security** — 4 cards using `TRUST_BADGES` constant

---

### UploadPage `/upload` *(Protected)*

File upload interface with drag & drop.

**Components used:** `DropZone`, `InfoCard`

**Features:**
- Animated headline on load
- Drag & drop zone (via `DropZone` component + `useFileUpload` hook)
- On file select → navigates to `/analysis`
- Two info cards: "What We Check" and "Privacy & Security"
- "Start Analysis →" CTA button

---

### AnalysisPage `/analysis` *(Protected)*

Shows pipeline animation while the backend processes the video.

**Components used:** `PipelineTracker`, `PipelineStep`

**Features:**
- 5-step pipeline animation (1 step activates per second)
- Frame counter during "Spatial Analysis" step (counts 0→30)
- Real API call to `POST http://localhost:8000/api/analyze`
- On success → passes result to ResultPage via state and navigates to `/result`
- On API failure → navigates to `/result` with error state

---

### ResultPage `/result` *(Protected)*

Displays the analysis outcome.

**Components used:** `ConfidenceGauge`, `FrameGrid`

**Features:**
- `ConfidenceGauge` — circular gauge showing confidence score + REAL/FAKE label
- Stats grid: frames analyzed, faces detected, model name
- `FrameGrid` — grid of 30 frame cells colored by fake/real result
- "Analyze Another" → navigates back to `/upload`
- "Download Report" button (visual only — placeholder)

---

## Components

### Navbar

Sticky top bar, height 64px, `z-index: 100`.

**Auth-aware behavior:**
- Logged out: shows Home | FAQ | About | **Sign In** | Get Started
- Logged in: shows Home | FAQ | About | **👤 [username]** (dropdown) | Get Started

User menu dropdown shows:
- Full email (read-only)
- "Sign Out" button → calls `logout()` + redirects to `/`

---

### ProtectedRoute

Wraps protected pages in `App.jsx`.

```jsx
<ProtectedRoute>
  <UploadPage />
</ProtectedRoute>
```

- While `loading = true`: shows centered spinner
- If `user = null`: redirects to `/signin?next=/upload`
- If `user` exists: renders children

---

### FormInput

Reusable input field for auth forms.

**Props:**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | string | — | Label above input |
| `type` | string | `'text'` | Input type (email, password, text) |
| `value` | string | — | Controlled value |
| `onChange` | function | — | Change handler |
| `onBlur` | function | — | Blur handler |
| `error` | string | — | Error message shown below input |
| `placeholder` | string | — | Input placeholder |
| `disabled` | boolean | `false` | Disables input |
| `required` | boolean | `false` | Shows red asterisk on label |

Focus state: accent border (`#00e5a0`). Error state: danger border + error text below.

---

### Accordion

Collapsible list for FAQ. One item open at a time.

**Props:**

| Prop | Type | Description |
|------|------|-------------|
| `items` | `{ question: string, answer: string }[]` | Array of Q&A pairs |

Toggle opens/closes answers with smooth visual transition. Plus icon rotates 180° when open.

---

### DropZone

Drag & drop file upload area.

**Uses:** `useFileUpload` hook internally.

Handles:
- `dragover`, `dragleave`, `drop` events
- File input click
- Visual feedback on drag hover
- Validates file type and size on selection

---

### ConfidenceGauge

SVG circular gauge showing deepfake confidence score.

- Green arc + "REAL" label when `isFake = false`
- Red arc + "FAKE" label when `isFake = true`
- Shows confidence percentage in center

---

### FrameGrid

Grid of 30 cells representing analyzed video frames.

- Green cells: frames classified as real
- Red cells: frames classified as fake

---

### DonutChart

Two-segment donut chart on the Landing page showing real vs fake distribution.

**Props:** `realPercent` (number), `size` (number, default 300)

---

### AnimatedStat

Animated counter that counts up to a target value on mount.

**Props:** `value` (display string like "2.4M+"), `label` (string)

---

### TrustBadges

Row of 4 trust badges from `TRUST_BADGES` constant:
- 🔒 256-bit Encrypted Uploads
- 🗑️ Files Deleted After Analysis
- 🛡️ GDPR Compliant
- ⚡ Results in Under 10 Seconds

---

### InfoCard

Simple card with icon, colored title, and body text.

**Props:** `icon` (emoji/string), `title` (string), `titleColor` (hex), `children` (text content)

---

### PipelineTracker / PipelineStep

Shows the 5-step analysis pipeline (`PIPELINE_STEPS` constant).

Each step shows: icon, label, detail, status (pending → active → done).

---

## Hooks

### `useAuth()`

Access auth context. Must be inside `<AuthProvider>`.

```javascript
const { user, loading, logout } = useAuth()
```

Throws `Error('useAuth must be used within AuthProvider')` if used outside provider.

---

### `useFileUpload()`

Manages file drag/drop and selection state.

```javascript
const {
  isDragOver, error, selectedFile, fileInputRef,
  onDragOver, onDragLeave, onDrop, onFileChange,
  openFilePicker, reset,
} = useFileUpload()
```

Validates file type (`video/mp4`, `video/webm`, `image/jpeg`, etc.) and size (max `MAX_FILE_SIZE_MB`).

---

### `useAnalysis(file, onComplete)`

Drives the analysis pipeline animation and API call.

```javascript
const { currentStep, stepStatuses, analyzedFrames, isRunning } = useAnalysis(file, onComplete)
```

- Animates pipeline steps 1 per second
- Increments frame counter during step 2 (Spatial Analysis)
- Makes real `POST /api/analyze` request with `FormData`
- Calls `onComplete({ isFake, confidence, frames, facesDetected, attentionWeights, processingTime })` when done
- On API failure, calls `onComplete` with error state

---

### `useAnimatedCounter(targetValue, duration)`

Counts from 0 to `targetValue` over `duration` ms. Used in `AnimatedStat`.

---

## Services & Utilities

### `src/services/api.js`

Axios instance with:
- `baseURL`: `VITE_API_URL` or `http://localhost:8000`
- `timeout`: 120,000ms (2 minutes for large videos)
- **Request interceptor**: Attaches `Authorization: Bearer <token>` from localStorage
- **Response interceptor**: On 401 → clears token, redirects to `/signin`

---

### `src/utils/auth.js`

Firebase auth helpers:

| Function | Description |
|----------|-------------|
| `signUpWithEmail(email, password)` | Create new account |
| `signInWithEmail(email, password)` | Sign in existing account |
| `signInWithGoogle()` | Google OAuth popup |
| `logOut()` | Sign out current user |
| `onAuthStateChangedListener(callback)` | Subscribe to auth state changes |

Also exports `auth` (Firebase Auth instance) and `googleProvider`.

---

### `src/utils/constants.js`

Central source of design tokens and shared data:

| Export | Type | Description |
|--------|------|-------------|
| `COLORS` | object | Full color token map |
| `PIPELINE_STEPS` | array | 5 analysis steps with id, label, detail, icon |
| `TRUST_BADGES` | array | 4 trust/security badge objects |
| `ACCEPTED_FILE_TYPES` | string | `'video/*,image/*'` |
| `MAX_FILE_SIZE_MB` | number | `100` |
| `FRAME_COUNT` | number | `30` |

---

### `src/utils/faqData.js`

Exports `FAQ_ITEMS` — array of 4 category objects, each with `category` (string) and `items` (array of `{ question, answer }`).

Total: 11 FAQ items across How It Works, Upload & Formats, Privacy & Security, Getting Started.

---

### `src/utils/formatters.js`

| Function | Description |
|----------|-------------|
| `formatConfidence(score)` | `0.94 → "94.0%"` |
| `formatFileSize(bytes)` | `1048576 → "1.0 MB"` |
| `getFileExtension(filename)` | `"video.mp4" → "mp4"` |
| `isValidFileType(file)` | Returns `true` for supported MIME types |

Valid MIME types: `video/mp4`, `video/quicktime`, `video/x-msvideo`, `video/webm`, `image/jpeg`, `image/png`, `image/webp`

---

## Data Flow: Upload → Analysis → Result

```
UploadPage
  → User drops file
  → useFileUpload validates file
  → onFileSelect(file) called
  → navigate('/analysis')

AnalysisPage
  → useAnalysis(file, onComplete) auto-starts
  → Animates pipeline steps (1 per second)
  → POST /api/analyze with FormData
  → Backend returns { is_fake, confidence, frames_analyzed, faces_detected, attention_weights, processing_time_ms }
  → onComplete({ isFake, confidence, frames, facesDetected, attentionWeights, processingTime })
  → navigate('/result')

ResultPage
  → Renders ConfidenceGauge with result.confidence + result.isFake
  → Renders stats grid (frames, faces, model)
  → Renders FrameGrid for frame-level visualization
  → "Analyze Another" → reset() + navigate('/upload')
```

---

## File Upload Constraints

| Parameter | Value |
|-----------|-------|
| Max file size | 100MB (frontend) / 500MB (backend) |
| Accepted video formats | `.mp4`, `.mov`, `.avi`, `.webm` |
| Accepted image formats | `.jpg`, `.png`, `.webp` |
| MIME type validation | Done client-side in `useFileUpload` |
