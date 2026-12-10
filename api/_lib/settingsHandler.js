// GET  → { enabled, lastRun }  (lastRun: the cron's most recent outcome, see emailSettings.js)
// POST { enabled } → sets the kill switch
// Protected by X-Admin-Secret, same pattern as every other admin-*.js file.

import { createClient } from '@supabase/supabase-js'
import { isLifecycleEmailsEnabled, setLifecycleEmailsEnabled, getLastRun } from './emailSettings.js'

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

export async function settingsHandler(req, res) {
  if (!checkAdmin(req)) {
    return res.status(401).json({ error: 'Unauthorized' })
  }

  try {
    if (req.method === 'GET') {
      const [enabled, lastRun] = await Promise.all([
        isLifecycleEmailsEnabled(supabaseAdmin),
        getLastRun(supabaseAdmin),
      ])
      return res.status(200).json({ enabled, lastRun })
    }
    if (req.method === 'POST') {
      const { enabled } = req.body || {}
      if (typeof enabled !== 'boolean') {
        return res.status(400).json({ error: 'enabled must be a boolean.' })
      }
      await setLifecycleEmailsEnabled(supabaseAdmin, enabled)
      return res.status(200).json({ enabled })
    }
    return res.status(405).json({ error: 'Method not allowed' })
  } catch (err) {
    console.error('[settingsHandler] error:', err.message)
    return res.status(500).json({ error: err.message })
  }
}
