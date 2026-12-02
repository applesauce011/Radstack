// ─────────────────────────────────────────────────────────────
// Client-side preview of the med-student question bank's renewal
// stacking. Mirrors subscriptionDates.js's previewRenewalExpiry, but
// for medstudent_qb_access's simpler shape (just expires_at — no
// plan_type/lifetime/status). MEDSTUDENT_QB_ACCESS_MONTHS must mirror
// the constant of the same name in api/stripe-webhook.js — the
// webhook's upsert is always the source of truth.
// ─────────────────────────────────────────────────────────────

export const MEDSTUDENT_QB_ACCESS_MONTHS = 4

// Previews the expires_at a question-bank purchase would produce right
// now, stacking onto remaining time if access hasn't lapsed yet (same
// rule the webhook applies) — otherwise starting from now.
export function previewQbRenewalExpiry(access) {
  const now = new Date()
  const existingEnd = access?.expires_at ? new Date(access.expires_at) : null
  const stillActive = existingEnd && existingEnd > now

  const base = stillActive ? existingEnd : now
  const result = new Date(base)
  result.setMonth(result.getMonth() + MEDSTUDENT_QB_ACCESS_MONTHS)
  return result
}
