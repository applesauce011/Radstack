// Signs/verifies unsubscribe links so a user can opt out of lifecycle
// emails with one click, with no login and no per-user token stored in
// the DB. Reuses ADMIN_SECRET as the signing key — it's already a
// server-only secret that exists in every environment, so this adds no
// new required env var.

import crypto from 'crypto'

function sign(userId) {
  return crypto
    .createHmac('sha256', process.env.ADMIN_SECRET || '')
    .update(userId)
    .digest('hex')
}

export function buildUnsubscribeUrl(userId) {
  const base = process.env.VITE_APP_URL
  const sig = sign(userId)
  return `${base}/api/email-unsubscribe?u=${encodeURIComponent(userId)}&sig=${sig}`
}

export function verifyUnsubscribeSignature(userId, sig) {
  if (!userId || !sig) return false
  const expected = sign(userId)
  // Constant-time compare so this isn't a timing-attack surface.
  const a = Buffer.from(expected)
  const b = Buffer.from(sig)
  return a.length === b.length && crypto.timingSafeEqual(a, b)
}
