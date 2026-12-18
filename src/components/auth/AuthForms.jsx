import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../../store/authStore'
import { useSubscriptionStore } from '../../store/subscriptionStore'
import { useMedStudentAccessStore } from '../../store/medStudentAccessStore'
import { supabase } from '../../lib/supabase'
import { Button } from '../ui/Button'
import { getPlanById } from '../../data/plans'
import { peekPendingPlanId, clearPendingPlan, startCheckout } from '../../utils/checkout'
import {
  peekPendingMedStudentPurchase, clearPendingMedStudentPurchase,
  peekAuthTrack, storeAuthTrack, clearAuthTrack, startMedStudentCheckout,
} from '../../utils/medStudentCheckout'
import { usePageMeta } from '../../hooks/usePageMeta'
import { Icon } from '../ui/Icon'
import { FLASHCARDS_PATH } from '../../data/routes'

// Shared by both LoginPage and RegisterPage, right after a resident
// pendingPlan is ruled out — handles the explicit "clicked Unlock" case
// (mirrors the resident pendingPlan→startCheckout flow exactly) without
// touching the resident pendingPlan branch at all. Returns true if it fully
// handled navigation (including starting the Stripe redirect).
async function attemptMedStudentPurchase(navigate) {
  if (!peekPendingMedStudentPurchase()) return false
  clearPendingMedStudentPurchase()
  clearAuthTrack()
  await useMedStudentAccessStore.getState().refresh()
  if (useMedStudentAccessStore.getState().hasQbAccess) {
    navigate('/medstudents/questions', { replace: true })
    return true
  }
  try {
    await startMedStudentCheckout()
    return true // browser is navigating to Stripe Checkout
  } catch (err) {
    console.error('[auth] medstudent checkout error:', err)
    navigate('/medstudents/questions', { replace: true })
    return true
  }
}

// Register-only fallback (no purchase intent, no pendingPlan): a brand-new
// account owns nothing yet — Supabase signUp fails for an already-registered
// confirmed email, so reaching here always means a genuinely new user.
// There's no ownership to check, so just honor which track they signed up
// from, same as before.
function registerFallbackDestination() {
  const track = peekAuthTrack()
  clearAuthTrack()
  return track === 'medstudent' ? '/medstudents/questions' : '/dashboard'
}

// Login-only fallback (no purchase intent, no pendingPlan): this is an
// EXISTING account, which may already own resident access, med-student
// access, both, or neither — regardless of which page's Sign In button they
// happened to click, since both tracks share this same login page on the
// same domain. Ownership always wins over the track hint, so a returning
// med-student customer who signs in from the resident page (or a bookmark,
// or any other generic entry point) still lands on their unlocked content
// instead of bouncing through the resident dashboard's own redirect to
// resident /pricing. The track hint only breaks a tie when they own both,
// or picks the default landing page when they own neither.
async function loginFallbackDestination() {
  await Promise.all([
    useSubscriptionStore.getState().refresh(),
    useMedStudentAccessStore.getState().refresh(),
  ])
  const hasResident = useSubscriptionStore.getState().hasAccess
  const hasMedStudent = useMedStudentAccessStore.getState().hasQbAccess
  const track = peekAuthTrack()
  clearAuthTrack()
  if (hasResident && !hasMedStudent) return '/dashboard'
  if (hasMedStudent && !hasResident) return '/medstudents/questions'
  if (hasResident && hasMedStudent) return track === 'medstudent' ? '/medstudents/questions' : '/dashboard'
  return track === 'medstudent' ? '/medstudents/questions' : '/dashboard'
}

// ── Shared sub-components ─────────────────────────────────────

