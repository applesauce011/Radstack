import React from 'react'
import { TypedBack } from './Flashcard'
import { Icon } from '../ui/Icon'

// ============================================================
// SampleCards
//
// Shows a few real question/answer cards from a deck's FREE section right on
// the public deck page. Without it, every /decks/* page is nearly the same
// text (tabs, counters, locked section names), which Google tends to crawl
// and then leave out of its index.
//
// Pass free-section cards only: the answers end up in the page's HTML, so
// anything given to this component is public.
// ============================================================

const SAMPLE_COUNT = 5

export function SampleCards({ cards, sectionLabel, subspecialtyLabel, color }) {
  // Image cards need the full flashcard layout, so keep to text-only ones.
  const samples = cards
    .filter(c => c.back.questionType && !c.front.image && !c.front.images?.length && !c.back.images?.length)
    .slice(0, SAMPLE_COUNT)
  if (samples.length === 0) return null

  return (
    <section style={{ marginTop: '40px' }}>
      <h2 style={{
        fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: '800',
        color: 'var(--text-primary)', letterSpacing: '-0.02em', marginBottom: '6px',
      }}>
        Sample {subspecialtyLabel} flashcards
      </h2>
      <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.5', marginBottom: '16px' }}>
        Real cards from the free {sectionLabel} section. Try to answer before you open each one.
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {samples.map((card, i) => (
          <details
            key={card.id}
            open={i === 0}
            style={{
              background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-md)', padding: '16px 20px',
            }}
          >
            <summary style={{ cursor: 'pointer', color }}>
              <h3 style={{
                display: 'inline', fontSize: '15px', fontWeight: '600', lineHeight: '1.5',
                color: 'var(--text-primary)', fontFamily: 'var(--font-body)',
              }}>
                {card.front.question}
              </h3>
            </summary>
            <div style={{ marginTop: '16px' }}>
              <TypedBack card={card} />
              {card.back.pearl && (
                <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                  <Icon name="bulb" size={18} color="var(--accent-amber)" style={{ marginTop: '1px', flexShrink: 0 }} />
                  <p style={{ fontSize: '14px', lineHeight: '1.55', color: 'var(--text-primary)', fontWeight: '500', margin: 0 }}>
                    {card.back.pearl}
                  </p>
                </div>
              )}
            </div>
          </details>
        ))}
      </div>
    </section>
  )
}
