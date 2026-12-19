import React, { useEffect } from 'react'
import { Routes, Route, Navigate, useLocation, useParams } from 'react-router-dom'
import { supabase } from './lib/supabase'
import { useAuthStore } from './store/authStore'
import { useProgressStore } from './store/progressStore'
import { useCoachStore } from './store/coachStore'
import { useSubscriptionStore } from './store/subscriptionStore'
import { useMedStudentAccessStore } from './store/medStudentAccessStore'
import { peekAuthTrack } from './utils/medStudentCheckout'
import { LandingPage } from './pages/LandingPage'
import { DashboardPage } from './pages/DashboardPage'
import { DecksPage } from './pages/DecksPage'
import { StudyPage } from './pages/StudyPage'
import { PricingPage } from './pages/PricingPage'
import { SettingsPage } from './pages/SettingsPage'
import { CheckoutSuccessPage } from './pages/CheckoutSuccessPage'
import { CheckoutCancelPage } from './pages/CheckoutCancelPage'
import { TermsPage } from './pages/TermsPage'
import { PrivacyPage } from './pages/PrivacyPage'
import { AdminPage } from './pages/AdminPage'
import { StatsPage } from './pages/StatsPage'
import { DifferentialSprintPage } from './pages/DifferentialSprintPage'
import { ProceduresPage } from './pages/ProceduresPage'
import { CheatSheetsPage } from './pages/CheatSheetsPage'
import { FlashcardsHubPage } from './pages/FlashcardsHubPage'
import { CheatSheetsHubPage } from './pages/CheatSheetsHubPage'
import { LoginPage, RegisterPage, ForgotPasswordPage, ResetPasswordPage } from './components/auth/AuthForms'
import { MedStudentsLandingPage } from './pages/medstudents/MedStudentsLandingPage'
import { LibraryIndexPage } from './pages/medstudents/LibraryIndexPage'
import { LibraryArticlePage } from './pages/medstudents/LibraryArticlePage'
import { ComingSoonPage } from './pages/medstudents/ComingSoonPage'
import { MedStudentQuestionBankPage } from './pages/medstudents/MedStudentQuestionBankPage'
import { MedStudentCheatSheetsPage } from './pages/medstudents/MedStudentCheatSheetsPage'
import { MedStudentPricingPage } from './pages/medstudents/MedStudentPricingPage'
import { MedStudentHowToReadPage } from './pages/medstudents/MedStudentHowToReadPage'
import { RedeemPage } from './pages/RedeemPage'
import { FLASHCARDS_PATH, DIFFERENTIALS_PATH, flashcardsPath, subspecialtyIdFromParam } from './data/routes'
import { Analytics } from '@vercel/analytics/react'
import { safeFbq } from './utils/metaPixel'
import { Footer } from './components/layout/Footer'
import { PromoBanner } from './components/layout/PromoBanner'

// ── Footer hidden on study page ──────────────────────────────
const FOOTER_HIDDEN = [
  '/study', '/login', '/register',
  '/forgot-password', '/reset-password',
  '/checkout/success', '/checkout/cancel',
  '/admin',
]

function FooterWithGuard() {
  const { pathname } = useLocation()
  if (FOOTER_HIDDEN.includes(pathname)) return null
  return <Footer />
}

// The resident pricing promo has no equivalent on the med-student track
// (there's nothing paid there yet) — showing it would advertise a resident
// discount on a page with no resident content, so it's hidden there.
function PromoBannerWithGuard() {
  const { pathname } = useLocation()
  if (pathname.startsWith('/medstudents')) return null
  // A med student who clicked Sign In/Up from the med-student nav can land
  // on these shared auth pages — the resident promo banner (discount code,
  // "any plan" pricing) is confusing/irrelevant there, so suppress it only
  // for that specific case. A resident's own /login or /register visit
  // (no track flag set) is completely unaffected.
  if ((pathname === '/login' || pathname === '/register') && peekAuthTrack() === 'medstudent') return null
  return <PromoBanner />
}

// ── Scroll to top on every navigation (or to the #hash target, if any —
// used by the med-student Library's group quick-jump chips) ────────────
function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) { el.scrollIntoView(); return }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

