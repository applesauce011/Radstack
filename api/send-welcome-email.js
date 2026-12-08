// POST /api/send-welcome-email
// Headers: Authorization: Bearer <supabase access token>
// Called once, fire-and-forget, right after a successful signUp (see
// src/store/authStore.js's register()). The access token is a genuine
// Supabase-issued JWT from that signUp call, so this can't be used to
// send a welcome email to an arbitrary address, it can only ever
// resolve to the user who just signed up.

import { createClient } from '@supabase/supabase-js'
import { sendEmail } from './_lib/resend.js'
import { welcomeEmail } from './_lib/emailTemplates.js'
import { buildUnsubscribeUrl } from './_lib/unsubscribe.js'

const supabaseAdmin = createClient(
  process.env.VITE_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
  { auth: { persistSession: false } }
)

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const token = (req.headers.authorization || '').replace(/^Bearer /, '')
  if (!token) return res.status(401).json({ error: 'Missing token' })

  const { data: userData, error: userError } = await supabaseAdmin.auth.getUser(token)
  if (userError || !userData?.user) {
    return res.status(401).json({ error: 'Invalid token' })
  }

  const user = userData.user
  const firstName = (user.user_metadata?.name || '').split(' ')[0] || 'there'

  try {
    // Idempotent: a retried/duplicate call never sends a second welcome.
    const { data: already } = await supabaseAdmin
      .from('email_log')
      .select('id')
      .eq('user_id', user.id)
      .eq('email_type', 'welcome')
      .maybeSingle()
    if (already) return res.status(200).json({ skipped: true })

    const { subject, html, text } = welcomeEmail({
      firstName,
      pricingUrl: `${process.env.VITE_APP_URL}/pricing`,
      unsubscribeUrl: buildUnsubscribeUrl(user.id),
    })
    await sendEmail({ to: user.email, subject, html, text })
    await supabaseAdmin.from('email_log').insert({ user_id: user.id, email_type: 'welcome' })

    return res.status(200).json({ sent: true })
  } catch (err) {
    console.error('[send-welcome-email] error:', err.message)
    // Never surface this as a failure to the signup flow, it's best-effort.
    return res.status(200).json({ sent: false })
  }
}
