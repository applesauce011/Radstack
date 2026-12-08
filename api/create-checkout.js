// ============================================================
// Create Stripe Checkout Session
// POST /api/create-checkout
// Body: { priceId: string }
// Auth: Authorization: Bearer <supabase-jwt>
//
// Verifies the user's Supabase JWT, creates a Stripe Checkout
// session with the user_id embedded in metadata (used by the
// webhook to write the subscription row), and returns the
// Stripe-hosted checkout URL.
// ============================================================

import Stripe from 'stripe'
import { createClient } from '@supabase/supabase-js'
import { isPromoActive } from '../src/data/promo.js'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

const supabaseAdmin = createClient(
  process.env.VITE_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
  { auth: { persistSession: false } }
)

const VALID_PRICE_IDS = () => [
  process.env.STRIPE_PRICE_3MONTH,
  process.env.STRIPE_PRICE_12MONTH,
  process.env.STRIPE_PRICE_4YEAR,
].filter(Boolean)

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  // Verify the Supabase JWT
  const token = req.headers.authorization?.replace('Bearer ', '')
  if (!token) return res.status(401).json({ error: 'Missing auth token' })

  const { data: { user }, error: authError } = await supabaseAdmin.auth.getUser(token)
  if (authError || !user) return res.status(401).json({ error: 'Unauthorized' })

  // Parse body (Vercel parses JSON bodies automatically)
  const { priceId, applyWelcomeDiscount } = req.body
  if (!priceId || !VALID_PRICE_IDS().includes(priceId)) {
    return res.status(400).json({ error: 'Invalid price ID' })
  }

  // Check if this user already has a Stripe customer record / subscription row
  const { data: existingSub } = await supabaseAdmin
    .from('subscriptions')
    .select('stripe_customer_id')
    .eq('user_id', user.id)
    .maybeSingle()

  // Welcome-back discount eligibility is always re-derived here — the
  // client's `applyWelcomeDiscount` flag (and the localStorage check behind
  // it) is only a UI hint and is never trusted on its own. Eligible means:
  // never purchased, AND either
  //   (a) has a `pricing_page_viewed` analytics event from more than ~2
  //       minutes ago (so the very first visit, which just logged this
  //       same event, never qualifies), or
  //   (b) has a no_purchase_nudge/_2 row in email_log — those are only
  //       ever written by the cron job to an account that's already 3+
  //       days old and never purchased (see cronHandler.js), so receiving
  //       one is itself a server-controlled signal. Without this, someone
  //       clicking "See Plans" straight from that email — often their
  //       first-ever pricing visit, often a different device than they
  //       signed up on — would never clear the 2-minute-old-view check,
  //       so the "applied automatically" discount the email promised
  //       would silently fail to apply.
  //
  // Suppressed entirely while a sitewide promo (e.g. Black Friday) is
  // active: Stripe can't combine `discounts` with `allow_promotion_codes`
  // on one session, so an auto-applied welcome discount would hide the
  // promo-code box from exactly the visitors the promo banner targets.
  let discountEligible = false
  if (applyWelcomeDiscount && !existingSub && process.env.STRIPE_COUPON_WELCOME20 && !isPromoActive()) {
    const twoMinutesAgo = new Date(Date.now() - 2 * 60 * 1000).toISOString()
    const [{ data: priorView }, { data: nudgeEmailSent }] = await Promise.all([
      supabaseAdmin
        .from('analytics_events')
        .select('id')
        .eq('user_id', user.id)
        .eq('event_name', 'pricing_page_viewed')
        .lt('created_at', twoMinutesAgo)
        .limit(1)
        .maybeSingle(),
      supabaseAdmin
        .from('email_log')
        .select('id')
        .eq('user_id', user.id)
        .in('email_type', ['no_purchase_nudge', 'no_purchase_nudge_2'])
        .limit(1)
        .maybeSingle(),
    ])
    discountEligible = !!priorView || !!nudgeEmailSent
  }

  let session
  try {
    session = await stripe.checkout.sessions.create({
      // Reuse existing customer if available, otherwise let Stripe create one
      customer:       existingSub?.stripe_customer_id ?? undefined,
      customer_email: existingSub?.stripe_customer_id ? undefined : user.email,

      payment_method_types: ['card'],
      line_items: [{ price: priceId, quantity: 1 }],
      mode: 'payment',

      success_url: `${process.env.VITE_APP_URL}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url:  `${process.env.VITE_APP_URL}/pricing`,

      // user_id is stored in metadata so the webhook can write the subscription row
      metadata: { user_id: user.id },

      // Stripe doesn't allow allow_promotion_codes together with discounts
      // on the same session.
      ...(discountEligible
        ? { discounts: [{ coupon: process.env.STRIPE_COUPON_WELCOME20 }] }
        : { allow_promotion_codes: true }),

      // Stripe Tax — requires Stripe Tax product to be enabled in dashboard
      automatic_tax: { enabled: true },
    })
  } catch (err) {
    console.error('[create-checkout] stripe error:', err)
    return res.status(500).json({ error: 'Failed to create checkout session. Please try again.' })
  }

  // Track checkout_started event (best-effort, non-blocking)
  const planKey = priceId === process.env.STRIPE_PRICE_3MONTH ? '3month'
    : priceId === process.env.STRIPE_PRICE_12MONTH ? '12month'
    : '4year'
  supabaseAdmin.from('analytics_events').insert({
    event_name: 'checkout_started',
    properties: { plan_type: planKey, price_id: priceId },
    user_id: user.id,
  }).then(null, () => {})

  res.status(200).json({ url: session.url })
}
