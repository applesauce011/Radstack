import React, { useState } from 'react'
import { SectionHeading } from './AdminOverview'

const inputStyle = {
  width: '100%', padding: '10px 12px', borderRadius: 'var(--radius-md)',
  background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)',
  color: 'var(--text-primary)', fontSize: '14px', fontFamily: 'inherit',
}

export function AdminBroadcastEmail({ secret }) {
  const [subject, setSubject] = useState('')
  const [body, setBody] = useState('')
  const [audience, setAudience] = useState('active_residents')
  const [sending, setSending] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)

  const handleSend = async () => {
    if (!subject.trim() || !body.trim()) return
    const audienceLabel = audience === 'active_residents' ? 'everyone with active access' : 'every signed-up user'
    if (!window.confirm(`Send this email to ${audienceLabel}? This can't be undone.`)) return

    setSending(true)
    setError(null)
    setResult(null)
    try {
      const res = await fetch('/api/admin-broadcast-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Admin-Secret': secret },
        body: JSON.stringify({ subject, body, audience }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Send failed.')
      setResult(data)
      setSubject('')
      setBody('')
    } catch (err) {
      setError(err.message)
    } finally {
      setSending(false)
    }
  }

  return (
    <div style={{ marginBottom: '48px' }}>
      <SectionHeading
        title="Feature Announcement"
        subtitle="Send a one-off email to your users, e.g. announcing something new. Uses the same layout, signoff and unsubscribe footer as the automated emails."
      />
      <div style={{
        background: 'var(--bg-card)', border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-lg)', padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px',
      }}>
        <div>
          <div style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '6px' }}>SUBJECT</div>
          <input style={inputStyle} value={subject} onChange={e => setSubject(e.target.value)} placeholder="We just added Study Coach" />
        </div>
        <div>
          <div style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '6px' }}>
            BODY (one paragraph per line, "Hi [Name]," and the signoff are added automatically)
          </div>
          <textarea
            style={{ ...inputStyle, minHeight: '140px', resize: 'vertical', lineHeight: '1.6' }}
            value={body}
            onChange={e => setBody(e.target.value)}
            placeholder={'We just shipped Study Coach, a personalized daily study plan.\n\nCheck it out next time you log in.'}
          />
        </div>
        <div>
          <div style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '6px' }}>SEND TO</div>
          <select style={inputStyle} value={audience} onChange={e => setAudience(e.target.value)}>
            <option value="active_residents">Everyone with active access</option>
            <option value="all_users">Every signed-up user (incl. expired/never purchased)</option>
          </select>
        </div>

        {error && <div style={{ color: 'var(--accent-rose)', fontSize: '13px' }}>{error}</div>}
        {result && (
          <div style={{ color: 'var(--accent-emerald)', fontSize: '13px' }}>
            Sent to {result.sent} of {result.totalRecipients} recipients{result.failed > 0 ? ` (${result.failed} failed)` : ''}.
          </div>
        )}

        <button
          onClick={handleSend}
          disabled={sending || !subject.trim() || !body.trim()}
          style={{
            alignSelf: 'flex-start', padding: '10px 20px', borderRadius: 'var(--radius-md)',
            background: sending ? 'var(--bg-elevated)' : 'var(--accent-cyan)', border: 'none',
            color: sending ? 'var(--text-muted)' : 'var(--bg-primary)', fontSize: '13px', fontWeight: '700',
            cursor: sending ? 'default' : 'pointer', fontFamily: 'var(--font-display)',
          }}
        >
          {sending ? 'Sending…' : 'Send Broadcast'}
        </button>
      </div>
    </div>
  )
}
