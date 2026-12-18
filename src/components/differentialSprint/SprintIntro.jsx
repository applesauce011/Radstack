import React from 'react'
import { AnswerContent } from './AnswerRevealPanel'
import { SampleDetails } from '../ui/SampleDetails'

// Public explainer + worked examples under the Sprint setup form. Without it
// the page is just a form, with almost nothing for Google to index.
//
// `samples` must come from the free preview set: answers end up in the HTML.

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

export function SprintIntro({ samples, examplePrompts = [], questionCount, subspecialtyCount }) {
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

      <section style={{ marginTop: '40px' }}>
        <h2 style={headingStyle}>Sample differential diagnosis questions</h2>
        <p style={{ ...textStyle, marginBottom: '16px' }}>
          Two worked examples from the free preview. The other free questions are waiting in the sprint.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {samples.map((q, i) => (
            <SampleDetails key={q.id} question={q.prompt} color="#8B5CF6" defaultOpen={i === 0}>
              <AnswerContent question={q} />
            </SampleDetails>
          ))}
        </div>
      </section>

      {examplePrompts.length > 0 && (
        <section style={{ marginTop: '40px' }}>
          <h2 style={headingStyle}>More example prompts</h2>
          <p style={{ ...textStyle, marginBottom: '12px' }}>
            A mix from the full bank. In a sprint, each one reveals the expected differential, the must-not-miss diagnoses and the key discriminators.
          </p>
          <ul style={{ ...textStyle, margin: 0, paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {examplePrompts.map(p => <li key={p}>{p}</li>)}
          </ul>
        </section>
      )}
    </>
  )
}
