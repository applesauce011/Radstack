import React, { useState } from 'react'
import { Navbar } from '../../components/layout/Navbar'
import { usePageMeta } from '../../hooks/usePageMeta'
import { JsonLd } from '../../components/seo/JsonLd'
import { howToReadSheet } from '../../data/medstudents/cheatSheets'
import { LIBRARY_DISCLAIMER_SHORT } from '../../data/library/disclaimer'
import { Icon } from '../../components/ui/Icon'

function StepDetailList({ items }) {
  return (
    <ul style={{ margin: 0, paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
      {items.map((item, i) => (
        typeof item === 'string' ? (
          <li key={i} style={{ fontSize: '13px', lineHeight: '1.6', color: 'var(--text-secondary)' }}>{item}</li>
        ) : (
          <li key={i} style={{ fontSize: '13px', lineHeight: '1.6', color: 'var(--text-secondary)' }}>
            {item.text}
            <ul style={{ margin: '4px 0 0', paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {item.items.map((sub, j) => (
                <li key={j} style={{ fontSize: '13px', lineHeight: '1.6', color: 'var(--text-secondary)' }}>{sub}</li>
              ))}
            </ul>
          </li>
        )
      ))}
    </ul>
  )
}

function ModalityTable({ table }) {
  return (
    <div>
      {table.title && (
        <div style={{ fontSize: '12px', fontWeight: '700', color: 'var(--accent-amber)', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
          {table.title}
        </div>
      )}
      <div style={{ overflowX: 'auto', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: 'var(--bg-elevated)' }}>
              {table.columns.map((col, c) => (
                <th key={c} style={{ textAlign: 'left', fontSize: '12px', fontWeight: '700', color: 'var(--text-primary)', padding: '8px 12px', borderBottom: '1px solid var(--border-subtle)' }}>
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, r) => (
              <tr key={r} style={{ borderTop: r > 0 ? '1px solid var(--border-subtle)' : 'none' }}>
                {row.map((cell, c) => (
                  <td key={c} style={{
                    fontSize: '13px', lineHeight: '1.5', padding: '8px 12px', verticalAlign: 'top',
                    color: c === 0 ? 'var(--accent-amber)' : 'var(--text-secondary)',
                    fontWeight: c === 0 ? '700' : '400', whiteSpace: c === 0 ? 'nowrap' : 'normal',
                  }}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function ModalityContent({ modality }) {
  return (
    <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-xl)', padding: '28px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
        <Icon name={modality.icon} size={22} color="var(--accent-amber)" />
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: '800', color: 'var(--text-primary)', margin: 0 }}>
          {modality.label}
        </h2>
        {modality.mnemonic && (
          <span style={{
            fontSize: '12px', fontWeight: '700', color: 'var(--accent-amber)',
            background: 'var(--accent-amber-dim)', padding: '3px 10px', borderRadius: '999px',
          }}>
            {modality.mnemonic}
          </span>
        )}
      </div>

      <p style={{ fontSize: '15px', lineHeight: '1.7', color: 'var(--text-secondary)', marginBottom: '20px' }}>
        {modality.intro}
      </p>

      {modality.tables && modality.tables.length > 0 && (
        <div style={{ marginBottom: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {modality.tables.map((table, i) => (
            <ModalityTable key={i} table={table} />
          ))}
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {modality.steps.map((step, i) => (
          <div key={i} style={{ display: 'flex', gap: '12px' }}>
            <div style={{
              flexShrink: 0, width: '26px', height: '26px', borderRadius: '50%',
              background: 'var(--accent-amber-dim)', color: 'var(--accent-amber)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '12px', fontWeight: '800', fontFamily: 'var(--font-display)',
            }}>
              {i + 1}
            </div>
            <div>
              <div style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '3px' }}>
                {step.title}
              </div>
              {Array.isArray(step.detail) ? (
                <StepDetailList items={step.detail} />
              ) : (
                <div style={{ fontSize: '13px', lineHeight: '1.6', color: 'var(--text-secondary)' }}>
                  {step.detail}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {modality.pearls && modality.pearls.length > 0 && (
        <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {modality.pearls.map((pearl, i) => (
            <div key={i} style={{
              display: 'flex', gap: '8px', padding: '10px 14px', borderRadius: 'var(--radius-md)',
              background: 'var(--accent-emerald-dim)', border: '1px solid rgba(16,185,129,0.25)',
            }}>
              <Icon name="star" size={15} color="var(--accent-emerald)" style={{ marginTop: '3px' }} />
              <span style={{ fontSize: '13px', lineHeight: '1.6', color: 'var(--text-primary)' }}>{pearl}</span>
            </div>
          ))}
        </div>
      )}

      {modality.blindSpots && modality.blindSpots.length > 0 && (
        <div style={{
          marginTop: '20px', padding: '14px', borderRadius: 'var(--radius-md)',
          background: 'var(--accent-rose-dim)', border: '1px solid rgba(244,63,94,0.25)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', fontWeight: '700', color: 'var(--accent-rose)', marginBottom: '8px' }}>
            <Icon name="eye" size={15} />
            <span>Blind spots</span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {modality.blindSpots.map((spot, i) => (
              <span key={i} style={{
                fontSize: '12px', fontWeight: '600', color: 'var(--text-primary)',
                background: 'var(--bg-elevated)', border: '1px solid var(--border-default)',
                padding: '4px 10px', borderRadius: '999px',
              }}>
                {spot}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

// Its own top-level nav destination rather than a tab inside Cheat Sheets —
// the site owner wanted this specific "how do I even start reading this
// study" content to be a glance away from anywhere in the med-student
// section, not one of several sheets a visitor has to click through to.
// Uses the same pill-tab switcher pattern as the Cheat Sheets page, one
// modality at a time, since the earlier dense small-box grid version was
// hard to read.
export function MedStudentHowToReadPage() {
  const [activeId, setActiveId] = useState(howToReadSheet.modalities[0]?.id)
  const active = howToReadSheet.modalities.find(m => m.id === activeId) ?? howToReadSheet.modalities[0]

  usePageMeta({
    title: 'How to Read a Study — Chest X-ray, CT, MSK & Spine | RadiologyStack',
    description: 'A systematic search pattern for chest X-ray, abdominal X-ray, CT head/chest/abdomen-pelvis, MSK X-ray, and spine imaging. Free for medical students.',
    canonical: 'https://radiologystack.com/medstudents/how-to-read',
    keywords: 'how to read a chest x-ray, how to read a CT scan, radiology search pattern, ABCDE chest x-ray, systematic approach radiology',
  })

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'RadiologyStack', item: 'https://radiologystack.com/' },
          { '@type': 'ListItem', position: 2, name: 'For Medical Students', item: 'https://radiologystack.com/medstudents' },
          { '@type': 'ListItem', position: 3, name: 'How to Read a Study', item: 'https://radiologystack.com/medstudents/how-to-read' },
        ],
      }} />
      <Navbar />

      <section style={{ maxWidth: '760px', margin: '0 auto', padding: '48px 24px 16px' }}>
        <h1 style={{
          fontFamily: 'var(--font-display)', fontSize: 'clamp(26px, 4vw, 36px)',
          fontWeight: '800', color: 'var(--text-primary)', letterSpacing: '-0.02em',
          marginBottom: '10px',
        }}>
          <Icon name={howToReadSheet.icon} size="0.9em" color="var(--accent-amber)" style={{ marginRight: '10px' }} />{howToReadSheet.title}
        </h1>
        <p style={{ fontSize: '15px', color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '6px' }}>
          {howToReadSheet.dek}
        </p>
        <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '24px' }}>
          {LIBRARY_DISCLAIMER_SHORT}
        </p>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '28px' }}>
          {howToReadSheet.modalities.map(m => {
            const isActive = m.id === active?.id
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setActiveId(m.id)}
                style={{
                  padding: '8px 16px', borderRadius: '999px',
                  border: `2px solid ${isActive ? 'var(--accent-amber)' : 'var(--border-default)'}`,
                  background: isActive ? 'var(--accent-amber-dim)' : 'var(--bg-elevated)',
                  color: isActive ? 'var(--accent-amber)' : 'var(--text-secondary)',
                  cursor: 'pointer', fontSize: '13px', fontWeight: '600',
                  fontFamily: 'var(--font-body)', transition: 'all var(--transition)',
                }}
              >
                <Icon name={m.icon} style={{ marginRight: '6px' }} />{m.label}
              </button>
            )
          })}
        </div>
      </section>

      {active && (
        <section style={{ maxWidth: '760px', margin: '0 auto', padding: '0 24px 80px' }}>
          <ModalityContent modality={active} />
        </section>
      )}
    </div>
  )
}
