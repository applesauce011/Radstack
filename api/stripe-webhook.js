// ============================================================
// Stripe Webhook Handler
// POST /api/stripe-webhook
//
// Server-side only. Never exposed to the browser.
// Verifies Stripe's signature on every request, then writes
// subscription state into Supabase using the service_role key
// (which bypasses RLS — this is intentional and correct here).
//
// Required environment variables (set in Vercel dashboard):
//   STRIPE_SECRET_KEY
//   STRIPE_WEBHOOK_SECRET
//   STRIPE_PRICE_3MONTH
//   STRIPE_PRICE_12MONTH
//   STRIPE_PRICE_4YEAR
//   SUPABASE_SERVICE_ROLE_KEY
//   VITE_SUPABASE_URL
// ============================================================

import Stripe from 'stripe'
import { createClient } from '@supabase/supabase-js'

// Vercel must NOT parse the body — Stripe needs the raw bytes
// to verify the signature.
export const config = { api: { bodyParser: false } }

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

  // Collect raw body for signature verification
  const chunks = []
  for await (const chunk of req) chunks.push(chunk)
  const rawBody = Buffer.concat(chunks)
  const sig = req.headers['stripe-signature']

  let event
  try {
    event = stripe.webhooks.constructEvent(
      rawBody,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    )
  } catch (err) {
    console.error('[webhook] signature verification failed:', err.message)
    return res.status(400).json({ error: `Webhook signature error: ${err.message}` })
  }

  try {
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object
        if (session.metadata?.type === 'group') {
          await handleGroupCheckoutCompleted(session)
        } else if (session.metadata?.type === 'medstudent_qb') {
          await handleMedStudentQbCheckoutCompleted(session)
        } else {
          await handleCheckoutCompleted(session)
        }
        break
      }
      // These fire for Stripe subscriptions (not used in v1 one-time model)
      // but kept here for robustness and future use.
      case 'customer.subscription.updated':
        await handleSubscriptionUpdated(event.data.object)
        break
      case 'customer.subscription.deleted':
        await handleSubscriptionDeleted(event.data.object)
        break
      default:
        // Unhandled event types — acknowledge and ignore
        break
    }

    res.status(200).json({ received: true })
  } catch (err) {
    console.error('[webhook] handler error:', err)
    res.status(500).json({ error: 'Internal handler error' })
  }
}

// ── Helpers ───────────────────────────────────────────────────

function getPlanType(priceId) {
  const map = {
    [process.env.STRIPE_PRICE_3MONTH]:  '3month',
    [process.env.STRIPE_PRICE_12MONTH]: '12month',
    [process.env.STRIPE_PRICE_4YEAR]:   '4year',
  }
  return map[priceId] ?? null
}

function getPlanDurationMs(planType) {
  if (planType === '3month')  return 90  * 24 * 60 * 60 * 1000
  if (planType === '12month') return 365 * 24 * 60 * 60 * 1000
  if (planType === '4year')   return 4 * 365 * 24 * 60 * 60 * 1000
  return null  // lifetime or unknown — no fixed duration
}

async function handleCheckoutCompleted(session) {
  const userId = session.metadata?.user_id
  if (!userId) {
    console.error('[webhook] checkout.session.completed missing user_id in metadata')
    return
  }

  const priceId = session.line_items
    ? session.line_items.data?.[0]?.price?.id
    : (await stripe.checkout.sessions.retrieve(session.id, { expand: ['line_items'] })).line_items?.data?.[0]?.price?.id

  const planType = getPlanType(priceId)

  // Renewing before the current term is up stacks the new term on top of
  // whatever time is left, instead of overwriting current_period_end from
  // now — so renewing a couple days early never costs the user those days.
  // A lifetime row is never downgraded by a later purchase.
  const { data: existing } = await supabaseAdmin
    .from('subscriptions')
    .select('status, current_period_end')
    .eq('user_id', userId)
    .maybeSingle()

  let status = planType === 'lifetime' ? 'lifetime' : 'active'
  let effectivePlanType = planType
  let currentPeriodEnd = null

  if (existing?.status === 'lifetime') {
    status = 'lifetime'
    effectivePlanType = 'lifetime'
    currentPeriodEnd = null
  } else if (planType !== 'lifetime') {
    const durationMs = getPlanDurationMs(planType)
    const now = new Date()
    const existingEnd = existing?.current_period_end ? new Date(existing.current_period_end) : null
    const stillActive = (existing?.status === 'active' || existing?.status === 'canceled') && existingEnd && existingEnd > now
    const base = stillActive ? existingEnd : now
    currentPeriodEnd = new Date(base.getTime() + durationMs).toISOString()
  }

  const { error } = await supabaseAdmin
    .from('subscriptions')
    .upsert({
      user_id:             userId,
      stripe_customer_id:  session.customer,
      stripe_subscription_id: session.subscription ?? null,
      status,
      plan_type:           effectivePlanType,
      current_period_end:  currentPeriodEnd,
      cancel_at_period_end: false,
    }, { onConflict: 'user_id' })

  if (error) {
    console.error('[webhook] upsert error:', error.message)
    throw error
  }

  console.log(`[webhook] subscription activated: user=${userId} plan=${effectivePlanType} ends=${currentPeriodEnd ?? 'never'}`)
}

