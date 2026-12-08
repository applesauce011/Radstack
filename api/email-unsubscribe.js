// GET /api/email-unsubscribe?u=<user_id>&sig=<hmac>
// One-click unsubscribe link in every lifecycle email's footer. No
// login required, by design, the signature is what proves the link
// came from an email actually sent to that user.

import { createClient } from '@supabase/supabase-js'
import { verifyUnsubscribeSignature } from './_lib/unsubscribe.js'

const supabaseAdmin = createClient(
  process.env.VITE_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
  { auth: { persistSession: false } }
)

function page(message) {
  return `<!DOCTYPE html>
<html>
  <body style="font-family:-apple-system,Helvetica,Arial,sans-serif;max-width:480px;margin:80px auto;padding:0 24px;text-align:center;color:#1a1a1a;">
    <p style="font-size:16px;line-height:1.6;">${message}</p>
  </body>
</html>`
}

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).send(page('Method not allowed.'))
  }

  const { u, sig } = req.query

  if (!verifyUnsubscribeSignature(u, sig)) {
    return res.status(400).send(page('That unsubscribe link is invalid or expired.'))
  }

  const { data: existing } = await supabaseAdmin
    .from('user_meta')
    .select('user_id')
    .eq('user_id', u)
    .maybeSingle()

  const { error } = existing
    ? await supabaseAdmin.from('user_meta').update({ email_opt_out: true }).eq('user_id', u)
    : await supabaseAdmin.from('user_meta').insert({ user_id: u, email_opt_out: true })

  if (error) {
    console.error('[email-unsubscribe] error:', error.message)
    return res.status(500).send(page('Something went wrong unsubscribing you, please email team@radiologystack.com and we\'ll do it manually.'))
  }

  res.setHeader('Content-Type', 'text/html')
  return res.status(200).send(page("You're unsubscribed. You won't get any more emails like this one."))
}
