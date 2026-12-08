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
