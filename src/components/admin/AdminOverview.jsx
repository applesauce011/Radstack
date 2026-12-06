import React, { useState, useMemo } from 'react'
import { KPITile, DailyBarChart, BreakdownBars } from './AdminCharts'
import { Icon } from '../ui/Icon'

const RANGES = [
  { key: 'last24h', label: '24H' },
  { key: 'last7d',  label: '7D' },
  { key: 'last30d', label: '30D' },
  { key: 'last90d', label: '90D' },
]

function RangeToggle({ range, onSetRange }) {
  return (
    <div style={{ display: 'flex', gap: '6px' }}>
      {RANGES.map(r => (
        <button
          key={r.key}
          type="button"
          onClick={() => onSetRange(r.key)}
          style={{
            padding: '6px 14px', borderRadius: 'var(--radius-sm)',
            border: `1px solid ${range === r.key ? 'var(--accent-cyan)' : 'var(--border-subtle)'}`,
            background: range === r.key ? 'var(--accent-cyan-dim)' : 'var(--bg-elevated)',
            color: range === r.key ? 'var(--accent-cyan)' : 'var(--text-muted)',
            fontSize: '12px', fontWeight: '700', cursor: 'pointer', fontFamily: 'var(--font-body)',
          }}
        >
          {r.label}
        </button>
      ))}
    </div>
  )
}

export function SectionHeading({ title, subtitle, onRefresh }) {
  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: subtitle ? '8px' : '20px' }}>
        <h1 style={{
          fontFamily: 'var(--font-display)', fontSize: '26px',
          fontWeight: '800', color: 'var(--text-primary)',
        }}>
          {title}
        </h1>
        {onRefresh && (
          <button
            onClick={onRefresh}
            style={{
              background: 'none', border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-sm)', padding: '5px 12px',
              color: 'var(--text-muted)', cursor: 'pointer', fontSize: '12px',
              fontFamily: 'var(--font-body)',
            }}
          >
            ↺ Refresh
          </button>
        )}
      </div>
      {subtitle && (
        <p style={{ color: 'var(--text-muted)', fontSize: '13px', marginBottom: '20px' }}>{subtitle}</p>
      )}
    </>
  )
}

const PLAN_LABELS = { '3month': '3-Month', '12month': '12-Month', '4year': '4-Year', lifetime: 'Lifetime' }
const PLAN_COLORS = {
  '3month': 'var(--accent-blue)', '12month': 'var(--accent-cyan)',
  '4year': 'var(--accent-emerald)', lifetime: 'var(--accent-amber)',
}
const MEDSTUDENT_COLOR = '#A78BFA'

// ── Overview: KPI tiles, 30-day signup trend, purchase-type breakdown ──

export function OverviewSection({ overview, onRefresh }) {
  const [range, setRange] = useState('last7d')
  const rangeLabel = RANGES.find(r => r.key === range)?.label

  const signups = overview.signupCounts[range]
  const resident = overview.residentCounts[range]
  const medStudent = overview.medStudentCounts[range]
  const snapshot = overview.activeSnapshot

  const breakdownSegments = useMemo(() => ([
    ...Object.keys(PLAN_LABELS).map(plan => ({
      label: PLAN_LABELS[plan], count: resident.byPlan[plan] ?? 0, color: PLAN_COLORS[plan],
    })),
    { label: 'Question Bank', count: medStudent.total, color: MEDSTUDENT_COLOR },
  ]), [resident, medStudent])

  return (
    <div style={{ marginBottom: '48px' }}>
      <SectionHeading title="Overview" onRefresh={onRefresh} />

      {/* Current snapshot — not affected by the range toggle */}
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '24px' }}>
        <KPITile label="TOTAL SIGNED-UP USERS" value={snapshot.totalUsers} color="var(--text-primary)" />
        <KPITile label="ACTIVE RESIDENT ACCESS" value={snapshot.activeResident} color="var(--accent-cyan)" />
        <KPITile label="ACTIVE QUESTION BANK" value={snapshot.activeMedStudent} color={MEDSTUDENT_COLOR} />
        <KPITile label="TOTAL ACTIVE PAYING" value={snapshot.activeEither} color="var(--accent-emerald)" sublabel="either product, right now" />
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '15px', fontWeight: '700', color: 'var(--text-secondary)' }}>
          New activity
        </h2>
        <RangeToggle range={range} onSetRange={setRange} />
      </div>

      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '28px' }}>
        <KPITile label={`NEW SIGNUPS · ${rangeLabel}`} value={signups} color="var(--accent-cyan)" />
        <KPITile
          label={`NEW RESIDENT PURCHASES · ${rangeLabel}`} value={resident.total} color="var(--accent-emerald)"
          sublabel="first-time purchases only"
        />
        <KPITile
          label={`NEW QUESTION BANK PURCHASES · ${rangeLabel}`} value={medStudent.total} color={MEDSTUDENT_COLOR}
          sublabel="includes renewals"
        />
      </div>

      <div style={{
        display: 'grid', gridTemplateColumns: 'minmax(260px, 1fr) minmax(260px, 1fr)', gap: '16px',
      }}>
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', padding: '20px' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '14px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '14px' }}>
            Signups — last 30 days
          </h3>
          <DailyBarChart data={overview.signupsByDay} />
        </div>
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', padding: '20px' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '14px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '14px' }}>
            What people are buying · {rangeLabel}
          </h3>
          <BreakdownBars segments={breakdownSegments} />
        </div>
      </div>
    </div>
  )
}

