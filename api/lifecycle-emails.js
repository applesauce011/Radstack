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
//
// Each handler is dynamically imported (not imported at module top
// level) so only the module the request actually needs loads, and so
// any failure — even one at that module's own import time — is caught
// here instead of crashing before this function body ever runs.

const LOADERS = {
  cron: () => import('./_lib/cronHandler.js').then(m => m.cronHandler),
  welcome: () => import('./_lib/welcomeHandler.js').then(m => m.welcomeHandler),
  unsubscribe: () => import('./_lib/unsubscribeHandler.js').then(m => m.unsubscribeHandler),
  broadcast: () => import('./_lib/broadcastHandler.js').then(m => m.broadcastHandler),
  settings: () => import('./_lib/settingsHandler.js').then(m => m.settingsHandler),
}

export default async function handler(req, res) {
  const load = LOADERS[req.query.action]
  if (!load) return res.status(404).json({ error: 'Unknown action' })

  try {
    const fn = await load()
    return await fn(req, res)
  } catch (err) {
    console.error('[lifecycle-emails] fatal:', err)
    // TEMP: surfacing the real error while we diagnose the
    // FUNCTION_INVOCATION_FAILED seen right after this consolidation
    // first went live — strip the `stack` field once resolved.
    return res.status(500).json({ error: err.message, stack: err.stack })
  }
}
