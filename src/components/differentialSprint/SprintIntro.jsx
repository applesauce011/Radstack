import React, { useState } from 'react'
import { AnswerContent } from './AnswerRevealPanel'
import { TryOneCard } from '../cards/TryOneCard'

// Public content for signed-out visitors on /differentials:
//  - SprintExamples: worked examples as a tap-to-flip card near the top.
//  - SprintIntro: how it works + example prompts, under the setup.
// Without them the page is just a form, with almost nothing for Google
// to index.
//
// `samples` must come from the free preview set: answers end up in the HTML.

export function SprintExamples({ samples }) {
  const [active, setActive] = useState(0)
  if (!samples.length) return null
  return (
    <div style={{ maxWidth: '640px', margin: '4px 0 16px' }}>
      {/* Every example stays in the HTML; only the active one is shown. */}
      {samples.map((q, i) => (
        <div key={q.id} style={{ display: i === active ? 'block' : 'none' }}>
          <TryOneCard
            question={q.prompt}
            counter={samples.length > 1 ? `Example ${i + 1} of ${samples.length}` : null}
            answerLabel="Differential"
            frontHint="Tap to see the differential"
            style={{ margin: 0 }}
          >
            <AnswerContent question={q} />
          </TryOneCard>
        </div>
      ))}
      {samples.length > 1 && (
        <button
          type="button"
          onClick={() => setActive(i => (i + 1) % samples.length)}
          style={{
            display: 'block', marginLeft: 'auto', marginTop: '6px', padding: '6px 2px',
            background: 'none', border: 'none', cursor: 'pointer',
            fontFamily: 'var(--font-body)', fontSize: '13px', fontWeight: '600', color: '#A78BFA',
          }}
        >
          Next example →
        </button>
      )}
    </div>
  )
}

const headingStyle = {
  fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: '800',
  color: 'var(--text-primary)', letterSpacing: '-0.02em', marginBottom: '6px',
}
const textStyle = { fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.6' }

const STEPS = [
  ['Read the prompt.', 'Each question gives you an imaging pattern or finding, like the ones you face on the Core Exam.'],
  ['Build your differential.', 'Say it out loud or type it in before you look.'],
  ['Reveal the answer.', 'Compare your list with the expected differential, the must-not-miss diagnoses, the key discriminators and a board pearl.'],
  ['Rate yourself.', 'Mark it Got it, Partial or Missed, then retry the ones you missed at the end.'],
]

export function SprintIntro({ examplePrompts = [], questionCount, subspecialtyCount }) {
  return (
    <>
      <section style={{ marginTop: '40px' }}>
        <h2 style={headingStyle}>How Differential Sprint works</h2>
        <p style={{ ...textStyle, marginBottom: '12px' }}>
          The full bank has {questionCount} differential diagnosis questions across {subspecialtyCount} radiology subspecialties.
          A sprint can mix all of them or stick to the subspecialties you choose.
        </p>
        <ol style={{ ...textStyle, margin: 0, paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {STEPS.map(([title, body]) => (
            <li key={title}>
              <strong style={{ color: 'var(--text-primary)' }}>{title}</strong> {body}
            </li>
          ))}
        </ol>
      </section>

      {examplePrompts.length > 0 && (
        <section style={{ marginTop: '40px' }}>
          <h2 style={headingStyle}>More differential diagnosis questions</h2>
          <p style={{ ...textStyle, marginBottom: '12px' }}>
            A mix from the full bank.
          </p>
          <ul style={{ ...textStyle, margin: 0, paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {examplePrompts.map(p => <li key={p}>{p}</li>)}
          </ul>
        </section>
      )}
    </>
  )
}