function FormInput({ label, type, value, onChange, placeholder, error }) {
  const id = `field-${label.toLowerCase().replace(/\s+/g, '-')}`
  return (
    <div style={{ marginBottom: '16px' }}>
      <label htmlFor={id} style={{
        display: 'block', fontSize: '13px', fontWeight: '500',
        color: 'var(--text-secondary)', marginBottom: '6px',
      }}>
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={type === 'password' ? 'current-password' : type === 'email' ? 'email' : 'name'}
        style={{
          width: '100%', background: 'var(--bg-elevated)',
          border: `1px solid ${error ? 'var(--accent-rose)' : 'var(--border-default)'}`,
          borderRadius: 'var(--radius-md)', padding: '11px 14px',
          color: 'var(--text-primary)', fontSize: '15px',
          fontFamily: 'var(--font-body)', outline: 'none',
          transition: 'border-color var(--transition)',
          boxSizing: 'border-box',
        }}
        onFocus={e => { e.target.style.borderColor = 'var(--accent-cyan)' }}
        onBlur={e => { e.target.style.borderColor = error ? 'var(--accent-rose)' : 'var(--border-default)' }}
      />
      {error && (
        <div style={{ fontSize: '12px', color: 'var(--accent-rose)', marginTop: '4px' }}>
          {error}
        </div>
      )}
    </div>
  )
}

function ErrorBanner({ message }) {
  if (!message) return null
  return (
    <div style={{
      padding: '10px 14px', background: 'var(--accent-rose-dim)',
      border: '1px solid rgba(244,63,94,0.3)', borderRadius: 'var(--radius-md)',
      color: 'var(--accent-rose)', fontSize: '14px', marginBottom: '16px',
    }}>
      {message}
    </div>
  )
}

function AuthShell({ children, title, subtitle }) {
  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'var(--bg-primary)', padding: '24px',
    }}>
      <div style={{
        width: '100%', maxWidth: '420px',
        background: 'var(--bg-card)',
        border: '1px solid var(--border-default)',
        borderRadius: 'var(--radius-xl)', padding: '40px',
        boxShadow: 'var(--shadow-lg)',
        animation: 'fadeIn 0.3s ease',
      }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <img
            src="/logo-mark.jpg"
            alt="RadiologyStack"
            style={{ width: '48px', height: '48px', borderRadius: '12px', objectFit: 'cover', margin: '0 auto 16px', display: 'block' }}
          />
          <h1 style={{
            fontFamily: 'var(--font-display)', fontSize: '24px',
            fontWeight: '700', color: 'var(--text-primary)', marginBottom: '6px',
          }}>{title}</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>{subtitle}</p>
        </div>
        {children}
      </div>
    </div>
  )
}

// A med student and a resident share this exact login/register form — the
// only difference is which default landing page an ambiguous (no-ownership,
// no-track-hint) login/signup gets routed to afterward. Every normal entry
// point already sets that hint via storeAuthTrack() (the med-student nav,
// the resident nav, the Unlock button, a pricing card), so this picker only
// ever renders for the rare visitor who reached /login or /register with no
// signal at all (e.g. a bookmark or a shared link straight to this page).
// Resident is preselected since residents are the larger, default audience —
// a resident in that situation clicks nothing extra; only a med student
// needs the one click to correct it.
function TrackPicker({ track, onSetTrack }) {
  return (
    <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
      {[
        { id: 'resident', label: "I'm a Resident", color: 'var(--accent-cyan)', dim: 'var(--accent-cyan-dim)' },
        { id: 'medstudent', label: "I'm a Med Student", color: 'var(--accent-amber)', dim: 'var(--accent-amber-dim)' },
      ].map(opt => {
        const active = track === opt.id
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => onSetTrack(opt.id)}
            style={{
              flex: 1, padding: '10px 12px', borderRadius: 'var(--radius-md)',
              border: `2px solid ${active ? opt.color : 'var(--border-default)'}`,
              background: active ? opt.dim : 'var(--bg-elevated)',
              color: active ? opt.color : 'var(--text-secondary)',
              fontSize: '13px', fontWeight: '600', cursor: 'pointer', fontFamily: 'var(--font-body)',
            }}
          >
            {opt.label}
          </button>
        )
      })}
    </div>
  )
}

// ── Login ─────────────────────────────────────────────────────

