// /api/lifecycle-emails?action=<cron|welcome|unsubscribe|broadcast|settings>
//
// One physical serverless function standing in for 5 logical endpoints.
// Vercel's Hobby plan caps a deployment at 12 serverless functions —
// adding 5 separate new files for the lifecycle email feature would
// have pushed this project over that limit. vercel.json's rewrites
// route each endpoint's original, unchanged path here with the right
// `action` added (and pass through any of that request's own query
// params, like the unsubscribe link's `u`/`sig`), so nothing that calls
// these URLs — the Vercel Cron job, the signup flow, the admin UI, or
// an email's unsubscribe link — needed to change.
//
// Original paths, still exactly what everything calls:
//   /api/cron-lifecycle-emails   (Vercel Cron + manual test trigger)
//   /api/send-welcome-email      (src/App.jsx, right after signup)
//   /api/email-unsubscribe       (the link in every lifecycle email)
//   /api/admin-broadcast-email   (AdminBroadcastEmail.jsx)
//   /api/admin-email-settings    (AdminEmailKillSwitch.jsx)

import { cronHandler } from './_lib/cronHandler.js'
import { welcomeHandler } from './_lib/welcomeHandler.js'
import { unsubscribeHandler } from './_lib/unsubscribeHandler.js'
import { broadcastHandler } from './_lib/broadcastHandler.js'
import { settingsHandler } from './_lib/settingsHandler.js'

const ACTIONS = {
  cron: cronHandler,
  welcome: welcomeHandler,
  unsubscribe: unsubscribeHandler,
  broadcast: broadcastHandler,
  settings: settingsHandler,
}

export default async function handler(req, res) {
  const fn = ACTIONS[req.query.action]
  if (!fn) return res.status(404).json({ error: 'Unknown action' })
  return fn(req, res)
}
