import React, { useCallback, useEffect, useState } from 'react'

// Master on/off for the daily lifecycle-email cron (no-purchase nudges,
// expiry reminders, win-back) — not the welcome email or the broadcast
// below, see api/_lib/cronHandler.js's top comment for why.
//
// Also shows the cron's most recent run (recorded by cronHandler.js in
// app_settings.lifecycle_last_run) and a "Run now" button, so it's
// visible here whether the daily job actually fired and what it did,
// instead of only finding out from an empty email log.

const RESULT_LABELS = {
  ok: { text: 'OK', color: 'var(--accent-emerald)' },
  partial: { text: 'Some sends failed', color: 'var(--accent-amber, #f59e0b)' },
  error: { text: 'Error', color: 'var(--accent-rose)' },
  unauthorized: { text: 'Rejected (auth)', color: 'var(--accent-rose)' },
  disabled: { text: 'Skipped, switch was OFF', color: 'var(--text-muted)' },
}

const TYPE_LABELS = {
  no_purchase_nudge: 'No-purchase nudge (day 3)',
  no_purchase_nudge_2: 'No-purchase nudge (day 12)',
  expiring_14d: 'Expiring in ~2 weeks',
  expiring_3d: 'Expiring in a few days',
  expiring_today: 'Expiring today',
  winback: 'Win-back (3+ days expired)',
  inactivity_nudge: 'Inactivity nudge',
}

function LastRun({ run }) {
  if (!run) {
    return (
      <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
        No run recorded yet. The cron runs daily at 14:00 UTC; use Run now to trigger it immediately.
      </div>
    )
  }
  const label = RESULT_LABELS[run.result] || { text: run.result, color: 'var(--text-muted)' }
  const entries = run.summary ? Object.entries(run.summary) : []
  return (
    <div style={{ fontSize: '12px', color: 'var(--text-secondary, var(--text-muted))' }}>
      <div>
        Last run: {new Date(run.at).toLocaleString()} ({run.trigger === 'cron' ? 'daily cron' : 'manual'}) ·{' '}
        <span style={{ color: label.color, fontWeight: 700 }}>{label.text}</span>
      </div>
      {run.detail && <div style={{ marginTop: '4px', color: label.color }}>{run.detail}</div>}
      {entries.length > 0 && (
        <table style={{ marginTop: '8px', borderCollapse: 'collapse', width: '100%' }}>
          <thead>
            <tr style={{ color: 'var(--text-muted)', textAlign: 'left' }}>
              <th style={{ padding: '2px 8px 2px 0', fontWeight: 600 }}>Email</th>
              <th style={{ padding: '2px 8px', fontWeight: 600 }}>Eligible</th>
              <th style={{ padding: '2px 8px', fontWeight: 600 }}>Sent</th>
              <th style={{ padding: '2px 8px', fontWeight: 600 }}>Failed</th>
            </tr>
          </thead>
          <tbody>
            {entries.map(([type, s]) => (
              <tr key={type}>
                <td style={{ padding: '2px 8px 2px 0' }}>{TYPE_LABELS[type] || type}</td>
                <td style={{ padding: '2px 8px' }}>{s.candidates}</td>
                <td style={{ padding: '2px 8px' }}>{s.sent}</td>
                <td style={{ padding: '2px 8px', color: s.failed?.length ? 'var(--accent-rose)' : undefined }} title={(s.failed || []).join('\n')}>
                  {s.failed?.length || 0}{s.failed?.length ? `: ${s.failed[0]}` : ''}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export function AdminEmailKillSwitch({ secret }) {
  const [enabled, setEnabled] = useState(null)
  const [lastRun, setLastRun] = useState(null)
  const [busy, setBusy] = useState(false)
  const [running, setRunning] = useState(false)
  const [error, setError] = useState(null)

  const load = useCallback(() => {
    return fetch('/api/admin-email-settings', { headers: { 'X-Admin-Secret': secret } })
      .then(res => res.json())
      .then(data => {
        setEnabled(!!data.enabled)
        setLastRun(data.lastRun ?? null)
      })
      .catch(err => setError(err.message))
  }, [secret])

  useEffect(() => { load() }, [load])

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

  const runNow = async () => {
    if (!window.confirm('Run the lifecycle email job now? Every user currently eligible will be emailed (up to 15 per email type), exactly as the daily cron would.')) {
      return
    }
    setRunning(true)
    setError(null)
    try {
      const res = await fetch('/api/cron-lifecycle-emails', { headers: { 'X-Admin-Secret': secret } })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || `Run failed (HTTP ${res.status}).`)
    } catch (err) {
      setError(err.message)
    } finally {
      await load()
      setRunning(false)
    }
  }

  return (
    <div style={{
      background: 'var(--bg-card)', border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-lg)', padding: '16px 20px', marginBottom: '48px',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
        <div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '14px', fontWeight: '700', color: 'var(--text-primary)' }}>
            Automated Lifecycle Emails
          </div>
          <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>
            Daily cron: no-purchase nudges, expiry reminders, win-back. {enabled === false && "Currently off, these aren't sending."}
          </div>
          {error && <div style={{ fontSize: '12px', color: 'var(--accent-rose)', marginTop: '4px' }}>{error}</div>}
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={runNow}
            disabled={!enabled || running}
            title={enabled ? 'Run the job immediately' : 'Turn the switch ON first'}
            style={{
              padding: '8px 14px', borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-subtle)', background: 'var(--bg-elevated)',
              color: enabled ? 'var(--text-primary)' : 'var(--text-muted)',
              fontSize: '13px', fontWeight: '700', fontFamily: 'var(--font-display)',
              cursor: !enabled || running ? 'default' : 'pointer', whiteSpace: 'nowrap',
            }}
          >
            {running ? 'Running…' : 'Run now'}
          </button>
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
      </div>
      <div style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px solid var(--border-subtle)' }}>
        <LastRun run={lastRun} />
      </div>
    </div>
  )
}