const REMEMBER_EMAIL_KEY = 'radstack-remember-email'
const supportsCredentials = () =>
  typeof window !== 'undefined' && 'PasswordCredential' in window && navigator.credentials

export function LoginPage() {
  usePageMeta({ title: 'Log In — RadiologyStack', noindex: true })
  const navigate   = useNavigate()
  const { login }  = useAuthStore()
  const [email,      setEmail]      = useState('')
  const [password,   setPassword]   = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [error,      setError]      = useState('')
  const [loading,    setLoading]    = useState(false)
  // No track picker here — loginFallbackDestination() already routes a
  // returning user by real ownership (subscriptions / medstudent_qb_access),
  // not by a self-reported hint. The hint from which Sign In button the user
  // clicked (set in Navbar) is still used as the tie-break/fallback.

  useEffect(() => {
    if (supportsCredentials()) {
      navigator.credentials
        .get({ password: true, mediation: 'silent' })
        .then(cred => {
          if (cred) {
            setEmail(cred.id)
            setPassword(cred.password)
            setRememberMe(true)
          }
        })
        .catch(() => {})
    } else {
      const saved = localStorage.getItem(REMEMBER_EMAIL_KEY)
      if (saved) {
        setEmail(saved)
        setRememberMe(true)
      }
    }
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email || !password) return
    setError('')
    setLoading(true)
    const result = await login(email.trim(), password)
    if (result.success) {
      if (rememberMe) {
        if (supportsCredentials()) {
          const cred = new window.PasswordCredential({ id: email.trim(), password })
          navigator.credentials.store(cred).catch(() => {})
        } else {
          localStorage.setItem(REMEMBER_EMAIL_KEY, email.trim())
        }
      } else {
        localStorage.removeItem(REMEMBER_EMAIL_KEY)
        if (supportsCredentials()) {
          navigator.credentials.preventSilentAccess().catch(() => {})
        }
      }

      const pendingPlan = getPlanById(peekPendingPlanId())
      if (pendingPlan) {
        // A pending-plan flag can linger from an earlier, interrupted checkout
        // attempt. Check for existing access before sending an already-paid
        // user back to Stripe for a second charge.
        await useSubscriptionStore.getState().refresh()
        if (useSubscriptionStore.getState().hasAccess) {
          clearPendingPlan()
          navigate('/dashboard', { replace: true })
          return
        }
        try {
          await startCheckout(pendingPlan)
          return // browser is navigating to Stripe Checkout
        } catch (err) {
          console.error('[login] checkout error:', err)
          clearPendingPlan()
          navigate('/pricing', { replace: true })
          return
        }
      }
      if (await attemptMedStudentPurchase(navigate)) return
      navigate(await loginFallbackDestination(), { replace: true })
    } else {
      setError(result.error)
      setLoading(false)
    }
  }

  return (
    <AuthShell title="Welcome back" subtitle="Sign in to track your study progress">
      <form onSubmit={handleSubmit} noValidate>
        <FormInput
          label="Email" type="email"
          value={email} onChange={e => setEmail(e.target.value)}
          placeholder="you@example.com"
        />
        <FormInput
          label="Password" type="password"
          value={password} onChange={e => setPassword(e.target.value)}
          placeholder="••••••••"
        />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', marginTop: '-4px' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', userSelect: 'none' }}>
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={e => setRememberMe(e.target.checked)}
              style={{ accentColor: 'var(--accent-cyan)', width: '15px', height: '15px', cursor: 'pointer' }}
            />
            <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Remember me</span>
          </label>
          <button
            type="button"
            onClick={() => navigate('/forgot-password')}
            style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '13px', fontFamily: 'inherit' }}
          >
            Forgot password?
          </button>
        </div>
        <ErrorBanner message={error} />
        <Button type="submit" fullWidth disabled={loading} size="lg">
          {loading ? 'Signing in…' : 'Sign In'}
        </Button>
      </form>
      <p style={{ textAlign: 'center', marginTop: '24px', fontSize: '14px', color: 'var(--text-muted)' }}>
        No account?{' '}
        <button
          type="button"
          onClick={() => navigate('/register')}
          style={{ background: 'none', border: 'none', color: 'var(--accent-cyan)', cursor: 'pointer', fontSize: '14px', fontFamily: 'inherit' }}
        >
          Create one
        </button>
      </p>
      <p style={{ textAlign: 'center', marginTop: '8px', fontSize: '14px', color: 'var(--text-muted)' }}>
        Or{' '}
        <button
          type="button"
          onClick={() => navigate(FLASHCARDS_PATH)}
          style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '14px', fontFamily: 'inherit' }}
        >
          browse flashcards without signing in
        </button>
      </p>
    </AuthShell>
  )
}

