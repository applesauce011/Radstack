// ============================================================
// Confirm a completed Stripe Checkout session
// POST /api/checkout-session
// Body: { sessionId: string }
// Auth: Authorization: Bearer <supabase-jwt>
//
// Used by the success pages to report the Meta Pixel `Purchase` event
// with the amount actually charged (after any welcome coupon or promo
// code, including tax), rather than the plan's list price. Asks Stripe
// directly, so it works even before the webhook has written the
// subscription row.
//
// Returns only { paid, amount, currency }: no email, name or other
// customer details ever leave this endpoint. A session can only be
// read by the user it was created for (metadata.user_id), so one
// user can't look up another user's order.
// ============================================================

import Stripe from 'stripe'
import { createClient } from '@supabase/supabase-js'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

const supabaseAdmin = createClient(
  process.env.VITE_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
  { auth: { persistSession: false } }
)

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const token = req.headers.authorization?.replace('Bearer ', '')
  if (!token) return res.status(401).json({ error: 'Missing auth token' })

  const { data: { user }, error: authError } = await supabaseAdmin.auth.getUser(token)
  if (authError || !user) return res.status(401).json({ error: 'Unauthorized' })

  const { sessionId } = req.body || {}
  if (typeof sessionId !== 'string' || !sessionId.startsWith('cs_')) {
    return res.status(400).json({ error: 'Invalid session ID' })
  }

  let session
  try {
    session = await stripe.checkout.sessions.retrieve(sessionId)
  } catch (err) {
    return res.status(404).json({ error: 'Checkout session not found' })
  }

  if (session.metadata?.user_id !== user.id) {
    return res.status(404).json({ error: 'Checkout session not found' })
  }

  // 'paid' only: a 100%-off promo code completes as 'no_payment_required'
  // and isn't a sale worth reporting.
  if (session.status !== 'complete' || session.payment_status !== 'paid') {
    return res.status(200).json({ paid: false })
  }

  // With Stripe Adaptive Pricing the customer may have paid in their local
  // currency; currency_conversion then holds the total in the price's own
  // (USD) currency, which is what we report.
  const conv = session.currency_conversion
  const cents = conv ? conv.amount_total : session.amount_total
  const currency = (conv ? conv.source_currency : session.currency || '').toUpperCase()

  res.status(200).json({ paid: true, amount: cents / 100, currency })
}
