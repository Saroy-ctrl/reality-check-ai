# Auth & Info Pages Design Spec
**Date:** 2026-04-13  
**Project:** Reality Check AI  
**Scope:** Sign-In, Sign-Up, FAQ, About pages with Firebase authentication

---

## Overview

This spec defines the design and implementation approach for four new pages in the Reality Check AI frontend:
1. **Sign-In Page** (`/signin`) — Firebase email + password + Google login
2. **Sign-Up Page** (`/signup`) — Create account with minimal fields (email + password)
3. **FAQ Page** (`/faq`) — Accordion list with questions from CLAUDE.md
4. **About Page** (`/about`) — Mission, pipeline, tech stack, trust badges

All pages follow the existing dark theme (navy + cyan accent) and will be protected or public as specified.

---

## Architecture

### Authentication Flow

**Framework:** Firebase Authentication (already configured in `.env`)

**User Journey:**
1. Unauthenticated user visits `/upload` → redirected to `/signin`
2. User signs in or creates account via Firebase
3. Firebase sets session token (managed internally)
4. React Context (`AuthContext`) tracks login state
5. User auto-redirects to `/upload` after successful auth
6. Session persists across page reloads (Firebase handles this)
7. User can log out from navbar → redirects to home

**Auth State Management:**
- Create `AuthContext` with `user` (Firebase user object) and `logout()` function
- Provider wraps entire app in `App.jsx` or `main.jsx`
- `useAuth()` hook available for any component
- `onAuthStateChanged()` listener initializes state on app load

### Routing & Protected Routes

**Public Pages:**
- `/` (Home/Landing)
- `/signin` (Sign-In)
- `/signup` (Sign-Up)
- `/faq` (FAQ)
- `/about` (About)

**Protected Pages** (require login):
- `/upload` (Upload video)
- `/analysis` (Analysis in progress)
- `/result` (Results)

**ProtectedRoute Component:**
```jsx
// Example pseudocode
function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()
  
  if (loading) return <LoadingSpinner />
  if (!user) return <Navigate to={`/signin?next=${location.pathname}`} />
  return children
}
```

---

## Page Designs

### 1. Sign-In Page (`/signin`)

**Purpose:** Authenticate existing users via email/password or Google.

**Layout:**
- Centered card on dark background
- Card width: ~400px
- Uses `COLORS.surface` background with subtle border
- Padding: 48px

**Content:**
```
Heading: "Welcome Back"
Subheading: "Verify media. Expose deepfakes."

[Email Input Field]
[Password Input Field]
[Forgot Password? Link]

[Sign In Button] ← cyan accent, full width

─────────── Or continue with ───────────

[Google Login Button] ← styled button with Google icon
```

**Form Fields:**
- **Email:** type="email", required, validation on blur
- **Password:** type="password", required
- **Forgot Password:** Link (future feature, can be placeholder)
- **Remember Me:** Checkbox (optional, nice-to-have)

**Validation & Error Handling:**
- Email format validation
- Show red error below fields if login fails (e.g., "Invalid credentials")
- Clear errors when user starts typing
- Disable submit button during Firebase request, show spinner

**Success Flow:**
1. User submits valid credentials
2. Firebase validates, returns user object
3. AuthContext updates with user
4. Redirect to `/upload` page
5. User stays logged in (Firebase session persists)