// ── Meta Pixel PageView on client-side navigation ─────────────
// index.html's inline Meta Pixel snippet fires the PageView for the first
// page load. The pixel's own history-based SPA tracking doesn't reliably
// fire for this app, so this sends one PageView per in-app route change.
// Tracking the last-sent path (rather than "skip the first run") keeps it
// from double-firing under StrictMode's dev double-effect.
let lastPixelPath = typeof window !== 'undefined' ? window.location.pathname : null
function MetaPixelPageView() {
  const { pathname } = useLocation()
  useEffect(() => {
    if (pathname === lastPixelPath) return
    lastPixelPath = pathname
    safeFbq('track', 'PageView')
  }, [pathname])
  return null
}

// ── Old URLs ──────────────────────────────────────────────────
// /decks/* became /flashcards/* (and /differential-sprint became
// /differentials). vercel.json sends crawlers and old links there with a
// real 301; these only cover in-app navigation and the local dev server.
function LegacyDeckRedirect() {
  const { subspecialtyId } = useParams()
  const id = subspecialtyIdFromParam(subspecialtyId)
  return <Navigate to={id ? flashcardsPath(id) : FLASHCARDS_PATH} replace />
}

// ── Route guards ──────────────────────────────────────────────

function RequireAuth({ children }) {
  const { isAuthenticated, isLoading } = useAuthStore()
  if (isLoading) return <AppLoader />
  if (!isAuthenticated) return <Navigate to="/login" replace />
  return children
}

function RedirectIfAuth({ children }) {
  const { isAuthenticated, isLoading } = useAuthStore()
  if (isLoading) return <AppLoader />
  if (isAuthenticated) return <Navigate to="/dashboard" replace />
  return children
}

// Blocks content routes once a paid plan has lapsed, sending the user to
// /pricing to resubscribe. subscriptionStore.isLoaded only ever becomes true
// for an authenticated user (loadSubscription is never called for anonymous
// visitors), so we must gate on auth state first — otherwise an anonymous
// visitor to an unguarded route like /flashcards would be stuck on AppLoader forever.
function RedirectIfExpired({ children }) {
  const { isAuthenticated, isLoading: authLoading } = useAuthStore()
  const { isExpired, isLoaded: subLoaded } = useSubscriptionStore()
  if (authLoading) return <AppLoader />
  if (isAuthenticated && !subLoaded) return <AppLoader />
  if (isExpired) return <Navigate to="/pricing" replace />
  return children
}

function AppLoader() {
  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'var(--bg-primary)', flexDirection: 'column', gap: '16px',
    }}>
      <img
        src="/logo-mark.jpg"
        alt="RadiologyStack"
        style={{
          width: '40px', height: '40px', borderRadius: '10px', objectFit: 'cover',
          animation: 'pulse 1.5s ease-in-out infinite',
        }}
      />
      <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Loading…</div>
    </div>
  )
}

// Fire-and-forget: records that this user opened the app, for the admin
// dashboard's "last seen" column. Only called once per genuine new session
// (not on every tab focus / token refresh), same cadence as the data loads
// beside it. Upserts just this one column, so it never clobbers last_studied
// on a row persistMeta() already wrote to.
function recordVisit(userId) {
  supabase
    .from('user_meta')
    .upsert({ user_id: userId, last_seen_at: new Date().toISOString() }, { onConflict: 'user_id' })
    .then(({ error }) => {
      if (error) console.warn('[app] recordVisit error:', error.message)
    })
}

// Fire-and-forget welcome email. The endpoint is idempotent (checks
// email_log before sending), so calling this on every explicit sign-in
// (not just the very first one) is safe — it only ever actually sends
// once per account, whether email confirmation is on or off.
function maybeSendWelcomeEmail(accessToken) {
  fetch('/api/send-welcome-email', {
    method: 'POST',
    headers: { Authorization: `Bearer ${accessToken}` },
  }).catch(err => console.warn('[app] welcome email request failed:', err?.message))
}

// ── App ───────────────────────────────────────────────────────