// ── Forgot Password ───────────────────────────────────────────

export function ForgotPasswordPage() {
  usePageMeta({ title: 'Forgot Password — RadiologyStack', noindex: true })
  const navigate = useNavigate()
  const [email,   setEmail]   = useState('')
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState('')
  const [sent,    setSent]    = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email.includes('@')) { setError('Valid email required'); return }
    setError('')
    setLoading(true)
    const redirectTo = `${window.location.origin}/reset-password`
    const { error: err } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo })
    setLoading(false)
    if (err) { setError(err.message); return }
    setSent(true)
  }

  if (sent) {
    return (
      <AuthShell title="Check your email" subtitle="Password reset link sent">
        <div style={{ textAlign: 'center' }}>
          <div style={{ marginBottom: '16px', color: 'var(--accent-cyan)' }}><Icon name="mail" size={48} /></div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: '1.6', marginBottom: '24px' }}>
            We sent a reset link to{' '}
            <strong style={{ color: 'var(--text-primary)' }}>{email}</strong>.
            Click the link in the email to set a new password.
          </p>
          <Button variant="primary" fullWidth onClick={() => navigate('/login')}>
            Back to Sign In
          </Button>
        </div>
      </AuthShell>
    )
  }

  return (
    <AuthShell title="Reset your password" subtitle="We'll send you a link to reset it">
      <form onSubmit={handleSubmit} noValidate>
        <FormInput
          label="Email" type="email"
          value={email} onChange={e => setEmail(e.target.value)}
          placeholder="you@example.com"
        />
        <ErrorBanner message={error} />
        <Button type="submit" fullWidth disabled={loading} size="lg">
          {loading ? 'Sending…' : 'Send Reset Link'}
        </Button>
      </form>
      <p style={{ textAlign: 'center', marginTop: '24px', fontSize: '14px', color: 'var(--text-muted)' }}>
        <button
          type="button"
          onClick={() => navigate('/login')}
          style={{ background: 'none', border: 'none', color: 'var(--accent-cyan)', cursor: 'pointer', fontSize: '14px', fontFamily: 'inherit' }}
        >
          Back to Sign In
        </button>
      </p>
    </AuthShell>
  )
}

// ── Reset Password ────────────────────────────────────────────

