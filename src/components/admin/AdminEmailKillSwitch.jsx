import React, { useEffect, useState } from 'react'

// Master on/off for the daily lifecycle-email cron (no-purchase nudges,
// expiry reminders, win-back) — not the welcome email or the broadcast
// below, see api/cron-lifecycle-emails.js's top comment for why.
export function AdminEmailKillSwitch({ secret }) {
  const [enabled, setEnabled] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('/api/admin-email-settings', { headers: { 'X-Admin-Secret': secret } })
      .then(res => res.json())
      .then(data => setEnabled(!!data.enabled))
      .catch(err => setError(err.message))
  }, [secret])

  const toggle = async () => {
    const next = !enabled
    if (next && !window.confirm('Turn ON the daily lifecycle emails? This will start emailing real users (no-purchase nudges, expiry reminders, win-back) on the next cron run.')) {
      return
    }
    setBusy(true)
    setError(null)
    try {
      const res = await fetch('/api/admin-email-settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Admin-Secret': secret },
        body: JSON.stringify({ enabled: next }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Failed to update.')
      setEnabled(data.enabled)
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px',
      background: 'var(--bg-card)', border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-lg)', padding: '16px 20px', marginBottom: '48px',
    }}>
      <div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: '14px', fontWeight: '700', color: 'var(--text-primary)' }}>
          Automated Lifecycle Emails
        </div>
        <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>
          Daily cron: no-purchase nudges, expiry reminders, win-back. {enabled === false && "Currently off, these aren't sending."}
        </div>
        {error && <div style={{ fontSize: '12px', color: 'var(--accent-rose)', marginTop: '4px' }}>{error}</div>}
      </div>
      <button
        onClick={toggle}
        disabled={enabled === null || busy}
        style={{
          padding: '8px 18px', borderRadius: 'var(--radius-md)',
          border: enabled ? 'none' : '1px solid var(--border-subtle)',
          background: enabled ? 'var(--accent-emerald)' : 'var(--bg-elevated)',
          color: enabled ? 'var(--bg-primary)' : 'var(--text-muted)',
          fontSize: '13px', fontWeight: '700', fontFamily: 'var(--font-display)',
          cursor: busy ? 'default' : 'pointer', whiteSpace: 'nowrap',
        }}
      >
        {enabled === null ? 'Loading…' : enabled ? 'ON' : 'OFF'}
      </button>
    </div>
  )
}
