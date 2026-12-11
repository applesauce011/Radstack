// Meta Pixel conversion events (pixel 1199332749632359; base code and
// PageView live in index.html, route-change PageViews in App.jsx).
//
// Privacy: these events carry no email, name, user ID or other personal
// info, only the event name and, for Purchase, the amount and currency.
// Don't add customer fields here or turn on Advanced Matching for them.
import { supabase } from '../lib/supabase'

function fbqReady() {
  return typeof window !== 'undefined' && typeof window.fbq === 'function'
}

// Every fbq call goes through here so tracking can never throw into the
// sign-up, checkout or routing code that calls it (an ad-blocker shim or a
// broken pixel load must not be able to break those flows).
export function safeFbq(...args) {
  if (!fbqReady()) return false // blocked by an ad blocker, or script failed to load
  try {
    window.fbq(...args)
    return true
  } catch (err) {
    console.warn('[meta-pixel] fbq call failed:', err?.message)
    return false
  }
}

// Call only after Supabase has confirmed a new account was created
// (see authStore.register), never on the button click.
export function trackCompleteRegistration() {
  safeFbq('track', 'CompleteRegistration')
}

// ── Purchase ──────────────────────────────────────────────────
// Fires once per Stripe Checkout session. The amount comes from Stripe via
// /api/checkout-session (what was actually charged, after discounts), not
// the plan catalog. Deduped by session ID in localStorage, so a refresh of
// the success page, the success-page poll, or StrictMode's double effect
// never reports the same order twice. The session ID is also passed to Meta
// as the eventID, so Meta can dedupe on its side too.
const FIRED_KEY_PREFIX = 'radstack-meta-purchase-'
const inFlight = new Set()

export async function trackPurchaseForCheckoutSession(sessionId) {
  if (!sessionId || inFlight.has(sessionId)) return
  const firedKey = FIRED_KEY_PREFIX + sessionId
  try {
    if (localStorage.getItem(firedKey)) return
  } catch {}

  inFlight.add(sessionId)
  try {
    const { data: { session } } = await supabase.auth.getSession()
    if (!session?.access_token) return

    const res = await fetch('/api/checkout-session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${session.access_token}` },
      body: JSON.stringify({ sessionId }),
    })
    if (!res.ok) return
    const order = await res.json()
    if (!order.paid || !(order.amount > 0)) return
    if (order.currency !== 'USD') {
      console.warn('[meta-pixel] unexpected order currency, Purchase not sent:', order.currency)
      return
    }
    if (!safeFbq('track', 'Purchase', { value: order.amount, currency: 'USD' }, { eventID: `purchase-${sessionId}` })) return
    try { localStorage.setItem(firedKey, '1') } catch {}
  } catch (err) {
    console.warn('[meta-pixel] purchase tracking failed:', err?.message)
  } finally {
    inFlight.delete(sessionId)
  }
}
