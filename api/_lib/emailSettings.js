// Master kill switch for the cron job only (nudge/expiry/win-back) —
// not the welcome email (fires on real signups, useful to keep working
// while testing) and not the admin broadcast (already gated by its own
// confirm dialog each time you send one).

export async function isLifecycleEmailsEnabled(supabaseAdmin) {
  const { data } = await supabaseAdmin
    .from('app_settings')
    .select('value')
    .eq('key', 'lifecycle_emails_enabled')
    .maybeSingle()
  return data?.value === true
}

export async function setLifecycleEmailsEnabled(supabaseAdmin, enabled) {
  const { error } = await supabaseAdmin
    .from('app_settings')
    .upsert({ key: 'lifecycle_emails_enabled', value: enabled }, { onConflict: 'key' })
  if (error) throw error
}

// Last cron run, stored next to the kill switch so /admin can show
// whether the daily job actually ran and what happened, without
// needing to dig through Vercel's function logs. Best-effort: a
// failure to record never breaks the run itself.
export async function recordLastRun(supabaseAdmin, run) {
  try {
    await supabaseAdmin
      .from('app_settings')
      .upsert({ key: 'lifecycle_last_run', value: { ...run, at: new Date().toISOString() } }, { onConflict: 'key' })
  } catch (err) {
    console.error('[emailSettings] recordLastRun failed:', err.message)
  }
}

export async function getLastRun(supabaseAdmin) {
  const { data } = await supabaseAdmin
    .from('app_settings')
    .select('value')
    .eq('key', 'lifecycle_last_run')
    .maybeSingle()
  return data?.value ?? null
}