export default function App() {
  useEffect(() => {
    // Single, authoritative subscription to Supabase auth events.
    // This is the ONLY place that mutates auth, progress, or subscription
    // state in response to session changes.
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        const { _resolveLoading } = useAuthStore.getState()
        const { loadForUser }                       = useProgressStore.getState()
        const { loadForUser: loadCoach }            = useCoachStore.getState()
        const { loadSubscription, clear: clearSub } = useSubscriptionStore.getState()
        // Med-student question-bank access is loaded alongside, not inside,
        // the resident subscription load — a fully independent store/table,
        // so a resident subscriptionStore change can never affect this.
        const { loadAccess: loadMsqbAccess, clear: clearMsqbAccess } = useMedStudentAccessStore.getState()
        const user = session?.user ?? null

        // Everything a genuine new session loads, once per page load.
        const startSession = () => {
          loadForUser(user.id)
          loadCoach(user.id)
          loadSubscription(user.id)
          loadMsqbAccess(user.id)
          recordVisit(user.id)
        }

        // ── Signed out ──────────────────────────────────────────
        if (event === 'SIGNED_OUT') {
          _resolveLoading(null)
          loadForUser(null)
          loadCoach(null)
          clearSub()
          clearMsqbAccess()
          return
        }

        // ── No session on initial load ──────────────────────────
        if (event === 'INITIAL_SESSION' && !user) {
          _resolveLoading(null)
          clearSub()
          clearMsqbAccess()
          return
        }

        // ── Authenticated session (initial load or fresh sign-in) ─
        if (event === 'INITIAL_SESSION' || event === 'SIGNED_IN') {
          const { isAuthenticated: alreadyAuthenticated } = useAuthStore.getState()

          // Resolve auth state immediately so RequireAuth never blocks
          // on a loading spinner waiting for data. Data loads run in the
          // background and Zustand reactivity updates the UI when ready.
          _resolveLoading(user)

          if (!alreadyAuthenticated) {
            // Genuine new session — kick off data loads in background.
            startSession()
            if (event === 'SIGNED_IN') maybeSendWelcomeEmail(session.access_token)
          } else {
            // Re-fire (tab focus / token edge case) — only sync if stale.
            const { isSynced } = useProgressStore.getState()
            if (!isSynced) loadForUser(user.id)
          }
          return
        }

        // ── Token silently refreshed (~1 h access token TTL) ────
        if (event === 'TOKEN_REFRESHED') {
          const { isAuthenticated: alreadyAuthenticated } = useAuthStore.getState()
          _resolveLoading(user)
          // Opening the app after the 1 h access token has expired (e.g.
          // the first visit of the day): Supabase refreshes the token while
          // starting up and sends TOKEN_REFRESHED *before* INITIAL_SESSION.
          // By the time INITIAL_SESSION arrives we already look signed in
          // and it skips the loads, so start the session here. Without this
          // the coach settings never loaded until a page refresh.
          if (user && !alreadyAuthenticated) {
            startSession()
            return
          }
          const { isSynced } = useProgressStore.getState()
          if (user && !isSynced) {
            loadForUser(user.id)
          }
          // Re-check subscription expiry hourly too, not just at sign-in —
          // otherwise a long-lived open tab never notices a plan lapsing.
          if (user) {
            loadSubscription(user.id)
            loadMsqbAccess(user.id)
          }
          return
        }

        // ── User profile updated ─────────────────────────────────
        if (event === 'USER_UPDATED') {
          _resolveLoading(user)
          return
        }

        // ── Password recovery link clicked ───────────────────────
        if (event === 'PASSWORD_RECOVERY') {
          _resolveLoading(user)
          return
        }
      }
    )

    return () => subscription.unsubscribe()
  }, [])

  return (
    <>
    <Analytics />
    <ScrollToTop />
    <MetaPixelPageView />
    <PromoBannerWithGuard />
    <Routes>
      <Route path="/"          element={<LandingPage />} />
      <Route path="/login"            element={<RedirectIfAuth><LoginPage /></RedirectIfAuth>} />
      <Route path="/register"         element={<RedirectIfAuth><RegisterPage /></RedirectIfAuth>} />
      <Route path="/forgot-password"  element={<ForgotPasswordPage />} />
      <Route path="/reset-password"   element={<ResetPasswordPage />} />
      <Route path="/dashboard" element={<RequireAuth><RedirectIfExpired><DashboardPage /></RedirectIfExpired></RequireAuth>} />
      <Route path="/flashcards" element={<FlashcardsHubPage />} />
      <Route path="/flashcards/:subspecialtyId" element={<RedirectIfExpired><DecksPage /></RedirectIfExpired>} />
      <Route path="/decks"     element={<Navigate to={FLASHCARDS_PATH} replace />} />
      <Route path="/decks/:subspecialtyId" element={<LegacyDeckRedirect />} />
      <Route path="/study"     element={<RedirectIfExpired><StudyPage /></RedirectIfExpired>} />
      {/* Locked-sheet access (only `nucs` is free) is still checked per-sheet
          inside CheatSheetsPage, since one route covers both free and locked
          sheets: a locked sheet shows its first few topics as a preview.
          RedirectIfExpired only fires for a real lapsed subscription (never
          for subscription == null), so an anonymous or never-subscribed
          visitor still gets the free nucs sheet and the previews — an expired
          user gets no free-preview fallback here, same as flashcards/study/
          differentials. */}
      <Route path="/cheat-sheets"           element={<CheatSheetsHubPage />} />
      <Route path="/cheat-sheets/:sheetId"  element={<RedirectIfExpired><CheatSheetsPage /></RedirectIfExpired>} />
      <Route path="/pricing"   element={<PricingPage />} />
      <Route path="/settings"  element={<RequireAuth><SettingsPage /></RequireAuth>} />
      <Route path="/stats"     element={<RequireAuth><RedirectIfExpired><StatsPage /></RedirectIfExpired></RequireAuth>} />
      {/* Anonymous visitors still get a 4-question free preview (RedirectIfExpired
          only fires for a real lapsed subscription, never for subscription == null);
          an expired user gets no free-preview fallback here, same as flashcards/study. */}
      <Route path={DIFFERENTIALS_PATH} element={<RedirectIfExpired><DifferentialSprintPage /></RedirectIfExpired>} />
      <Route path="/differential-sprint" element={<Navigate to={DIFFERENTIALS_PATH} replace />} />
      <Route path="/procedures" element={<RedirectIfExpired><ProceduresPage /></RedirectIfExpired>} />
      <Route path="/checkout/success" element={<RequireAuth><CheckoutSuccessPage /></RequireAuth>} />
      <Route path="/checkout/cancel"  element={<CheckoutCancelPage />} />
      <Route path="/terms"     element={<TermsPage />} />
      <Route path="/privacy"   element={<PrivacyPage />} />
      <Route path="/admin"     element={<AdminPage />} />
      <Route path="/redeem"        element={<RedeemPage />} />

      {/* Med-student track — a parallel section, no resident routes touched.
          Library, Cheat Sheets, and How to Read stay fully free/ungated.
          The Question Bank is the only paid feature — it gates at the
          component level (free preview, then an inline paywall) rather
          than a route guard here, and its progress dashboard lives inside
          it as an internal tab (see MedStudentQuestionBankPage.jsx) rather
          than a separate top-level route, since the dashboard only makes
          sense in the context of that one paid feature. This route stays
          open to anonymous visitors, same as every other med-student route. */}
      <Route path="/medstudents"                    element={<MedStudentsLandingPage />} />
      <Route path="/medstudents/library"            element={<LibraryIndexPage />} />
      <Route path="/medstudents/library/:slug"      element={<LibraryArticlePage />} />
      <Route path="/medstudents/questions" element={<MedStudentQuestionBankPage />} />
      <Route path="/medstudents/cheat-sheets" element={<MedStudentCheatSheetsPage />} />
      <Route path="/medstudents/how-to-read" element={<MedStudentHowToReadPage />} />
      <Route path="/medstudents/pricing" element={<MedStudentPricingPage />} />

      <Route path="*"          element={<Navigate to="/" replace />} />
    </Routes>
      <FooterWithGuard />
    </>
  )
}
