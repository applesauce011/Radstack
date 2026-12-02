// ─────────────────────────────────────────────────────────────
// Shared date math for subscription expiry + renewal preview.
//
// PLAN_DURATION_DAYS must mirror getPlanDurationMs() in
// api/stripe-webhook.js — this is the client-side read-only
// preview of what that server-side stacking logic will produce;
// the webhook's upsert is always the source of truth.
// ─────────────────────────────────────────────────────────────

export const PLAN_DURATION_DAYS = {
  '3month':  90,
  '12month': 365,
  '4year':   1460,
}

const DAY_MS = 24 * 60 * 60 * 1000

// Whole days remaining until current_period_end, or null if the
// subscription doesn't have a fixed expiry (lifetime, or no active plan).
export function getDaysUntilExpiry(subscription) {
  if (!subscription) return null
  if (subscription.status === 'lifetime') return null
  if (subscription.status !== 'active' && subscription.status !== 'canceled') return null
  if (!subscription.current_period_end) return null
  const diffMs = new Date(subscription.current_period_end).getTime() - Date.now()
  return Math.ceil(diffMs / DAY_MS)
}

// True when the plan is still active but will lapse within `thresholdDays`.
export function isExpiringSoon(subscription, thresholdDays = 7) {
  const days = getDaysUntilExpiry(subscription)
  return days !== null && days >= 0 && days <= thresholdDays
}

// Previews the current_period_end a purchase of `planId` would produce
// right now, stacking onto remaining time if the current plan hasn't
// lapsed yet (same rule the webhook applies) — otherwise starting from now.
export function previewRenewalExpiry(subscription, planId) {
  const durationDays = PLAN_DURATION_DAYS[planId]
  if (!durationDays) return null  // lifetime or unknown plan — no fixed end

  const now = new Date()
  const existingEnd = subscription?.current_period_end ? new Date(subscription.current_period_end) : null
  const stillActive = subscription &&
    (subscription.status === 'active' || subscription.status === 'canceled') &&
    existingEnd && existingEnd > now

  const base = stillActive ? existingEnd : now
  return new Date(base.getTime() + durationDays * DAY_MS)
}
