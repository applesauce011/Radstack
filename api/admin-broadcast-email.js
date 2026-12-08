// POST /api/admin-broadcast-email
// Body: { subject, body, audience }  audience: 'active_residents' | 'all_users'
// Protected by X-Admin-Secret, same pattern as every other api/admin-*.js
// file. Lets the admin send the one-off "we shipped a new feature" email
// to everyone (minus anyone who's unsubscribed), without a code change
// per announcement.

import { createClient } from '@supabase/supabase-js'
import { sendEmail } from './_lib/resend.js'
import { featureAnnouncementEmail } from './_lib/emailTemplates.js'
import { buildUnsubscribeUrl } from './_lib/unsubscribe.js'
import { listAllUsers } from './_lib/subscriptionStatus.js'

const supabaseAdmin = createClient(
  process.env.VITE_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
  { auth: { persistSession: false } }
)

function checkAdmin(req) {
  const secret = req.headers['x-admin-secret']
  if (!process.env.ADMIN_SECRET) return false
  return secret === process.env.ADMIN_SECRET
}

async function mapWithConcurrency(items, limit, fn) {
  const results = []
  for (let i = 0; i < items.length; i += limit) {
    const batch = items.slice(i, i + limit)
    results.push(...await Promise.allSettled(batch.map(fn)))
  }
  return results
}

export default async function handler(req, res) {
  if (!checkAdmin(req)) {
    return res.status(401).json({ error: 'Unauthorized' })
  }
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { subject, body, audience } = req.body || {}
  if (!subject || !body) {
    return res.status(400).json({ error: 'subject and body are required.' })
  }

  try {
    const [users, subsResult, metaResult] = await Promise.all([
      listAllUsers(supabaseAdmin),
      supabaseAdmin.from('subscriptions').select('user_id, status, current_period_end'),
      supabaseAdmin.from('user_meta').select('user_id, email_opt_out'),
    ])
    if (subsResult.error) throw subsResult.error
    if (metaResult.error) throw metaResult.error

    const optedOut = new Set(metaResult.data.filter(r => r.email_opt_out).map(r => r.user_id))
    const activeResidentIds = new Set(
      subsResult.data
        .filter(s => s.status === 'lifetime' || (s.current_period_end && new Date(s.current_period_end) > new Date()))
        .map(s => s.user_id)
    )

    const recipients = users.filter(u => {
      if (optedOut.has(u.id)) return false
      if (audience === 'active_residents') return activeResidentIds.has(u.id)
      return true // 'all_users'
    })

    const outcomes = await mapWithConcurrency(recipients, 5, async user => {
      const firstName = (user.user_metadata?.name || '').split(' ')[0] || 'there'
      const { html, text } = featureAnnouncementEmail({
        firstName,
        subject,
        bodyText: body,
        unsubscribeUrl: buildUnsubscribeUrl(user.id),
      })
      await sendEmail({ to: user.email, subject, html, text })
      await supabaseAdmin.from('email_log').insert({ user_id: user.id, email_type: `broadcast_${new Date().toISOString().slice(0, 10)}` })
    })

    const sent = outcomes.filter(o => o.status === 'fulfilled').length
    const failed = outcomes.length - sent
    console.log(`[admin-broadcast-email] sent=${sent} failed=${failed} audience=${audience}`)
    return res.status(200).json({ sent, failed, totalRecipients: recipients.length })
  } catch (err) {
    console.error('[admin-broadcast-email] error:', err.message)
    return res.status(500).json({ error: err.message })
  }
}
