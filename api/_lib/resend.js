// Shared Resend client + send helper for every lifecycle/transactional
// email in this project. Underscore-prefixed folder so Vercel treats it
// as shared code, not its own route — same convention as any other
// _-prefixed file/dir under api/.

import { Resend } from 'resend'

let client = null
function getClient() {
  if (!client) {
    if (!process.env.RESEND_API_KEY) {
      throw new Error('RESEND_API_KEY is not set.')
    }
    client = new Resend(process.env.RESEND_API_KEY)
  }
  return client
}

// `to` is a single recipient email. `html`/`text` are the full bodies —
// callers build those from api/_lib/emailTemplates.js, which already
// includes the unsubscribe footer.
export async function sendEmail({ to, subject, html, text }) {
  const from = process.env.EMAIL_FROM_ADDRESS
  const replyTo = process.env.EMAIL_REPLY_TO
  if (!from) throw new Error('EMAIL_FROM_ADDRESS is not set.')

  const { data, error } = await getClient().emails.send({
    from: `RadiologyStack <${from}>`,
    to,
    replyTo: replyTo || undefined,
    subject,
    html,
    text,
  })

  if (error) throw new Error(error.message || 'Resend send failed.')
  return data
}
