// Shared helpers for reading resident-subscription status, used by the
// lifecycle-email cron. Deliberately mirrors (but doesn't import, to
// avoid coupling two independently-deployed files) the same logic in
// api/admin-analytics.js / src/store/subscriptionStore.js — if that
// "active" definition ever changes, update all three.

export function isResidentActive(sub) {
  if (!sub) return false
  if (sub.status === 'lifetime') return true
  if ((sub.status === 'active' || sub.status === 'canceled') && sub.current_period_end) {
    return new Date(sub.current_period_end) > new Date()
  }
  return false
}

export async function listAllUsers(supabaseAdmin) {
  const all = []
  let page = 1
  while (true) {
    const { data, error } = await supabaseAdmin.auth.admin.listUsers({ page, perPage: 1000 })
    if (error) throw error
    const users = data?.users ?? []
    all.push(...users)
    if (users.length < 1000) break
    page++
  }
  return all
}
