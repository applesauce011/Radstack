import { supabase } from '../lib/supabase'

// ─────────────────────────────────────────────────────────────
// Cross-auth-flow intent, mirroring utils/checkout.js's
// storePendingPlan/peekPendingPlanId/clearPendingPlan exactly (same
// sessionStorage-based approach, same accepted limitation: a confirmation
// email opened in a different tab/browser loses this, same as the resident
// flow already accepts).
//
// Two separate flags, not one, so a med student who just signs in to read
// is never unexpectedly dropped into a Stripe checkout:
//   - PENDING_PURCHASE: set ONLY by the Question Bank's explicit Unlock CTA.
//     After auth, if set, go straight to checkout (after confirming they
//     don't already have access, to avoid a double charge) — mirrors the
//     resident pendingPlan flow in AuthForms.jsx exactly.
//   - AUTH_TRACK: set by any med-student-context entry into /login or
//     /register (including the Unlock CTA, since buying implies this track
//     too). Only controls the default post-auth landing page when no more
//     specific action applies — sends a med student to the Question Bank
//     instead of the resident /dashboard, without touching the resident
//     default redirect at all.
// ─────────────────────────────────────────────────────────────

const PENDING_PURCHASE_KEY = 'radstack-medstudent-pending-purchase'
const AUTH_TRACK_KEY = 'radstack-auth-track'

export function storePendingMedStudentPurchase() {
  try { sessionStorage.setItem(PENDING_PURCHASE_KEY, '1') } catch {}
  storeAuthTrack('medstudent')
}
export function peekPendingMedStudentPurchase() {
  try { return sessionStorage.getItem(PENDING_PURCHASE_KEY) === '1' } catch { return false }
}
export function clearPendingMedStudentPurchase() {
  try { sessionStorage.removeItem(PENDING_PURCHASE_KEY) } catch {}
}

export function storeAuthTrack(track) {
  try { sessionStorage.setItem(AUTH_TRACK_KEY, track) } catch {}
}
export function peekAuthTrack() {
  try { return sessionStorage.getItem(AUTH_TRACK_KEY) } catch { return null }
}
export function clearAuthTrack() {
  try { sessionStorage.removeItem(AUTH_TRACK_KEY) } catch {}
}

// Shared by MedStudentQuestionBankPage.jsx and MedStudentPricingPage.jsx —
// a single, simple one-time-payment checkout (no plan selection, unlike the
// resident startCheckout in utils/checkout.js), hitting the dedicated
// api/create-medstudent-checkout.js endpoint.
export async function startMedStudentCheckout() {
  const { data: { session } } = await supabase.auth.getSession()
  const token = session?.access_token
  if (!token) throw new Error('Please sign in to continue.')

  const res = await fetch('/api/create-medstudent-checkout', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
  })
  const json = await res.json()
  if (!res.ok) throw new Error(json.error || 'Checkout failed')
  window.location.href = json.url
}
