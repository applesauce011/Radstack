import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSubscriptionStore } from '../store/subscriptionStore'
import { Navbar } from '../components/layout/Navbar'
import { clearPendingPlan } from '../utils/checkout'
import { getPlanById } from '../data/plans'
import { fireGoogleAdsPurchaseConversion } from '../utils/googleAds'
import { trackPurchaseForCheckoutSession } from '../utils/metaPixel'
import { usePageMeta } from '../hooks/usePageMeta'
import { Icon } from '../components/ui/Icon'

export function CheckoutSuccessPage() {
  usePageMeta({ title: 'Payment Successful — RadiologyStack', noindex: true })
  const navigate = useNavigate()
  const { refresh, hasAccess } = useSubscriptionStore()
  const [status, setStatus] = useState('loading') // 'loading' | 'success' | 'pending'

  useEffect(() => {
    clearPendingPlan()

    // Meta Pixel Purchase: confirmed with Stripe and sent once per order
    // (see src/utils/metaPixel.js). Independent of the access poll below,
    // so it still fires if the webhook is slow and the page ends 'pending'.
    trackPurchaseForCheckoutSession(new URLSearchParams(window.location.search).get('session_id'))

    let attempts = 0

    const poll = async () => {
      await refresh()
      const { hasAccess: active } = useSubscriptionStore.getState()

      if (active) {
        setStatus('success')

        // Report the purchase to Google Ads. Uses the Stripe Checkout
        // session_id as the dedupe key, so this never double-fires even
        // though this poll can re-run or the page can be refreshed.
        const sessionId = new URLSearchParams(window.location.search).get('session_id')
        const plan = getPlanById(useSubscriptionStore.getState().subscription?.plan_type)
        const value = plan ? parseFloat(plan.price.replace(/[^0-9.]/g, '')) : undefined
        fireGoogleAdsPurchaseConversion({ transactionId: sessionId, value, currency: 'USD' })

        setTimeout(() => navigate('/dashboard'), 2500)
        return
      }

      // Webhook may take a few seconds — retry up to 5 times
      if (++attempts < 5) {
        setTimeout(poll, 2000)
      } else {
        // Access not yet confirmed — show pending message, user can refresh manually
        setStatus('pending')
      }
    }

    poll()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
      <Navbar />
      <div style={{
        maxWidth: '480px', margin: '0 auto', padding: '80px 24px',
        textAlign: 'center',
      }}>
        {status === 'loading' && (
          <>
            <img
              src="/logo-mark.jpg"
              alt="RadiologyStack"
              style={{ width: '56px', height: '56px', borderRadius: '16px', objectFit: 'cover', margin: '0 auto 24px', display: 'block', animation: 'pulse 1.5s ease-in-out infinite' }}
            />
            <h1 style={{
              fontFamily: 'var(--font-display)', fontSize: '26px',
              fontWeight: '800', color: 'var(--text-primary)', marginBottom: '12px',
            }}>
              Confirming your access…
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '15px' }}>
              Activating your subscription. This takes just a moment.
            </p>
          </>
        )}

        {status === 'success' && (
          <>
            <div style={{ marginBottom: '24px', color: 'var(--accent-amber)' }}><Icon name="party" size={56} strokeWidth={1.25} /></div>
            <h1 style={{
              fontFamily: 'var(--font-display)', fontSize: '26px',
              fontWeight: '800', color: 'var(--text-primary)', marginBottom: '12px',
            }}>
              You're in!
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '15px', marginBottom: '8px' }}>
              Full access to all RadiologyStack flashcards is now unlocked.
            </p>
            <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>
              Redirecting to your dashboard…
            </p>
          </>
        )}

        {status === 'pending' && (
          <>
            <div style={{ marginBottom: '24px', color: 'var(--accent-emerald)' }}><Icon name="check-circle" size={48} strokeWidth={1.25} /></div>
            <h1 style={{
              fontFamily: 'var(--font-display)', fontSize: '26px',
              fontWeight: '800', color: 'var(--text-primary)', marginBottom: '12px',
            }}>
              Payment received!
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '15px', marginBottom: '24px', lineHeight: '1.6' }}>
              Your access is being activated. If it doesn't appear immediately, please refresh the page or check your dashboard in a minute.
            </p>
            <button
              onClick={() => navigate('/dashboard')}
              style={{
                padding: '12px 28px', borderRadius: 'var(--radius-md)',
                background: 'var(--accent-cyan)', border: 'none',
                color: 'var(--bg-primary)', fontSize: '15px', fontWeight: '700',
                cursor: 'pointer', fontFamily: 'var(--font-display)',
              }}
            >
              Go to Dashboard →
            </button>
          </>
        )}
      </div>
    </div>
  )
}