export function ResetPasswordPage() {
  usePageMeta({ title: 'Reset Password — RadiologyStack', noindex: true })
  const navigate = useNavigate()
  const [password,  setPassword]  = useState('')
  const [confirm,   setConfirm]   = useState('')
  const [loading,   setLoading]   = useState(false)
  const [error,     setError]     = useState('')
  const [done,      setDone]      = useState(false)
  const [ready,     setReady]     = useState(false)

  // Supabase fires PASSWORD_RECOVERY and establishes a session from the URL token.
  // Wait for that before allowing form interaction.
  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'PASSWORD_RECOVERY') setReady(true)
    })
    // Also handle the case where the session is already established on mount
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) setReady(true)
    })
    return () => subscription.unsubscribe()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (password.length < 6) { setError('Password must be at least 6 characters'); return }
    if (password !== confirm) { setError('Passwords do not match'); return }
    setError('')
    setLoading(true)
    const { error: err } = await supabase.auth.updateUser({ password })
    setLoading(false)
    if (err) { setError(err.message); return }
    setDone(true)
  }

  if (done) {
    return (
      <AuthShell title="Password updated" subtitle="You're all set">
        <div style={{ textAlign: 'center' }}>
          <div style={{ marginBottom: '16px', color: 'var(--accent-emerald)' }}><Icon name="check-circle" size={48} /></div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: '1.6', marginBottom: '24px' }}>
            Your password has been changed. You can now sign in with your new password.
          </p>
          <Button variant="primary" fullWidth onClick={() => navigate('/login')}>
            Go to Sign In
          </Button>
        </div>
      </AuthShell>
    )
  }

  if (!ready) {
    return (
      <AuthShell title="Verifying link…" subtitle="Just a moment">
        <div style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '14px', padding: '16px 0' }}>
          Validating your reset link…
        </div>
      </AuthShell>
    )
  }

  return (
    <AuthShell title="Set new password" subtitle="Choose a strong password">
      <form onSubmit={handleSubmit} noValidate>
        <FormInput
          label="New Password" type="password"
          value={password} onChange={e => setPassword(e.target.value)}
          placeholder="Min. 6 characters"
        />
        <FormInput
          label="Confirm Password" type="password"
          value={confirm} onChange={e => setConfirm(e.target.value)}
          placeholder="Repeat new password"
        />
        <ErrorBanner message={error} />
        <Button type="submit" fullWidth disabled={loading} size="lg">
          {loading ? 'Updating…' : 'Update Password'}
        </Button>
      </form>
    </AuthShell>
  )
}

// ── Register ──────────────────────────────────────────────────

