// ============================================================
// Welcome-back discount (20% off) eligibility: the single source
// of truth. Used by api/create-checkout.js both to answer the
// pricing page's "should I show the banner?" question (GET) and
// to decide whether to actually attach the coupon (POST), so the
// banner can never promise a discount checkout won't apply.
//
// Eligible means ALL of:
//   - the coupon is configured (STRIPE_COUPON_WELCOME20)
//   - no sitewide promo (e.g. Black Friday) is active: Stripe can't
//     combine `discounts` with `allow_promotion_codes`, so an
//     auto-applied welcome discount would hide the promo-code box
//   - the account has never purchased (no subscriptions row)
//   - AND either:
//     (a) this account viewed /pricing while signed in at least
//         RETURN_AFTER_HOURS ago, i.e. they saw full price, left, and
//         came back. Logged-out visits don't count (they're not tied
//         to the account), and since signup always lands on /pricing,
//         a brand-new account can't qualify until a day has passed.
//     (b) the account was sent a no_purchase_nudge/_2 email. Those
//         emails promise the discount is "applied automatically", and
//         the cron only sends them to 3+ day old, never-purchased
//         accounts, so receiving one is itself a server-side signal.
// ============================================================

import { isPromoActive } from '../../src/data/promo.js'

const RETURN_AFTER_HOURS = 24

export async function isWelcomeDiscountEligible(supabaseAdmin, userId) {
  if (!process.env.STRIPE_COUPON_WELCOME20 || isPromoActive()) return false

  const returnCutoff = new Date(Date.now() - RETURN_AFTER_HOURS * 60 * 60 * 1000).toISOString()

  const [{ data: existingSub }, { data: priorView }, { data: nudgeEmailSent }] = await Promise.all([
    supabaseAdmin
      .from('subscriptions')
      .select('user_id')
      .eq('user_id', userId)
      .maybeSingle(),
    supabaseAdmin
      .from('analytics_events')
      .select('id')
      .eq('user_id', userId)
      .eq('event_name', 'pricing_page_viewed')
      .lt('created_at', returnCutoff)
      .limit(1)
      .maybeSingle(),
    supabaseAdmin
      .from('email_log')
      .select('id')
      .eq('user_id', userId)
      .in('email_type', ['no_purchase_nudge', 'no_purchase_nudge_2'])
      .limit(1)
      .maybeSingle(),
  ])

  if (existingSub) return false
  return !!priorView || !!nudgeEmailSent
}
