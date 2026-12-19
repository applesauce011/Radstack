import React from 'react'
import { TypedBack } from './Flashcard'
import { Icon } from '../ui/Icon'
import { SampleDetails } from '../ui/SampleDetails'

// ============================================================
// SampleCards
//
// Shows a few real question/answer cards from a deck's FREE section right on
// the public flashcard page. Without it, every /flashcards/* page is nearly the same
// text (tabs, counters, locked section names), which Google tends to crawl
// and then leave out of its index.
//
// Pass free-section cards only: the answers end up in the page's HTML, so
// anything given to this component is public.
// ============================================================

const SAMPLE_COUNT = 8

// Cards that can be shown outside the study screen. Image cards need the
// full flashcard layout, so keep to text-only ones.
export function sampleCardsFrom(cards) {
  return cards.filter(c => c.back.questionType && !c.front.image && !c.front.images?.length && !c.back.images?.length)
}

// The answer side of a card: the typed answer plus its pearl.
export function CardAnswer({ card }) {
  return (
    <>
      <TypedBack card={card} />
      {card.back.pearl && (
        <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
          <Icon name="bulb" size={18} color="var(--accent-amber)" style={{ marginTop: '1px', flexShrink: 0 }} />
          <p style={{ fontSize: '14px', lineHeight: '1.55', color: 'var(--text-primary)', fontWeight: '500', margin: 0 }}>
            {card.back.pearl}
          </p>
        </div>
      )}
    </>
  )
}

// skip: how many cards to leave out from the start (the one already shown
// at the top of the page).
export function SampleCards({ cards, sectionLabel, color, skip = 0 }) {
  const samples = sampleCardsFrom(cards).slice(skip, skip + SAMPLE_COUNT)
  if (samples.length === 0) return null

  return (
    <section style={{ marginTop: '40px' }}>
      <h2 style={{
        fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: '800',
        color: 'var(--text-primary)', letterSpacing: '-0.02em', marginBottom: '6px',
      }}>
        More cards to try
      </h2>
      <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.5', marginBottom: '16px' }}>
        From the free {sectionLabel} section. Try to answer before you open each one.
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {samples.map((card, i) => (
          <SampleDetails key={card.id} question={card.front.question} color={color} defaultOpen={skip === 0 && i === 0}>
            <CardAnswer card={card} />
          </SampleDetails>
        ))}
      </div>
    </section>
  )
}