// ── Expiring Soon ───────────────────────────────────────────────

function urgencyColor(daysRemaining) {
  if (daysRemaining < 0) return 'var(--text-muted)'
  if (daysRemaining <= 3) return 'var(--accent-rose)'
  if (daysRemaining <= 14) return 'var(--accent-amber)'
  return 'var(--accent-cyan)'
}

function urgencyLabel(daysRemaining) {
  if (daysRemaining < 0) return `Lapsed ${Math.abs(daysRemaining)}d ago`
  if (daysRemaining === 0) return 'Expires today'
  return `${daysRemaining}d left`
}

export function ExpiringSoonSection({ expiringSoon, onRefresh }) {
  const [copied, setCopied] = useState(null)

  const handleCopy = async () => {
    const emails = [...new Set(expiringSoon.map(r => r.email))]
    try {
      await navigator.clipboard.writeText(emails.join('\n'))
      setCopied(emails.length)
      setTimeout(() => setCopied(null), 2500)
    } catch {
      setCopied('error')
    }
  }

  return (
    <div style={{ marginBottom: '48px' }}>
      <SectionHeading
        title="Expiring Soon"
        subtitle="Resident and question-bank access that lapsed in the last 7 days, or expires in the next 30."
        onRefresh={onRefresh}
      />

      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
        <button
          onClick={handleCopy}
          disabled={expiringSoon.length === 0}
          style={{
            padding: '8px 16px', borderRadius: 'var(--radius-md)',
            background: 'var(--accent-cyan)', border: 'none',
            color: 'var(--bg-primary)', fontSize: '13px', fontWeight: '700',
            cursor: expiringSoon.length === 0 ? 'default' : 'pointer',
            fontFamily: 'var(--font-display)',
            opacity: expiringSoon.length === 0 ? 0.5 : 1,
          }}
        >
          Copy emails ({[...new Set(expiringSoon.map(r => r.email))].length})
        </button>
        {copied === 'error' && <span style={{ fontSize: '12px', color: 'var(--accent-rose)' }}>Couldn't copy — try again.</span>}
        {typeof copied === 'number' && <span style={{ fontSize: '12px', color: 'var(--accent-emerald)' }}>Copied {copied} emails.</span>}
      </div>

      {expiringSoon.length === 0 ? (
        <div style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Nobody's expiring soon. <Icon name="party" /></div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {expiringSoon.map(row => (
            <div key={`${row.userId}-${row.type}`} style={{
              padding: '12px 16px', background: 'var(--bg-elevated)',
              border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)',
              display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap',
            }}>
              <span style={{ flex: 1, minWidth: '160px', fontSize: '14px', color: 'var(--text-primary)' }}>{row.email}</span>
              <span style={{
                padding: '2px 10px', borderRadius: '999px', fontSize: '11px', fontWeight: '700',
                background: row.type === 'resident' ? 'rgba(34,211,238,0.12)' : 'rgba(167,139,250,0.12)',
                color: row.type === 'resident' ? 'var(--accent-cyan)' : MEDSTUDENT_COLOR,
                border: `1px solid ${row.type === 'resident' ? 'rgba(34,211,238,0.3)' : 'rgba(167,139,250,0.3)'}`,
                whiteSpace: 'nowrap',
              }}>
                {row.type === 'resident' ? (PLAN_LABELS[row.label] || row.label) : 'Question Bank'}
              </span>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                {new Date(row.expiresAt).toLocaleDateString()}
              </span>
              <span style={{ fontSize: '13px', fontWeight: '700', color: urgencyColor(row.daysRemaining), whiteSpace: 'nowrap', marginLeft: 'auto' }}>
                {urgencyLabel(row.daysRemaining)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// ── Users Directory ─────────────────────────────────────────────

const FILTERS = [
  { key: 'all',            label: 'All' },
  { key: 'residentActive', label: 'Resident active' },
  { key: 'medstudentActive', label: 'Med-student active' },
  { key: 'expiringSoon',   label: 'Expiring ≤30d' },
  { key: 'anatomy',        label: 'Anatomy access' },
  { key: 'noPurchase',     label: 'No purchase' },
  { key: 'idResident',     label: 'Identifies as resident' },
  { key: 'idMedstudent',   label: 'Identifies as med student' },
]

// Nullable-safe "time ago" for the last-sign-in/seen/active columns — a
// blank table of exact dates is hard to scan for who's gone quiet, and these
// three columns exist specifically so the admin can spot that at a glance.
function formatAgo(iso) {
  if (!iso) return 'Never'
  const ms = Date.now() - new Date(iso).getTime()
  const days = Math.floor(ms / (24 * 60 * 60 * 1000))
  if (days <= 0) return 'Today'
  if (days === 1) return 'Yesterday'
  if (days < 30) return `${days}d ago`
  const months = Math.floor(days / 30)
  if (months < 12) return `${months}mo ago`
  return `${Math.floor(months / 12)}y ago`
}

const ACCOUNT_TYPE_LABELS = { resident: 'Resident', medstudent: 'Med Student' }

function AccountTypeSelect({ userId, accountType, onSetAccountType }) {
  return (
    <select
      value={accountType}
      onChange={e => onSetAccountType(userId, e.target.value)}
      style={{
        padding: '4px 8px', borderRadius: 'var(--radius-sm)',
        background: accountType === 'medstudent' ? 'rgba(167,139,250,0.12)' : 'rgba(34,211,238,0.12)',
        border: `1px solid ${accountType === 'medstudent' ? 'rgba(167,139,250,0.3)' : 'rgba(34,211,238,0.3)'}`,
        color: accountType === 'medstudent' ? '#A78BFA' : 'var(--accent-cyan)',
        fontSize: '12px', fontWeight: '600', fontFamily: 'var(--font-body)', cursor: 'pointer',
      }}
    >
      <option value="resident">Resident</option>
      <option value="medstudent">Med Student</option>
    </select>
  )
}

function isExpiringSoon(u) {
  const now = Date.now()
  const dayMs = 24 * 60 * 60 * 1000
  const check = (expiresAt) => {
    if (!expiresAt) return false
    const days = Math.ceil((new Date(expiresAt).getTime() - now) / dayMs)
    return days >= 0 && days <= 30
  }
  return check(u.resident?.expiresAt) || check(u.medStudent?.expiresAt)
}

function matchesFilter(u, filter) {
  switch (filter) {
    case 'residentActive':   return !!u.resident?.active
    case 'medstudentActive': return !!u.medStudent?.active
    case 'expiringSoon':     return isExpiringSoon(u)
    case 'anatomy':          return !!u.hasAnatomyAccess
    case 'noPurchase':       return !u.resident && !u.medStudent
    case 'idResident':       return u.accountType === 'resident'
    case 'idMedstudent':     return u.accountType === 'medstudent'
    default:                 return true
  }
}

function residentCellLabel(u) {
  if (!u.resident) return '—'
  const plan = PLAN_LABELS[u.resident.planType] || u.resident.planType || u.resident.status
  if (u.resident.status === 'lifetime') return `${plan} (lifetime)`
  const expiry = u.resident.expiresAt ? new Date(u.resident.expiresAt).toLocaleDateString() : '—'
  return `${plan} · ${u.resident.active ? `until ${expiry}` : `expired ${expiry}`}`
}

function medStudentCellLabel(u) {
  if (!u.medStudent) return '—'
  const expiry = u.medStudent.expiresAt ? new Date(u.medStudent.expiresAt).toLocaleDateString() : '—'
  return u.medStudent.active ? `until ${expiry}` : `expired ${expiry}`
}

function toCsvValue(value) {
  const s = String(value ?? '')
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
}

export function UsersDirectorySection({ users, onRefresh, onSetAccountType }) {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const [copied, setCopied] = useState(null)

  const filtered = useMemo(() => {
    const needle = search.trim().toLowerCase()
    return users
      .filter(u => matchesFilter(u, filter))
      .filter(u => !needle || u.email.toLowerCase().includes(needle))
      .sort((a, b) => new Date(b.signedUpAt) - new Date(a.signedUpAt))
  }, [users, filter, search])

  const handleCopy = async () => {
    const emails = filtered.map(u => u.email)
    try {
      await navigator.clipboard.writeText(emails.join('\n'))
      setCopied(emails.length)
      setTimeout(() => setCopied(null), 2500)
    } catch {
      setCopied('error')
    }
  }

  const handleExportCsv = () => {
    const header = [
      'Email', 'Signed up', 'Identifies as', 'Resident status', 'Resident plan', 'Resident expires',
      'Med-student status', 'Med-student expires', 'Anatomy access',
      'Last sign-in', 'Last seen', 'Last active',
    ]
    const rows = filtered.map(u => [
      u.email,
      new Date(u.signedUpAt).toISOString().slice(0, 10),
      ACCOUNT_TYPE_LABELS[u.accountType] ?? u.accountType,
      u.resident ? (u.resident.active ? 'active' : 'expired') : '',
      u.resident?.planType ?? '',
      u.resident?.expiresAt ? new Date(u.resident.expiresAt).toISOString().slice(0, 10) : '',
      u.medStudent ? (u.medStudent.active ? 'active' : 'expired') : '',
      u.medStudent?.expiresAt ? new Date(u.medStudent.expiresAt).toISOString().slice(0, 10) : '',
      u.hasAnatomyAccess ? 'yes' : '',
      u.lastSignInAt ? new Date(u.lastSignInAt).toISOString() : '',
      u.lastSeenAt ? new Date(u.lastSeenAt).toISOString() : '',
      u.lastActiveAt ? new Date(u.lastActiveAt).toISOString() : '',
    ])
    const csv = [header, ...rows].map(r => r.map(toCsvValue).join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `radstack-users-${filter}-${new Date().toISOString().slice(0, 10)}.csv`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div style={{ marginBottom: '48px' }}>
      <SectionHeading
        title={`Users Directory (${users.length})`}
        subtitle="Every signed-up account, what they own, and quick access to their emails."
        onRefresh={onRefresh}
      />

      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '14px' }}>
        {FILTERS.map(f => (
          <button
            key={f.key}
            type="button"
            onClick={() => setFilter(f.key)}
            style={{
              padding: '6px 14px', borderRadius: '999px',
              border: `1px solid ${filter === f.key ? 'var(--accent-cyan)' : 'var(--border-subtle)'}`,
              background: filter === f.key ? 'var(--accent-cyan-dim)' : 'var(--bg-elevated)',
              color: filter === f.key ? 'var(--accent-cyan)' : 'var(--text-muted)',
              fontSize: '12px', fontWeight: '600', cursor: 'pointer', fontFamily: 'var(--font-body)',
              whiteSpace: 'nowrap',
            }}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap' }}>
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search by email…"
          style={{
            flex: '1 1 220px', padding: '9px 12px', boxSizing: 'border-box',
            background: 'var(--bg-elevated)', border: '1px solid var(--border-default)',
            borderRadius: 'var(--radius-md)', color: 'var(--text-primary)',
            fontSize: '13px', fontFamily: 'var(--font-body)', outline: 'none',
          }}
        />
        <button
          onClick={handleCopy}
          disabled={filtered.length === 0}
          style={{
            padding: '9px 16px', borderRadius: 'var(--radius-md)',
            background: 'var(--accent-cyan)', border: 'none',
            color: 'var(--bg-primary)', fontSize: '13px', fontWeight: '700',
            cursor: filtered.length === 0 ? 'default' : 'pointer',
            fontFamily: 'var(--font-display)',
            opacity: filtered.length === 0 ? 0.5 : 1, whiteSpace: 'nowrap',
          }}
        >
          Copy emails ({filtered.length})
        </button>
        <button
          onClick={handleExportCsv}
          disabled={filtered.length === 0}
          style={{
            padding: '9px 16px', borderRadius: 'var(--radius-md)',
            background: 'none', border: '1px solid var(--border-subtle)',
            color: 'var(--text-secondary)', fontSize: '13px', fontWeight: '700',
            cursor: filtered.length === 0 ? 'default' : 'pointer',
            fontFamily: 'var(--font-display)',
            opacity: filtered.length === 0 ? 0.5 : 1, whiteSpace: 'nowrap',
          }}
        >
          Export CSV
        </button>
        {copied === 'error' && <span style={{ fontSize: '12px', color: 'var(--accent-rose)' }}>Couldn't copy — try again.</span>}
        {typeof copied === 'number' && <span style={{ fontSize: '12px', color: 'var(--accent-emerald)' }}>Copied {copied} emails.</span>}
      </div>

      <div style={{ overflowX: 'auto', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', minWidth: '1080px' }}>
          <thead>
            <tr style={{ background: 'var(--bg-elevated)', textAlign: 'left' }}>
              {['Email', 'Signed up', 'Identifies as', 'Resident', 'Med Student', 'Anatomy', 'Last sign-in', 'Last seen', 'Last active'].map(h => (
                <th key={h} style={{ padding: '10px 14px', color: 'var(--text-muted)', fontWeight: '600', fontSize: '12px', whiteSpace: 'nowrap' }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(u => (
              <tr key={u.id} style={{ borderTop: '1px solid var(--border-subtle)' }}>
                <td style={{ padding: '10px 14px', color: 'var(--text-primary)' }}>{u.email}</td>
                <td style={{ padding: '10px 14px', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                  {new Date(u.signedUpAt).toLocaleDateString()}
                </td>
                <td style={{ padding: '10px 14px', whiteSpace: 'nowrap' }}>
                  <AccountTypeSelect userId={u.id} accountType={u.accountType} onSetAccountType={onSetAccountType} />
                </td>
                <td style={{ padding: '10px 14px', color: u.resident?.active ? 'var(--accent-emerald)' : 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                  {residentCellLabel(u)}
                </td>
                <td style={{ padding: '10px 14px', color: u.medStudent?.active ? MEDSTUDENT_COLOR : 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                  {medStudentCellLabel(u)}
                </td>
                <td style={{ padding: '10px 14px', color: u.hasAnatomyAccess ? 'var(--accent-emerald)' : 'var(--text-muted)' }}>
                  {u.hasAnatomyAccess ? '✓' : '—'}
                </td>
                <td style={{ padding: '10px 14px', color: 'var(--text-muted)', whiteSpace: 'nowrap' }} title={u.lastSignInAt ? new Date(u.lastSignInAt).toLocaleString() : ''}>
                  {formatAgo(u.lastSignInAt)}
                </td>
                <td style={{ padding: '10px 14px', color: 'var(--text-muted)', whiteSpace: 'nowrap' }} title={u.lastSeenAt ? new Date(u.lastSeenAt).toLocaleString() : ''}>
                  {formatAgo(u.lastSeenAt)}
                </td>
                <td style={{ padding: '10px 14px', color: 'var(--text-muted)', whiteSpace: 'nowrap' }} title={u.lastActiveAt ? new Date(u.lastActiveAt).toLocaleString() : ''}>
                  {formatAgo(u.lastActiveAt)}
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={9} style={{ padding: '20px', textAlign: 'center', color: 'var(--text-muted)' }}>
                  No users match this filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