export function RegisterPage() {
  usePageMeta({ title: 'Create Account — RadiologyStack', noindex: true })
  const navigate      = useNavigate()
  const { register }  = useAuthStore()
  const [name,     setName]     = useState('')
  const [email,    setEmail]    = useState('')
  const [password, setPassword] = useState('')
  const [agreedToTerms, setAgreedToTerms] = useState(false)
  const [errors,   setErrors]   = useState({})
  const [formError, setFormError] = useState('')
  const [loading,  setLoading]  = useState(false)
  const [needsConfirmation, setNeedsConfirmation] = useState(false)
  const [track,    setTrack]    = useState(() => (peekAuthTrack() === 'medstudent' ? 'medstudent' : 'resident'))
  // Shown on every plain sign-up, regardless of how they arrived — only
  // suppressed for the resident-pricing-card flow (pendingPlan), where a
  // "which are you" toggle would contradict the "you'll go straight to
  // payment for the 12 Month plan" banner already shown below.
  const showTrackPicker = !peekPendingPlanId()
  const handleSetTrack = (t) => { setTrack(t); storeAuthTrack(t) }

  // Set when the user arrived here from a pricing card ("Get Access")
  // rather than a plain sign-up — lets us send them straight to
  // checkout once their account exists instead of the dashboard.
  const pendingPlan = getPlanById(peekPendingPlanId())

  const validate = () => {
    const e = {}
    if (!name.trim())          e.name     = 'Name is required'
    if (!email.includes('@'))  e.email    = 'Valid email required'
    if (password.length < 6)   e.password = 'Password must be at least 6 characters'
    if (!agreedToTerms)        e.terms    = 'You must agree to the Terms of Service to continue'
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setErrors({})
    setFormError('')
    setLoading(true)
    const result = await register(name.trim(), email.trim(), password, track)
    if (result.success) {
      if (result.needsConfirmation) {
        setNeedsConfirmation(true)
        setLoading(false)
      } else if (pendingPlan) {
        try {
          await startCheckout(pendingPlan)
          return // browser is navigating to Stripe Checkout
        } catch (err) {
          console.error('[register] checkout error:', err)
          clearPendingPlan()
          navigate('/pricing', { replace: true })
        }
      } else if (await attemptMedStudentPurchase(navigate)) {
        // handled
      } else {
        navigate(registerFallbackDestination(), { replace: true })
      }
    } else {
      setFormError(result.error)
      setLoading(false)
    }
  }

  if (needsConfirmation) {
    return (
      <AuthShell title="Check your email" subtitle="One more step">
        <div style={{ textAlign: 'center' }}>
          <div style={{ marginBottom: '16px', color: 'var(--accent-cyan)' }}><Icon name="mail" size={48} /></div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: '1.6', marginBottom: '24px' }}>
            We sent a confirmation link to{' '}
            <strong style={{ color: 'var(--text-primary)' }}>{email}</strong>.
            Click it to activate your account, then sign in
            {pendingPlan
              ? <> — we'll take you straight to payment for the <strong style={{ color: 'var(--text-primary)' }}>{pendingPlan.label}</strong> plan.</>
              : peekPendingMedStudentPurchase()
              ? <> — we'll take you straight to payment for the <strong style={{ color: 'var(--text-primary)' }}>Question Bank</strong>.</>
              : '.'}
          </p>
          <Button variant="primary" fullWidth onClick={() => navigate('/login')}>
            Go to Sign In
          </Button>
        </div>
      </AuthShell>
    )
  }

  return (
    <AuthShell title="Create your account" subtitle="Start tracking your radiology study progress">
      {showTrackPicker && <TrackPicker track={track} onSetTrack={handleSetTrack} />}
      {pendingPlan && (
        <div style={{
          padding: '10px 14px', marginBottom: '20px', marginTop: '-8px',
          background: 'var(--accent-cyan-dim)', border: '1px solid rgba(34,211,238,0.25)',
          borderRadius: 'var(--radius-md)', fontSize: '13px', color: 'var(--text-secondary)',
          lineHeight: '1.5', textAlign: 'center',
        }}>
          Create your free account, then you'll go straight to secure payment for the{' '}
          <strong style={{ color: 'var(--text-primary)' }}>{pendingPlan.label}</strong> plan ({pendingPlan.price}).
        </div>
      )}
      <form onSubmit={handleSubmit} noValidate>
        <FormInput
          label="Full Name" type="text"
          value={name} onChange={e => setName(e.target.value)}
          placeholder="Dr. Jane Smith" error={errors.name}
        />
        <FormInput
          label="Email" type="email"
          value={email} onChange={e => setEmail(e.target.value)}
          placeholder="you@example.com" error={errors.email}
        />
        <FormInput
          label="Password" type="password"
          value={password} onChange={e => setPassword(e.target.value)}
          placeholder="Min. 6 characters" error={errors.password}
        />
        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', cursor: 'pointer', userSelect: 'none' }}>
            <input
              type="checkbox"
              checked={agreedToTerms}
              onChange={e => setAgreedToTerms(e.target.checked)}
              style={{ accentColor: 'var(--accent-cyan)', width: '15px', height: '15px', cursor: 'pointer', marginTop: '2px', flexShrink: 0 }}
            />
            <span style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: '1.5' }}>
              I agree to the{' '}
              <a href="/terms" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent-cyan)' }}>Terms of Service</a>
              {' '}and{' '}
              <a href="/privacy" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent-cyan)' }}>Privacy Policy</a>
            </span>
          </label>
          {errors.terms && (
            <div style={{ fontSize: '12px', color: 'var(--accent-rose)', marginTop: '4px' }}>
              {errors.terms}
            </div>
          )}
        </div>
        <ErrorBanner message={formError} />
        <Button type="submit" fullWidth disabled={loading} size="lg">
          {loading ? 'Creating account…' : 'Create Account'}
        </Button>
      </form>
      <p style={{ textAlign: 'center', marginTop: '24px', fontSize: '14px', color: 'var(--text-muted)' }}>
        Already have an account?{' '}
        <button
          type="button"
          onClick={() => navigate('/login')}
          style={{ background: 'none', border: 'none', color: 'var(--accent-cyan)', cursor: 'pointer', fontSize: '14px', fontFamily: 'inherit' }}
        >
          Sign in
        </button>
      </p>
    </AuthShell>
  )
}