**Styling:**
- Input fields: dark background (`COLORS.surface`), white text
- Focus state: accent color border + glow
- Button: cyan background with hover lift effect (translateY -2px)
- Text: Outfit font (body text), Playfair Display (headings)
- Error text: danger color (#ff4d6a)

---

### 2. Sign-Up Page (`/signup`)

**Purpose:** Create new accounts with minimal friction (email + password only).

**Layout:**
- Same centered card structure as Sign-In
- Card width: ~400px
- Uses `COLORS.surface` background

**Content:**
```
Heading: "Create Account"
Subheading: "Join thousands protecting against deepfakes"

[Email Input Field]
[Password Input Field] ← with strength indicator
[Confirm Password Input Field]

[Create Account Button] ← cyan accent, full width

─────────── Or sign up with ───────────

[Google Login Button]

Already have an account? Sign In ← link to /signin
```

**Form Fields:**
- **Email:** type="email", required, validate format + Firebase availability check
- **Password:** type="password", required, min 8 chars
- **Confirm Password:** type="password", required, must match password field
- **Password Strength Indicator:**
  - Visual bar or text showing: Weak (red) → Medium (yellow) → Strong (green/cyan)
  - Requirements displayed: "Min 8 characters, 1 uppercase, 1 number" (optional, enhance UX)

**Validation & Error Handling:**
- Real-time validation as user types
- Show green checkmark when field is valid
- Show red error when invalid (below field)
- Email exists error: "This email is already registered. Sign In instead?"
- Password mismatch: "Passwords don't match"
- Firebase creation errors: display clear message

**Success Flow:**
1. User submits valid form
2. Firebase creates account + auto-logs in
3. AuthContext updates with user
4. Redirect to `/upload` page
5. Brief success toast (optional: "Account created!")

**Styling:**
- Same as Sign-In (consistent card, input, button styling)
- Strength indicator bar: red (weak) → orange (medium) → cyan (strong)
- Active validation: green checkmarks for valid fields

---

### 3. FAQ Page (`/faq`)

**Purpose:** Answer common questions extracted from CLAUDE.md.

**Layout:**
- Page heading + subheading at top
- Accordion list centered, max width ~700px
- Generous vertical spacing between items

**Content Structure** (4 categories):

**1. How It Works**
- Q: "How does the detection work?"
  A: "[From CLAUDE.md ML Pipeline section] Input Video → Frame Extraction (30 frames) → Face Detection & Crop (224×224) → EfficientNetV2-B3 (spatial features) → Bidirectional LSTM (temporal patterns) → Temporal Attention (frame weighting) → Sigmoid (confidence 0.0–1.0)"

- Q: "What is the model accuracy?"
  A: "Our model achieves 99.54% AUC-ROC, 96.91% accuracy, and 97.65% F1 on the Celeb-DF v2 test set. This was achieved using EfficientNetV2-B3 backbone with Bidirectional LSTM and Temporal Attention layers."

- Q: "How long does analysis take?"
  A: "Video analysis completes in under 10 seconds on average, depending on video length and your system's GPU availability."

**2. Upload & Formats**
- Q: "What video formats are supported?"
  A: "We support .mp4, .avi, .mov, .webm, and .mkv video files. We also support image formats like .jpg and .png."

- Q: "What's the maximum file size?"
  A: "Maximum upload size is 500MB. If your file is larger, please compress it before uploading."

- Q: "Can I upload images?"
  A: "Yes! You can upload images in .jpg, .png, and other common formats. The detection model works on both images and video frames."

**3. Privacy & Security**
- Q: "Is my video stored after analysis?"
  A: "No. Your uploaded files are automatically deleted immediately after analysis completes. We do not store your media."

- Q: "Is my data encrypted?"
  A: "Yes. All uploads are protected with 256-bit encryption. Your data is secure in transit and at rest."

- Q: "Are you GDPR compliant?"
  A: "Yes. Reality Check AI is fully GDPR compliant. We do not track personal data, do not share information with third parties, and delete uploads immediately after processing."

**4. Getting Started**
- Q: "Do I need to sign in?"
  A: "Yes. To upload and analyze videos, you need to create a free account. Sign-up takes less than one minute."

- Q: "How do I interpret the results?"
  A: "After analysis, you'll see: is_fake (true/false), confidence score (0–100%), label (REAL/FAKE), and frame attention weights showing which frames triggered the detection."

**Accordion Component:**
- Click question to expand answer
- Only one accordion open at a time (or allow multiple—design choice)
- Smooth slide-down animation on expand/collapse
- Plus (+) icon next to question, rotates to minus (−) when open
- Question text in white, answer in muted text
- Subtle hover effect on closed accordion items

**Styling:**
- Accordion item: border top and bottom, padding 20px, margin 16px 0
- Border color: `COLORS.borderSubtle`
- Hover (closed): slightly lighter background
- Active (open): background = `COLORS.surface`
- Question text: Outfit font, 16px, bold
- Answer text: Outfit font, 14px, `COLORS.textMuted`, line-height 1.6

---

### 4. About Page (`/about`)

**Purpose:** Explain the project, showcase technology, build trust.

**Layout:**
- Multiple sections scrolling vertically
- Consistent padding and spacing (60px vertical sections)
- Max content width ~800px, centered

**Section 1: Hero/Mission**
```
Heading: "About Reality Check AI"
Subheading: "AI-Powered Deepfake Detection"
Description: "Reality Check AI analyzes videos to classify them as 
real or AI-manipulated using state-of-the-art deep learning. 
In seconds, our model can detect digital forgeries with 
99.54% accuracy."

[4 Stats Cards in a row:]
- 99.54% | AUC-ROC
- 96.91% | Accuracy
- 97.65% | F1 Score
- <10s | Analysis Time

(Use AnimatedStat component if available, or create simple cards)
```

**Section 2: How It Works**
```
Heading: "The Detection Pipeline"
Subheading: "Advanced AI in 5 Steps"

[5 Pipeline Step Cards in a column, using PIPELINE_STEPS from constants:]
1. 🎞️ Frame Extraction | Sampling 30 frames via FFmpeg
2. 👁️ Face Detection | RetinaFace isolating facial regions
3. 🧠 Spatial Analysis | EfficientNet-B3 feature extraction
4. ⏱️ Temporal Attention | LSTM analyzing frame consistency
5. 📊 Classification | Sigmoid confidence scoring
```

**Section 3: Technology Stack**
```
Heading: "Built With Cutting-Edge Technology"

[Two Column Layout:]

LEFT: Frontend
  • React 18
  • Vite 6
  • Tailwind CSS 3
  • Framer Motion
  • Axios

RIGHT: Backend & ML
  • FastAPI
  • Uvicorn
  • PyTorch 2.5
  • EfficientNetV2-B3
  • Bidirectional LSTM
```

**Section 4: Trust & Security**
```
Heading: "We Protect Your Data"

[4 Trust Badge Cards (from TRUST_BADGES constant):]
🔒 256-bit Encrypted Uploads
🗑️ Files Deleted After Analysis
🛡️ GDPR Compliant
⚡ Results in Under 10 Seconds
```

**Styling:**
- Headings: Playfair Display, large (48px), bold
- Subheadings: Playfair Display, 20px, accent color
- Section spacing: 80px vertical margin between sections
- Stats/cards: `COLORS.surface` background, `COLORS.borderSubtle` border, border-radius 12px
- Card padding: 24px
- Icons: Large emoji or SVG (32px+)

---

## Navbar Integration

### Navbar State Changes

**When Logged Out:**
- Nav links: Home | FAQ | About | Sign In
- CTA button: "Get Started" (links to `/upload`, but redirects to `/signin` if not authenticated)

**When Logged In:**
- Nav links: Home | FAQ | About | (User dropdown menu)
- User menu dropdown shows:
  - User email (read-only display)
  - Separator line
  - "Sign Out" button
- CTA button: "Get Started" (goes directly to `/upload`)

### Implementation Details

**AuthContext Integration:**
- Navbar calls `useAuth()` to get `user` and `logout()` function
- Conditionally render Sign-In link or User dropdown based on `user`
- On logout, clear Firebase session and redirect to home

**Current Page Highlight:**
- Existing highlight logic continues to work
- Use `useLocation()` to check active route

---

## Protected Routes Implementation

**ProtectedRoute Component:**
- Created in `src/components/ProtectedRoute.jsx`
- Wraps Upload, Analysis, Result pages
- Checks `useAuth()` for `user` object
- If user exists: render page
- If no user: redirect to `/signin?next={current_path}` (allows return after login)
- During auth check: show loading spinner or nothing

**Routes Configuration:**
```jsx
import ProtectedRoute from './components/ProtectedRoute'

<Routes>
  <Route path="/" element={<LandingPage />} />
  <Route path="/signin" element={<SignInPage />} />
  <Route path="/signup" element={<SignUpPage />} />
  <Route path="/faq" element={<FAQPage />} />
  <Route path="/about" element={<AboutPage />} />
  <Route path="/upload" element={<ProtectedRoute><UploadPage /></ProtectedRoute>} />
  <Route path="/analysis" element={<ProtectedRoute><AnalysisPage /></ProtectedRoute>} />
  <Route path="/result" element={<ProtectedRoute><ResultPage /></ProtectedRoute>} />
</Routes>
```

---

## Styling & Consistency

### Design System

All pages use the existing `COLORS` constant:
- Background: `COLORS.bg` (#0d1520)
- Surface: `COLORS.surface` (#111d2e)
- Accent: `COLORS.accent` (#00e5a0)
- Danger: `COLORS.danger` (#ff4d6a)
- Text: `COLORS.text` (#ffffff)
- Muted: `COLORS.textMuted` (rgba white 0.5)

### Fonts

- **Headings:** Playfair Display (serif, bold/italic)
- **Body:** Outfit (sans-serif)
- **Monospace:** JetBrains Mono (if needed)

### Component Reuse

- Input fields: Create reusable `FormInput` component with validation styling
- Buttons: Reuse existing button styling (cyan accent, hover lift, transitions)
- Cards: Reuse surface + border styling for FAQ accordion, About stats
- Icons: Use emoji or simple SVG icons (consistent with existing pages)

---

## Error Handling & Edge Cases

### Sign-In/Sign-Up

| Scenario | Handling |
|----------|----------|
| Email already exists (sign-up) | Show error: "Email already registered. Sign In instead?" |
| Invalid email format | Real-time validation, disable submit |
| Password too short | Show error: "Password must be 8+ characters" |
| Passwords don't match (sign-up) | Show error below confirm field |
| Firebase network error | Show error: "Network error. Please try again." |
| User clicks Google but cancels | Return to form, no error (cancel is normal) |
| Auth token expires | On next API call, redirect to `/signin` |

### Protected Routes

| Scenario | Handling |
|----------|----------|
| Logged-in user visits `/upload` | Render page normally |
| Logged-out user visits `/upload` | Redirect to `/signin?next=/upload` |
| User logs out while on `/upload` | Redirect to home `/` |
| Auth state still loading | Show spinner or skeleton, don't redirect yet |

---

## Testing Considerations

### Manual Testing (before marking complete)

- [ ] Sign-up with email + password works end-to-end
- [ ] Google login works for sign-up
- [ ] Sign-in with email + password works
- [ ] Google login works for sign-in
- [ ] Password validation (strength, match) works in real-time
- [ ] Errors display correctly and clear when user types
- [ ] After sign-up, user is logged in and redirected to `/upload`
- [ ] After sign-in, user is redirected to `/upload`
- [ ] Logout button appears in navbar when logged in
- [ ] Logout clears session and redirects to home
- [ ] Accessing `/upload` when logged out redirects to `/signin`
- [ ] FAQ accordion expands/collapses smoothly
- [ ] About page displays all sections and stats
- [ ] All pages styled consistently with existing design
- [ ] Mobile responsive (if applicable)

---

## Future Enhancements (Out of Scope)

- Password reset via email
- Social login (GitHub, Apple)
- User profile page
- Email verification on sign-up
- Two-factor authentication
- Passwordless login (magic links)

---

## Summary

This design provides a complete authentication and information architecture for Reality Check AI:

✅ Firebase Auth for simple, secure user management  
✅ Separate sign-in/sign-up pages with Google OAuth option  
✅ Protected routes for upload/analysis pages  
✅ FAQ page with content from CLAUDE.md  
✅ About page showcasing tech stack and pipeline  
✅ Navbar integration with user menu and logout  
✅ Consistent styling matching existing pages  

**Next Step:** Create implementation plan and start building.
