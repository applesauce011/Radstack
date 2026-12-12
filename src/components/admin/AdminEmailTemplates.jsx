import React, { useState } from 'react'
import { SectionHeading } from './AdminOverview'

// ─────────────────────────────────────────────────────────────
// Short, copy-paste-ready email templates for one-off outreach.
// Not wired to any send mechanism, just clipboard copy, so the admin
// pastes the subject/body into whatever email client they're using and
// fills in the [bracketed] placeholders by hand per recipient.
// ─────────────────────────────────────────────────────────────

const TEMPLATES = [
  {
    id: 'checkin-2week',
    title: 'New Signup Check-in (1–2 Weeks)',
    subject: "How's it going so far?",
    body: `Hi [First Name],

You signed up for RadiologyStack a little while back, just wanted to check in. How's it going so far?

If there's anything that would make studying easier, or anything that's confusing or missing, I'd genuinely love to hear it. Just hit reply.

Thanks for giving it a shot.

The RadiologyStack Team`,
  },
  {
    id: 'checkin-1month',
    title: '1-Month Check-in',
    subject: "One month in, how's RadiologyStack working for you?",
    body: `Hi [First Name],

You've been using RadiologyStack for about a month now. How's it fitting into your study routine?

If anything's been frustrating, missing, or could be better, I'd really appreciate hearing about it. I read every reply.

Thanks for sticking with it.

The RadiologyStack Team`,
  },
  {
    id: 'expiring-soon',
    title: 'Expiring Soon',
    subject: 'Your RadiologyStack access expires soon',
    body: `Hi [First Name],

Just a heads up, your RadiologyStack access expires on [Expiry Date].

If you've found it useful, you can renew anytime at radiologystack.com/pricing to keep your progress and decks unlocked.

Let me know if you have any questions.

The RadiologyStack Team`,
  },
  {
    id: 'refer-a-friend',
    title: 'Refer a Friend (30% Off)',
    subject: 'Know someone studying for the Core? Give them 30% off',
    body: `Hi [First Name],

If you know a resident or med student who could use RadiologyStack, here's a code for 30% off their first purchase: [COUPON CODE]

No strings attached, just thought it might help someone out.

Thanks for being part of this.

The RadiologyStack Team`,
  },
  {
    id: 'winback-expired',
    title: 'Account Expired (20% Off Win-back)',
    subject: 'Come back to RadiologyStack, 20% off',
    body: `Hi [First Name],

Noticed your RadiologyStack access expired. A lot has been added since, and I'd love to have you back.

Use code RENEW_20_9090 for 20% off if you want to pick up where you left off: radiologystack.com/pricing

The RadiologyStack Team`,
  },
]

function CopyButton({ getText, label }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(getText())
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <button
      onClick={handleCopy}
      style={{
        padding: '6px 14px', borderRadius: 'var(--radius-md)',
        background: copied ? 'var(--accent-emerald)' : 'var(--accent-cyan)', border: 'none',
        color: 'var(--bg-primary)', fontSize: '12px', fontWeight: '700',
        cursor: 'pointer', fontFamily: 'var(--font-display)', whiteSpace: 'nowrap',
      }}
    >
      {copied ? 'Copied ✓' : label}
    </button>
  )
}

function TemplateCard({ template }) {
  return (
    <div style={{
      background: 'var(--bg-card)', border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-lg)', padding: '20px',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', marginBottom: '14px', flexWrap: 'wrap' }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '15px', fontWeight: '700', color: 'var(--text-primary)' }}>
          {template.title}
        </h3>
        <CopyButton
          label="Copy Subject + Body"
          getText={() => `Subject: ${template.subject}\n\n${template.body}`}
        />
      </div>

      <div style={{ marginBottom: '10px' }}>
        <div style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '4px' }}>SUBJECT</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <div style={{ fontSize: '14px', color: 'var(--text-primary)', fontWeight: '600' }}>{template.subject}</div>
          <CopyButton label="Copy" getText={() => template.subject} />
        </div>
      </div>

      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
          <div style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)' }}>BODY</div>
          <CopyButton label="Copy" getText={() => template.body} />
        </div>
        <div style={{
          fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.6',
          whiteSpace: 'pre-wrap', background: 'var(--bg-elevated)',
          border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)',
          padding: '14px',
        }}>
          {template.body}
        </div>
      </div>
    </div>
  )
}

export function EmailTemplatesSection() {
  return (
    <div style={{ marginBottom: '48px' }}>
      <SectionHeading
        title="Email Templates"
        subtitle="Copy-paste starting points for one-off outreach. Fill in the [bracketed] placeholders per recipient before sending."
      />
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {TEMPLATES.map(t => (
          <TemplateCard key={t.id} template={t} />
        ))}
      </div>
    </div>
  )
}