async function handleSubscriptionUpdated(subscription) {
  // Only relevant if you switch to recurring Stripe subscriptions in future.
  const priceId = subscription.items?.data?.[0]?.price?.id
  const planType = getPlanType(priceId)
  const status = subscription.status === 'canceled' ? 'canceled' : subscription.status

  const { error } = await supabaseAdmin
    .from('subscriptions')
    .update({
      status,
      plan_type:           planType,
      current_period_end:  subscription.current_period_end
        ? new Date(subscription.current_period_end * 1000).toISOString()
        : null,
      cancel_at_period_end: subscription.cancel_at_period_end,
    })
    .eq('stripe_subscription_id', subscription.id)

  if (error) console.error('[webhook] subscription update error:', error.message)
}

async function handleSubscriptionDeleted(subscription) {
  const { error } = await supabaseAdmin
    .from('subscriptions')
    .update({ status: 'canceled' })
    .eq('stripe_subscription_id', subscription.id)

  if (error) console.error('[webhook] subscription delete error:', error.message)
}

// ── Med-student question bank checkout ───────────────────────
// Fully separate from handleCheckoutCompleted's resident `subscriptions`
// upsert above — writes only to medstudent_qb_access, a brand-new table.
// Time-limited access (not a permanent unlock): v1 is a single tier,
// 4 months per purchase. Never touches `subscriptions` or `plan_type`.
//
// Stacks exactly like the resident side (see handleCheckoutCompleted
// above): if the user still has time left, the new 4 months is added
// onto their existing expires_at rather than resetting from now — so
// buying early (e.g. while "expiring soon") never wastes remaining time.
// src/utils/medStudentDates.js mirrors this client-side for the renewal
// preview shown on MedStudentPricingPage.jsx.

const MEDSTUDENT_QB_ACCESS_MONTHS = 4

async function handleMedStudentQbCheckoutCompleted(session) {
  const userId = session.metadata?.user_id
  if (!userId) {
    console.error('[webhook][medstudent_qb] checkout.session.completed missing user_id in metadata')
    return
  }

  const { data: existing } = await supabaseAdmin
    .from('medstudent_qb_access')
    .select('expires_at')
    .eq('user_id', userId)
    .maybeSingle()

  const now = new Date()
  const existingEnd = existing?.expires_at ? new Date(existing.expires_at) : null
  const stillActive = existingEnd && existingEnd > now
  const base = stillActive ? existingEnd : now

  const expiresAt = new Date(base)
  expiresAt.setMonth(expiresAt.getMonth() + MEDSTUDENT_QB_ACCESS_MONTHS)

  const { error } = await supabaseAdmin
    .from('medstudent_qb_access')
    .upsert({
      user_id:                    userId,
      stripe_customer_id:         session.customer,
      stripe_checkout_session_id: session.id,
      purchased_at:                now.toISOString(),
      expires_at:                  expiresAt.toISOString(),
    }, { onConflict: 'user_id' })

  if (error) {
    console.error('[webhook][medstudent_qb] upsert error:', error.message)
    throw error
  }

  console.log(`[webhook][medstudent_qb] access activated: user=${userId} expires=${expiresAt.toISOString()} (stacked=${stillActive})`)
}

// ── Group checkout ────────────────────────────────────────────
// Generates one promo code per seat, inserts them into promo_codes,
// and saves the order record in group_orders.

function generateGroupCode(prefix, index, total) {
  const pad = String(index + 1).padStart(String(total).length, '0')
  return `RS-${prefix}-${pad}`
}

function randomPrefix() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'  // no confusable chars
  let s = ''
  for (let i = 0; i < 4; i++) s += chars[Math.floor(Math.random() * chars.length)]
  return s
}

async function handleGroupCheckoutCompleted(session) {
  const meta = session.metadata ?? {}
  const numSeats = parseInt(meta.num_seats)
  const programName = meta.program_name ?? 'Unknown Program'
  const institution = meta.institution ?? ''
  const contactEmail = meta.contact_email ?? ''
  const startYear = meta.start_year ? parseInt(meta.start_year) : null
  const pricePerSeatCents = parseInt(meta.price_per_seat_cents) || 0
  const amountPaid = session.amount_total ?? (pricePerSeatCents * numSeats)

  if (!numSeats || numSeats < 1) {
    console.error('[webhook][group] invalid num_seats in metadata')
    return
  }

  // Generate a unique prefix; retry if collision unlikely but possible
  let prefix = randomPrefix()

  // Generate code strings
  const codes = Array.from({ length: numSeats }, (_, i) =>
    generateGroupCode(prefix, i, numSeats)
  )

  const expiresAt = new Date()
  expiresAt.setFullYear(expiresAt.getFullYear() + 1)  // 12-month codes
  expiresAt.setHours(23, 59, 59, 999)

  // Insert all promo codes in one batch
  const promoRows = codes.map(code => ({
    code,
    plan_type: '12month',
    max_uses: 1,
    expires_at: expiresAt.toISOString(),
    note: `Group: ${programName} · ${institution}`,
  }))

  const { error: codesError } = await supabaseAdmin
    .from('promo_codes')
    .insert(promoRows)

  if (codesError) {
    console.error('[webhook][group] promo_codes insert error:', codesError.message)
    throw codesError
  }

  // Save the group order record
  const { error: orderError } = await supabaseAdmin
    .from('group_orders')
    .insert({
      stripe_session_id: session.id,
      stripe_payment_intent_id: session.payment_intent ?? null,
      program_name: programName,
      institution,
      num_seats: numSeats,
      plan_type: '12month',
      contact_email: contactEmail,
      contact_name: meta.contact_name ?? '',
      start_year: startYear,
      amount_paid: amountPaid,
      codes,
      status: 'fulfilled',
    })

  if (orderError) {
    console.error('[webhook][group] group_orders insert error:', orderError.message)
    throw orderError
  }

  console.log(`[webhook][group] fulfilled: ${numSeats} seats for ${programName}`)
}
