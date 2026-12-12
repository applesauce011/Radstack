import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Navbar } from '../../components/layout/Navbar'
import { usePageMeta } from '../../hooks/usePageMeta'
import { Button } from '../../components/ui/Button'
import { Modal } from '../../components/ui/Modal'
import { useAuthStore } from '../../store/authStore'
import { useMedStudentAccessStore } from '../../store/medStudentAccessStore'
import { getMsqbQuestionCount } from '../../data/medstudents/questionBank'
import { startMedStudentCheckout, storePendingMedStudentPurchase } from '../../utils/medStudentCheckout'
import { previewQbRenewalExpiry } from '../../utils/medStudentDates'

function FaqItem({ q, a }) {
  return (
    <div style={{ marginBottom: '18px' }}>
      <div style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '4px' }}>{q}</div>
      <div style={{ fontSize: '13px', lineHeight: '1.6', color: 'var(--text-secondary)' }}>{a}</div>
    </div>
  )
}

export function MedStudentPricingPage() {
  usePageMeta({
    title: 'Pricing for Med Students | RadiologyStack',
    description: 'The Library and Cheat Sheets are free, always. Unlock the full radiology question bank for $12: 4 months of access, no subscription.',
    canonical: 'https://radiologystack.com/medstudents/pricing',
    keywords: 'radiology question bank price, medical student radiology study cost',
  })

  const navigate = useNavigate()
  const { isAuthenticated } = useAuthStore()
  const { hasQbAccess, access } = useMedStudentAccessStore()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [confirmOpen, setConfirmOpen] = useState(false)

  const formatDate = (iso) =>
    iso ? new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : null

  const proceedToCheckout = async () => {
    setError('')
    setLoading(true)
    try {
      await startMedStudentCheckout()
    } catch (err) {
      setError(err.message)
      setLoading(false)
    }
  }

  const handleUnlock = () => {
    setError('')
    if (!isAuthenticated) { storePendingMedStudentPurchase(); navigate('/register'); return }

    // Already have access — confirm before starting a second payment, since
    // this stacks another 4 months on top rather than just repeating the
    // same purchase (mirrors PricingPage.jsx's resident-side confirm step).
    if (hasQbAccess) {
      setConfirmOpen(true)
      return
    }

    proceedToCheckout()
  }

  const handleConfirmPurchase = () => {
    setConfirmOpen(false)
    proceedToCheckout()
  }

  const expiresLabel = formatDate(access?.expires_at)

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
      <Navbar />

      <section style={{ maxWidth: '720px', margin: '0 auto', padding: '56px 24px 24px', textAlign: 'center' }}>
        <h1 style={{
          fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 4vw, 40px)',
          fontWeight: '800', color: 'var(--text-primary)', letterSpacing: '-0.02em',
          marginBottom: '12px',
        }}>
          Simple, honest pricing
        </h1>
        <p style={{ fontSize: '15px', color: 'var(--text-secondary)', lineHeight: '1.65' }}>
          The Library and Cheat Sheets are free, no account needed, forever. The only thing we sell is the full Question Bank.
        </p>
      </section>

      <section style={{ maxWidth: '420px', margin: '0 auto', padding: '16px 24px 40px' }}>
        <div style={{
          background: 'var(--bg-card)', border: '2px solid rgba(245,158,11,0.4)',
          borderRadius: 'var(--radius-xl)', padding: '32px', textAlign: 'center',
          boxShadow: '0 0 40px rgba(245,158,11,0.12)',
        }}>
          <div style={{
            display: 'inline-block', fontSize: '11px', fontWeight: '700', letterSpacing: '0.06em',
            textTransform: 'uppercase', color: 'var(--accent-amber)', background: 'var(--accent-amber-dim)',
            padding: '4px 12px', borderRadius: '999px', marginBottom: '16px',
          }}>
            Question Bank
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '48px', fontWeight: '800', color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
            $12
          </div>
          <div style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '20px' }}>
            for 4 months of full access
          </div>
          <ul style={{ textAlign: 'left', margin: '0 0 24px', padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {[
              `All ${getMsqbQuestionCount()}+ questions, every clerkship`,
              'Shelf exam and USMLE Step 2 level',
              'Full explanations and per-distractor rationale',
              'Progress tracking, streaks, and flagging',
              'One payment, no subscription, no auto-renewal',
            ].map(line => (
              <li key={line} style={{ fontSize: '13px', color: 'var(--text-secondary)', display: 'flex', gap: '8px' }}>
                <span style={{ color: 'var(--accent-emerald)', flexShrink: 0 }}>✓</span>{line}
              </li>
            ))}
          </ul>

          {hasQbAccess ? (
            <div>
              <div style={{ fontSize: '14px', fontWeight: '700', color: 'var(--accent-emerald)', marginBottom: '6px' }}>
                ✓ You have full access
              </div>
              {expiresLabel && (
                <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '16px' }}>
                  Active until {expiresLabel}
                </div>
              )}
              <Button variant="secondary" fullWidth onClick={() => navigate('/medstudents/questions')} style={{ marginBottom: '10px' }}>
                Go to Question Bank →
              </Button>
              <Button variant="amber" fullWidth onClick={handleUnlock} disabled={loading}>
                {loading ? 'Loading…' : 'Add 4 More Months →'}
              </Button>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '8px' }}>
                Stacks onto your current access — it won't waste any time you have left.
              </div>
              {error && <div style={{ fontSize: '13px', color: 'var(--accent-rose)', marginTop: '12px' }}>{error}</div>}
            </div>
          ) : (
            <>
              <Button variant="amber" fullWidth onClick={handleUnlock} disabled={loading}>
                {loading ? 'Loading…' : isAuthenticated ? 'Unlock Full Access →' : 'Create Account to Unlock →'}
              </Button>
              {error && <div style={{ fontSize: '13px', color: 'var(--accent-rose)', marginTop: '12px' }}>{error}</div>}
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => navigate('/medstudents/questions')}
          style={{
            display: 'block', width: '100%', textAlign: 'center', marginTop: '16px',
            background: 'none', border: 'none', color: 'var(--text-muted)',
            fontSize: '13px', cursor: 'pointer', fontFamily: 'var(--font-body)',
          }}
        >
          Try a free preview first →
        </button>
      </section>

      <section style={{ maxWidth: '560px', margin: '0 auto', padding: '16px 24px 80px' }}>
        <FaqItem
          q="Is the Library really free?"
          a="Yes, always, no account required. The Question Bank is the only paid part of the med-student section."
        />
        <FaqItem
          q="What happens after 4 months?"
          a="Access simply ends. There's no subscription and nothing auto-renews. You can repurchase any time at the same price."
        />
        <FaqItem
          q="Is this the same as the resident platform?"
          a="No. This is a separate, med-student-specific question bank at shelf exam / USMLE Step 2 level. Residents studying for the Core Exam or FRCPC boards should use the full RadiologyStack platform instead."
        />
      </section>

      <Modal isOpen={confirmOpen} onClose={() => setConfirmOpen(false)} title="You already have question bank access">
        <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: '1.6', marginBottom: '16px' }}>
          Your access is active{expiresLabel ? ` until ${expiresLabel}` : ''}. Buying again now won't waste any time —
          it stacks another 4 months on top of what you already have left.
        </p>
        <div style={{
          padding: '10px 14px', marginBottom: '16px',
          background: 'var(--accent-amber-dim)', border: '1px solid rgba(245,158,11,0.3)',
          borderRadius: 'var(--radius-md)', fontSize: '13px', color: 'var(--text-secondary)',
        }}>
          New access until{' '}
          <strong style={{ color: 'var(--accent-amber)' }}>
            {formatDate(previewQbRenewalExpiry(access))}
          </strong>
        </div>
        <p style={{ color: 'var(--text-muted)', fontSize: '13px', marginBottom: '24px' }}>
          Only continue if you mean to extend your access.
        </p>
        <div style={{ display: 'flex', gap: '10px' }}>
          <Button variant="secondary" onClick={() => setConfirmOpen(false)} fullWidth>Cancel</Button>
          <Button variant="primary" onClick={handleConfirmPurchase} fullWidth>Continue to Payment</Button>
        </div>
      </Modal>
    </div>
  )
}
