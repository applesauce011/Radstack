import React, { useState } from 'react'
import { SectionHeading } from './AdminOverview'

const TYPE_LABELS = {
  welcome: 'Welcome',
  no_purchase_nudge: 'No-purchase nudge (day 3)',
  no_purchase_nudge_2: 'No-purchase nudge (day 12)',
  expiring_14d: 'Expiring — 2 weeks',
  expiring_3d: 'Expiring — few days',
  expiring_today: 'Expiring — today',
  winback: 'Win-back',
}

function typeLabel(type) {
  if (TYPE_LABELS[type]) return TYPE_LABELS[type]
  if (type.startsWith('broadcast_')) return `Broadcast (${type.slice('broadcast_'.length)})`
  return type
}

export function AdminEmailLog({ secret }) {
  const [entries, setEntries] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [filter, setFilter] = useState('')

  const load = async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch('/api/admin-email-log', { headers: { 'X-Admin-Secret': secret } })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error || 'Failed to load email log')
      setEntries(json.entries)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const filtered = entries?.filter(e =>
    !filter || e.email.toLowerCase().includes(filter.toLowerCase()) || typeLabel(e.type).toLowerCase().includes(filter.toLowerCase())
  )

  return (
    <div style={{ marginBottom: '48px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
        <SectionHeading
          title="Email Log"
          subtitle={`Every automated or broadcast email actually sent, newest first${entries ? ` (${entries.length} shown, 500 max)` : ''}.`}
        />
        <button
          onClick={load}
          disabled={loading}
          style={{
            background: 'none', border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-sm)', padding: '5px 12px',
            color: 'var(--text-muted)', cursor: loading ? 'default' : 'pointer', fontSize: '12px',
            fontFamily: 'var(--font-body)', marginBottom: '14px',
          }}
        >
          {loading ? 'Loading…' : entries ? '↺ Refresh' : 'Load'}
        </button>
      </div>

      {error && (
        <div style={{ color: 'var(--accent-rose)', fontSize: '14px', marginBottom: '16px' }}>{error}</div>
      )}

      {entries && (
        <>
          <input
            value={filter}
            onChange={e => setFilter(e.target.value)}
            placeholder="Filter by email or type…"
            style={{
              width: '100%', padding: '9px 12px', boxSizing: 'border-box', marginBottom: '14px',
              background: 'var(--bg-elevated)', border: '1px solid var(--border-default)',
              borderRadius: 'var(--radius-md)', color: 'var(--text-primary)',
              fontSize: '13px', fontFamily: 'var(--font-body)', outline: 'none',
            }}
          />

          {filtered.length === 0 && (
            <div style={{ color: 'var(--text-muted)', fontSize: '14px' }}>No matching emails.</div>
          )}

          <div style={{
            border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)',
            overflow: 'hidden', maxHeight: '480px', overflowY: 'auto',
          }}>
            {filtered.map((e, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px',
                padding: '10px 16px', fontSize: '13px',
                background: i % 2 === 0 ? 'var(--bg-card)' : 'var(--bg-elevated)',
                borderBottom: '1px solid var(--border-subtle)',
              }}>
                <span style={{ color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', flex: '1 1 auto' }}>
                  {e.email}
                </span>
                <span style={{
                  color: 'var(--accent-cyan)', fontSize: '12px', fontWeight: '600',
                  whiteSpace: 'nowrap', flex: '0 0 auto',
                }}>
                  {typeLabel(e.type)}
                </span>
                <span style={{ color: 'var(--text-muted)', fontSize: '12px', whiteSpace: 'nowrap', flex: '0 0 auto' }}>
                  {new Date(e.sentAt).toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
