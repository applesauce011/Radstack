import { supabase } from '../lib/supabase'

// Asks the server whether the signed-in user qualifies for the 20% welcome-
// back discount. The answer comes from the same check api/create-checkout.js
// uses to actually attach the coupon (api/_lib/welcomeDiscount.js), so the
// pricing banner never promises a discount checkout won't apply. Fails
// closed: any error means "don't show the banner".
export async function fetchWelcomeDiscountEligibility() {
  try {
    const { data: { session } } = await supabase.auth.getSession()
    const token = session?.access_token
    if (!token) return false
    const res = await fetch('/api/welcome-discount', {
      headers: { 'Authorization': `Bearer ${token}` },
    })
    if (!res.ok) return false
    const { eligible } = await res.json()
    return eligible === true
  } catch {
    return false
  }
}
