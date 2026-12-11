// ============================================================
// Create Stripe Checkout Session — Med-Student Question Bank
// POST /api/create-medstudent-checkout
// Auth: Authorization: Bearer <supabase-jwt>
//
// Entirely separate endpoint from api/create-checkout.js (resident
// plans) — never touches that file. Creates a one-time `payment`-mode
// Checkout Session for the single med-student question-bank price,
// with metadata.type = 'medstudent_qb' so the shared Stripe webhook
// (api/stripe-webhook.js) can route it to the right handler.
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

  const priceId = process.env.STRIPE_PRICE_MEDSTUDENT_QB
  if (!priceId) {
    console.error('[create-medstudent-checkout] STRIPE_PRICE_MEDSTUDENT_QB not configured')
    return res.status(500).json({ error: 'Question bank checkout is not configured yet' })
  }

  // Reuse an existing Stripe customer if this user already bought
  // question-bank access before (expired and renewing).
  const { data: existingAccess } = await supabaseAdmin
    .from('medstudent_qb_access')
    .select('stripe_customer_id')
    .eq('user_id', user.id)
    .maybeSingle()

  let session
  try {
    session = await stripe.checkout.sessions.create({
      customer:       existingAccess?.stripe_customer_id ?? undefined,
      customer_email: existingAccess?.stripe_customer_id ? undefined : user.email,

      payment_method_types: ['card'],
      line_items: [{ price: priceId, quantity: 1 }],
      mode: 'payment',

      // session_id lets the page confirm the paid amount for the Meta Pixel
      // Purchase event (api/checkout-session.js).
      success_url: `${process.env.VITE_APP_URL}/medstudents/questions?purchased=1&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url:  `${process.env.VITE_APP_URL}/medstudents/questions`,

      // type distinguishes this from the resident checkout + the group
      // checkout in the shared webhook handler.
      metadata: { user_id: user.id, type: 'medstudent_qb' },

      allow_promotion_codes: true,
      automatic_tax: { enabled: true },
    })
  } catch (err) {
    console.error('[create-medstudent-checkout] stripe error:', err)
    return res.status(500).json({ error: 'Failed to create checkout session. Please try again.' })
  }

  res.status(200).json({ url: session.url })
}
