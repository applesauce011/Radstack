import React, { useState } from 'react'
import { Navbar } from '../../components/layout/Navbar'
import { usePageMeta } from '../../hooks/usePageMeta'
import { JsonLd } from '../../components/seo/JsonLd'
import { MEDSTUDENT_CHEAT_SHEETS } from '../../data/medstudents/cheatSheets'
import { CheatSheetCard } from '../../components/medstudents/cheatSheets/CheatSheetCard'
import { LIBRARY_DISCLAIMER_SHORT } from '../../data/library/disclaimer'
import { Icon } from '../../components/ui/Icon'

export function MedStudentCheatSheetsPage() {
  const [activeId, setActiveId] = useState(MEDSTUDENT_CHEAT_SHEETS[0]?.id)
  const active = MEDSTUDENT_CHEAT_SHEETS.find(s => s.id === activeId) ?? MEDSTUDENT_CHEAT_SHEETS[0]
  const totalCards = MEDSTUDENT_CHEAT_SHEETS.reduce((sum, s) => sum + s.cards.length, 0)

  usePageMeta({
    title: 'Radiology Cheat Sheets for Med Students | RadiologyStack',
    description: 'Free high-yield, must-know quick-reference sheets for the wards: physics, safety, anatomy landmarks, ordering, and pre-rotation prep, condensed for 30-second review.',
    canonical: 'https://radiologystack.com/medstudents/cheat-sheets',
    keywords: 'radiology cheat sheet, medical student radiology quick reference, high yield radiology facts, radiology clerkship cheat sheet',
  })

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'RadiologyStack', item: 'https://radiologystack.com/' },
          { '@type': 'ListItem', position: 2, name: 'For Medical Students', item: 'https://radiologystack.com/medstudents' },
          { '@type': 'ListItem', position: 3, name: 'Cheat Sheets', item: 'https://radiologystack.com/medstudents/cheat-sheets' },
        ],
      }} />
      <Navbar />

      <section style={{ maxWidth: '900px', margin: '0 auto', padding: '48px 24px 16px' }}>
        <h1 style={{
          fontFamily: 'var(--font-display)', fontSize: 'clamp(26px, 4vw, 36px)',
          fontWeight: '800', color: 'var(--text-primary)', letterSpacing: '-0.02em',
          marginBottom: '10px',
        }}>
          <Icon name="clipboard" size="0.9em" color="var(--accent-amber)" style={{ marginRight: '10px' }} />Cheat Sheets
        </h1>
        <p style={{ fontSize: '15px', color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '6px' }}>
          {totalCards} free high-yield cards across {MEDSTUDENT_CHEAT_SHEETS.length} topic areas. Quick enough to check between patients.
        </p>
        <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '24px' }}>
          {LIBRARY_DISCLAIMER_SHORT}
        </p>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '28px' }}>
          {MEDSTUDENT_CHEAT_SHEETS.map(sheet => {
            const isActive = sheet.id === active?.id
            return (
              <button
                key={sheet.id}
                type="button"
                onClick={() => setActiveId(sheet.id)}
                style={{
                  padding: '8px 16px', borderRadius: '999px',
                  border: `2px solid ${isActive ? 'var(--accent-amber)' : 'var(--border-default)'}`,
                  background: isActive ? 'var(--accent-amber-dim)' : 'var(--bg-elevated)',
                  color: isActive ? 'var(--accent-amber)' : 'var(--text-secondary)',
                  cursor: 'pointer', fontSize: '13px', fontWeight: '600',
                  fontFamily: 'var(--font-body)', transition: 'all var(--transition)',
                }}
              >
                <Icon name={sheet.icon} style={{ marginRight: '6px' }} />{sheet.title}
              </button>
            )
          })}
        </div>
      </section>

      {active && (
        <section style={{ maxWidth: '900px', margin: '0 auto', padding: '0 24px 80px' }}>
          <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '20px' }}>
            {active.dek}
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '14px' }}>
            {active.cards.map((card, i) => (
              <CheatSheetCard key={i} card={card} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
