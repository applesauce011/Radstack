// GET → { entries: [{ email, type, sentAt }] }
// Protected by X-Admin-Secret, same pattern as every other admin-*.js
// file. Backs the email log view in /admin — every row email_log has
// ever recorded, newest first, capped at LOG_LIMIT so this stays fast
// as the table grows.

import { createClient } from '@supabase/supabase-js'
import { listAllUsers } from './subscriptionStatus.js'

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

const LOG_LIMIT = 500

export async function logHandler(req, res) {
  if (!checkAdmin(req)) {
    return res.status(401).json({ error: 'Unauthorized' })
  }
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const [logResult, users] = await Promise.all([
      supabaseAdmin
        .from('email_log')
        .select('user_id, email_type, sent_at')
        .order('sent_at', { ascending: false })
        .limit(LOG_LIMIT),
      listAllUsers(supabaseAdmin),
    ])
    if (logResult.error) throw logResult.error

    const emailByUser = new Map(users.map(u => [u.id, u.email]))
    const entries = logResult.data.map(r => ({
      email: emailByUser.get(r.user_id) || r.user_id,
      type: r.email_type,
      sentAt: r.sent_at,
    }))

    return res.status(200).json({ entries })
  } catch (err) {
    console.error('[logHandler] error:', err.message)
    return res.status(500).json({ error: err.message })
  }
}
