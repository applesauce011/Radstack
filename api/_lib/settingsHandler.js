// GET  → { enabled }
// POST { enabled } → sets the kill switch
// Protected by X-Admin-Secret, same pattern as every other admin-*.js file.

import { createClient } from '@supabase/supabase-js'
import { isLifecycleEmailsEnabled, setLifecycleEmailsEnabled } from './emailSettings.js'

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
      const enabled = await isLifecycleEmailsEnabled(supabaseAdmin)
      return res.status(200).json({ enabled })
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
