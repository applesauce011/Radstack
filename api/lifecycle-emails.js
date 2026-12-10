// /api/lifecycle-emails?action=<cron|welcome|unsubscribe|broadcast|settings|log>
//
// One physical serverless function standing in for 6 logical endpoints.
// Vercel's Hobby plan caps a deployment at 12 serverless functions —
// adding separate new files for each of these would have pushed this
// project over that limit. vercel.json's rewrites route each endpoint's
// original, unchanged path here with the right `action` added (and
// pass through any of that request's own query params, like the
// unsubscribe link's `u`/`sig`), so nothing that calls these URLs —
// the Vercel Cron job, the signup flow, the admin UI, or an email's
// unsubscribe link — needed to change.
//
// Original paths, still exactly what everything calls:
//   /api/cron-lifecycle-emails   (manual trigger, the Run now button in /admin;
//                                Vercel Cron itself calls /api/lifecycle-emails)
//   /api/send-welcome-email      (src/App.jsx, right after signup)
//   /api/email-unsubscribe       (the link in every lifecycle email)
//   /api/admin-broadcast-email   (AdminBroadcastEmail.jsx)
//   /api/admin-email-settings    (AdminEmailKillSwitch.jsx)
//   /api/admin-email-log         (AdminEmailLog.jsx)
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
  log: () => import('./_lib/logHandler.js').then(m => m.logHandler),
}

// The Vercel Cron job (vercel.json "crons") calls this file's real path,
// /api/lifecycle-emails, with no ?action, rather than the rewritten
// /api/cron-lifecycle-emails: Vercel doesn't document cron requests as
// going through rewrites, so pointing the cron at a rewrite risked it
// silently never reaching this function. It's recognized by the
// user-agent Vercel sends ("vercel-cron/1.0"); cronHandler still
// requires the CRON_SECRET bearer token, so the user-agent alone grants
// nothing.
function resolveAction(req) {
  if (req.query.action) return req.query.action
  if ((req.headers['user-agent'] || '').startsWith('vercel-cron')) return 'cron'
  return undefined
}

export default async function handler(req, res) {
  const load = LOADERS[resolveAction(req)]
  if (!load) return res.status(404).json({ error: 'Unknown action' })

  try {
    const fn = await load()
    return await fn(req, res)
  } catch (err) {
    console.error('[lifecycle-emails] fatal:', err)
    return res.status(500).json({ error: err.message })
  }
}
