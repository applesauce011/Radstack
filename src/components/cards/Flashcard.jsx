import React, { useState, useRef, useEffect } from 'react'
import { useStudyStore } from '../../store/studyStore'
import { useProgressStore, CARD_STATE } from '../../store/progressStore'
import { useAuthStore } from '../../store/authStore'
import { useCoachStatus } from '../../hooks/useCoach'
import { previewDays, formatInterval, isProblem, MAX_SESSION_MISSES } from '../../utils/coach/schedule'
import { Button } from '../ui/Button'
import { Badge } from '../ui/Badge'
import { Icon } from '../ui/Icon'

// Split text into list items if it contains a list-like pattern.
// Returns array of strings, or null if no list detected.
function splitListItems(text) {
  if (!text) return null

  // Pattern 0a: Newline-separated lines starting with bullet chars (•, -, *)
  const lines = text.split(/\n/).map(l => l.trim()).filter(Boolean)
  if (lines.length >= 2 && lines.filter(l => /^[•\-\*]\s/.test(l)).length >= 2) {
    return lines.map(l => l.replace(/^[•\-\*]\s*/, ''))
  }

  // Pattern 0b: Inline bullet separator (• Item1 • Item2)
  if (text.includes('•')) {
    const parts0 = text.split('•').map(s => s.trim()).filter(Boolean)
    if (parts0.length >= 2) return parts0
  }

  // Pattern 1: (1), (2), (3) ... numbered items
  const parenNums = text.match(/\(\d+\)/g)
  if (parenNums && parenNums.length >= 2) {
    const items = text.split(/(?=\(\d+\))/).map(s => s.trim()).filter(Boolean)
    if (items.length >= 2) return items
  }

  // Pattern 2: "Label: content. Label2: content2." where labels are 1-3 capitalized words
  const LABEL = '[A-Z][A-Za-z]*(?:\\s+[A-Za-z]+){0,2}'
  const labelAtStart = new RegExp(`^${LABEL}\\s*:`)
  const splitRx = new RegExp(`\\.\\s+(?=${LABEL}\\s*:)`)
  const parts = text.split(splitRx).map(s => s.trim()).filter(Boolean)
  if (
    parts.length >= 2 &&
    labelAtStart.test(parts[0]) &&
    parts.filter(p => labelAtStart.test(p)).length >= 2
  ) return parts

  return null
}

// Image component with fallback
function CardImage({ src, alt, caption, maxHeight = '220px', maskSides }) {
  const [failed, setFailed] = useState(false)

  if (failed || !src) {
    return (
      <div style={{
        width: '100%', height: '180px', background: 'var(--bg-elevated)',
        border: '1px dashed var(--border-default)', borderRadius: 'var(--radius-md)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        color: 'var(--text-muted)', fontSize: '13px', gap: '8px',
      }}>
        <Icon name="image" size={28} />
        <span>Image unavailable</span>
        {caption && <span style={{ fontSize: '11px', textAlign: 'center', maxWidth: '200px' }}>{caption}</span>}
      </div>
    )
  }

  return (
    <div style={{ width: '100%' }}>
      <div style={{ position: 'relative', width: '100%', lineHeight: 0 }}>
        <img
          src={src}
          alt={alt}
          onError={() => setFailed(true)}
          style={{
            width: '100%', maxHeight, objectFit: 'contain',
            borderRadius: 'var(--radius-md)', display: 'block',
          }}
        />
        {maskSides?.left && (
          <div style={{
            position: 'absolute', top: 0, left: 0, bottom: 0,
            width: maskSides.left, background: '#000',
            borderRadius: 'var(--radius-md) 0 0 var(--radius-md)',
            pointerEvents: 'none',
          }} />
        )}
        {maskSides?.right && (
          <div style={{
            position: 'absolute', top: 0, right: 0, bottom: 0,
            width: maskSides.right, background: '#000',
            borderRadius: '0 var(--radius-md) var(--radius-md) 0',
            pointerEvents: 'none',
          }} />
        )}
      </div>
      {caption && (
        <p style={{
          fontSize: '11px', color: 'var(--text-muted)', textAlign: 'center',
          marginTop: '6px', fontStyle: 'italic',
        }}>{caption}</p>
      )}
    </div>
  )
}

// Shared pieces reused across question types: a stacked label+value block
// (used by 'define' and as an optional lead-in for 'compare'), and a plain
// bullet list (used wherever a type has supplementary findings).
function PartsBlock({ parts }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '14px' }}>
      {parts.map((p, i) => (
        <div key={i}>
          <div style={{
            fontSize: '11px', fontWeight: '700', letterSpacing: '0.06em',
            textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '4px',
          }}>{p.label}</div>
          {Array.isArray(p.value) ? (
            <ol style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {p.value.map((v, k) => (
                <li key={k} style={{
                  display: 'flex', gap: '8px',
                  fontFamily: 'var(--font-display)', fontSize: '17px', fontWeight: '700',
                  color: 'var(--text-primary)', lineHeight: '1.35',
                }}>
                  <span style={{ color: 'var(--accent-cyan)', flexShrink: 0 }}>{k + 1}.</span>
                  <span>{v}</span>
                </li>
              ))}
            </ol>
          ) : (
            <div style={{
              fontFamily: 'var(--font-display)', fontSize: '17px', fontWeight: '700',
              color: 'var(--text-primary)', lineHeight: '1.35',
            }}>{p.value}</div>
          )}
        </div>
      ))}
    </div>
  )
}

function FindingsList({ findings }) {
  return (
    <ul style={{ margin: '0 0 16px', paddingLeft: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '7px' }}>
      {findings.map((f, i) => (
        <li key={i} style={{ display: 'flex', gap: '8px', fontSize: '14px', lineHeight: '1.55', color: 'var(--text-primary)' }}>
          <span style={{ color: 'var(--accent-cyan)', flexShrink: 0 }}>•</span>
          <span>{f}</span>
        </li>
      ))}
    </ul>
  )
}

// Typed back-of-card renderers (one per question type). Each returns just
// the body content; the "Answer" label and pearl box are rendered once by
// the caller so every type shares the same header/footer treatment.
// Wide tables scroll sideways inside the card instead of being clipped.
// While the table is wider than the card, a "Swipe for more" hint stays
// visible (it does not vanish at the end, which made the content jump),
// and a right-edge fade shows while there is more to the right.
export function ScrollableTable({ children, fadeColor = 'var(--bg-card)' }) {
  const ref = useRef(null)
  const [overflows, setOverflows] = useState(false)
  const [moreRight, setMoreRight] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const update = () => {
      setOverflows(el.scrollWidth > el.clientWidth + 4)
      setMoreRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
    }
    update()
    el.addEventListener('scroll', update, { passive: true })
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(update) : null
    ro?.observe(el)
    return () => { el.removeEventListener('scroll', update); ro?.disconnect() }
  }, [])

  return (
    <div style={{ marginBottom: '16px' }}>
      <div style={{ position: 'relative' }}>
        <div
          ref={ref}
          className="card-table-scroll"
          style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch', overscrollBehaviorX: 'contain' }}
        >
          {children}
        </div>
        {moreRight && (
          <div aria-hidden style={{
            position: 'absolute', top: 0, right: 0, bottom: 0, width: '36px', pointerEvents: 'none',
            background: `linear-gradient(to right, transparent, ${fadeColor})`,
          }} />
        )}
      </div>
      {overflows && (
        <div style={{ marginTop: '6px', fontSize: '11px', color: 'var(--text-muted)', textAlign: 'right' }}>
          Swipe for more →
        </div>
      )}
    </div>
  )
}

export function TypedBack({ card }) {
  const b = card.back
  if (b.questionType === 'define') {
    return (
      <>
        {b.parts?.length > 0 ? (
          <PartsBlock parts={b.parts} />
        ) : (
          <p style={{
            fontFamily: 'var(--font-display)', fontSize: '19px', fontWeight: '700',
            color: 'var(--text-primary)', lineHeight: '1.35', marginBottom: '14px',
          }}>{b.answer}</p>
        )}
        {b.findings?.length > 0 && (
          <>
            <div style={{
              fontSize: '11px', fontWeight: '600', letterSpacing: '0.08em',
              textTransform: 'uppercase', color: 'var(--accent-cyan)', marginBottom: '8px',
            }}>
              Explanation
            </div>
            <FindingsList findings={b.findings} />
          </>
        )}
      </>
    )
  }
  if (b.questionType === 'findings') {
    return (
      <>
        {b.answer && (
          <p style={{ fontSize: '14.5px', color: 'var(--text-primary)', fontWeight: '500', lineHeight: '1.6', marginBottom: '10px' }}>{b.answer}</p>
        )}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '16px' }}>
        {b.terms.map((t, i) => (
          <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'baseline' }}>
              <span style={{
                fontWeight: '700', fontSize: '14px', color: 'var(--text-primary)',
                background: 'var(--bg-elevated)', border: '1px solid var(--border-default)',
                borderRadius: '8px', padding: '4px 10px', flexShrink: 0,
              }}>{t.label}</span>
              {t.clarifier && !Array.isArray(t.clarifier) && <span style={{ fontSize: '12.5px', color: 'var(--text-secondary)', lineHeight: '1.5' }}>{t.clarifier}</span>}
            </div>
            {Array.isArray(t.clarifier) && (
              <ul style={{ margin: 0, paddingLeft: '14px', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                {t.clarifier.map((c, k) => (
                  <li key={k} style={{ fontSize: '12.5px', color: 'var(--text-secondary)', lineHeight: '1.5' }}>{c}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
        </div>
        {b.findings?.length > 0 && <FindingsList findings={b.findings} />}
      </>
    )
  }
  if (b.questionType === 'compare') {
    return (
      <>
        {b.parts?.length > 0 && <PartsBlock parts={b.parts} />}
        <ScrollableTable>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
        <tbody>
          <tr>
            <th style={{ padding: '8px 10px', borderBottom: '1px solid var(--border-subtle)' }}></th>
            {b.comparisonTable.columns.map((c, i) => (
              <th key={i} style={{
                minWidth: '120px',
                textAlign: 'left', padding: '8px 10px', borderBottom: '1px solid var(--border-subtle)',
                color: 'var(--text-muted)', fontWeight: '700', textTransform: 'uppercase',
                fontSize: '10.5px', letterSpacing: '0.04em',
              }}>{c}</th>
            ))}
          </tr>
          {b.comparisonTable.rows.map((r, i) => (
            <tr key={i}>
              <td style={{ padding: '8px 10px', borderBottom: '1px solid var(--border-subtle)', color: 'var(--text-secondary)', fontWeight: '600' }}>{r.label}</td>
              {r.values.map((v, j) => (
                <td key={j} style={{ padding: '8px 10px', borderBottom: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}>
                  {Array.isArray(v) ? (
                    <ul style={{ margin: 0, paddingLeft: '14px', display: 'flex', flexDirection: 'column', gap: '3px' }}>
                      {v.map((item, k) => <li key={k}>{item}</li>)}
                    </ul>
                  ) : v}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
        </table>
        </ScrollableTable>
        {b.findings?.length > 0 && <FindingsList findings={b.findings} />}
      </>
    )
  }
  if (b.questionType === 'threshold') {
    return (
      <>
        {b.answer && (
          <p style={{ fontSize: '14.5px', color: 'var(--text-primary)', fontWeight: '500', lineHeight: '1.6', marginBottom: '10px' }}>{b.answer}</p>
        )}
        <p style={{ fontSize: '14.5px', color: 'var(--text-primary)', fontWeight: '500', lineHeight: '1.7', marginBottom: '16px' }}>
          {b.rule.pre && <>{b.rule.pre} </>}
          <span style={{
            fontWeight: '800', color: 'var(--accent-cyan)', fontVariantNumeric: 'tabular-nums',
            background: 'var(--accent-cyan-dim)', padding: '1px 7px', borderRadius: '6px', whiteSpace: 'nowrap',
          }}>{b.rule.value}</span>
          {b.rule.post && <> {b.rule.post}</>}
        </p>
      </>
    )
  }
  if (b.questionType === 'differential') {
    return (
      <ol style={{ margin: '0 0 16px', padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '11px' }}>
        {b.ranked.map((item, i) => (
          <li key={i} style={{ display: 'flex', gap: '11px', alignItems: 'flex-start' }}>
            <span style={{
              flexShrink: 0, width: '22px', height: '22px', borderRadius: '50%',
              background: 'var(--accent-cyan-dim)', color: 'var(--accent-cyan)', fontSize: '12px',
              fontWeight: '700', display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '1px',
            }}>{i + 1}</span>
            <div>
              <b style={{ fontSize: '14px', color: 'var(--text-primary)', fontWeight: '700', display: 'block', marginBottom: '2px' }}>{item.label}</b>
              {item.clarifier && <span style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: '1.5' }}>{item.clarifier}</span>}
            </div>
          </li>
        ))}
      </ol>
    )
  }
  if (b.questionType === 'imageId') {
    return (
      <p style={{
        fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: '700',
        color: 'var(--text-primary)', lineHeight: '1.3', textAlign: 'center', margin: '6px 0 16px',
      }}>{b.answer}</p>
    )
  }
  return null
}

// Card Front
function ProblemBadge({ lapses }) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: '5px',
      fontSize: '11px', fontWeight: '700', letterSpacing: '0.02em',
      color: 'var(--accent-rose)', background: 'var(--accent-rose-dim)',
      border: '1px solid rgba(244,63,94,0.25)', borderRadius: '999px',
      padding: '3px 10px', textTransform: 'none',
    }}>
      <Icon name="warning" size={12} /> Problem card · Missed {lapses} times
    </span>
  )
}

function CardFront({ card, onFlip, problemLapses }) {
  return (
    <div
      className="card-face card-front-face card-scroll"
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border-default)',
        display: 'flex', flexDirection: 'column',
        overflowY: 'auto',
        padding: '28px',
        cursor: 'pointer',
      }}
      onClick={onFlip}
    >
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        gap: '8px', flexWrap: 'wrap', marginBottom: '16px',
      }}>
        <div style={{
          fontSize: '11px', fontWeight: '600', letterSpacing: '0.08em',
          textTransform: 'uppercase', color: 'var(--text-muted)',
        }}>
          Tap to reveal
        </div>
        {problemLapses != null && <ProblemBadge lapses={problemLapses} />}
      </div>

      {card.front.image && (
        <div style={{ marginBottom: '20px' }}>
          <CardImage {...card.front.image} maxHeight="240px" />
        </div>
      )}

      <p style={{
        fontSize: '17px', fontWeight: '500', lineHeight: '1.55',
        color: 'var(--text-primary)', flex: 1,
        fontFamily: 'var(--font-body)',
      }}>
        {card.front.question}
      </p>

      <div style={{
        marginTop: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center',
        gap: '6px', color: 'var(--text-muted)', fontSize: '13px',
      }}>
        <span>Click or tap to flip</span>
        <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      </div>
    </div>
  )
}

// Card Back
// Left to right = A / S / D, worst to best (same order as Differential Sprint).
const RATING_BUTTONS = [
  { state: CARD_STATE.MISSED,  label: 'Missed',  key: 'A', icon: 'x',           color: 'var(--accent-rose)',    dim: 'var(--accent-rose-dim)' },
  { state: CARD_STATE.PARTIAL, label: 'Partial', key: 'S', icon: 'half-circle', color: 'var(--accent-amber)',   dim: 'var(--accent-amber-dim)' },
  { state: CARD_STATE.GOT_IT,  label: 'Got it',  key: 'D', icon: 'check',       color: 'var(--accent-emerald)', dim: 'var(--accent-emerald-dim)' },
]

// The answer scrolls in its own area; the rating buttons sit in a bar
// pinned to the bottom of the card, so they are in the same place on
// every card and never cover text. A fade at the bottom of the answer
// area shows while more text is below.
function CardBack({ card, onFlip, cardState, onRate, previews }) {
  const scrollRef = useRef(null)
  const contentRef = useRef(null)
  const [moreBelow, setMoreBelow] = useState(false)

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    el.scrollTop = 0
    const update = () => setMoreBelow(el.scrollTop + el.clientHeight < el.scrollHeight - 4)
    update()
    el.addEventListener('scroll', update, { passive: true })
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(update) : null
    ro?.observe(el)
    if (contentRef.current) ro?.observe(contentRef.current)
    return () => { el.removeEventListener('scroll', update); ro?.disconnect() }
  }, [card.id])

  return (
    <div
      className="card-face card-back card-back-face"
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border-default)',
        display: 'flex', flexDirection: 'column',
      }}
    >
      <div style={{ position: 'relative', flex: 1, minHeight: 0 }}>
      <div
        ref={scrollRef}
        className="card-back-body card-scroll"
        style={{ height: '100%', overflowY: 'auto', padding: '28px 28px 12px' }}
      >
      <div ref={contentRef}>
      {/* Answer */}
      <div style={{
        fontSize: '11px', fontWeight: '600', letterSpacing: '0.08em',
        textTransform: 'uppercase', color: 'var(--accent-cyan)', marginBottom: '12px',
      }}>
        Answer
      </div>

      {card.back.questionType ? (
        <>
          <TypedBack card={card} />
          {card.back.pearl && (
            <div style={{
              background: 'linear-gradient(135deg, rgba(34,211,238,0.08), rgba(59,130,246,0.08))',
              border: '1px solid var(--accent-cyan-dim)',
              borderRadius: 'var(--radius-md)', padding: '14px 16px',
              marginBottom: '16px',
              display: 'flex', gap: '10px', alignItems: 'flex-start',
            }}>
              <Icon name="bulb" size={18} color="var(--accent-amber)" style={{ marginTop: '1px' }} />
              <p style={{ fontSize: '14px', lineHeight: '1.55', color: 'var(--text-primary)', fontWeight: '500' }}>
                {card.back.pearl}
              </p>
            </div>
          )}
        </>
      ) : (
        <>
          {(() => {
            const items = splitListItems(card.back.answer)
            if (items) return (
              <ul style={{ marginBottom: '16px', paddingLeft: '0', listStyle: 'none' }}>
                {items.map((item, i) => (
                  <li key={i} style={{ display: 'flex', gap: '8px', margin: i > 0 ? '6px 0 0' : '0' }}>
                    <span style={{
                      fontFamily: 'var(--font-display)', fontSize: '18px',
                      fontWeight: '700', color: 'var(--accent-cyan)', flexShrink: 0,
                    }}>•</span>
                    <span style={{
                      fontFamily: 'var(--font-display)', fontSize: '18px',
                      fontWeight: '700', color: 'var(--text-primary)', lineHeight: '1.35',
                    }}>{item}</span>
                  </li>
                ))}
              </ul>
            )
            return (
              <h2 style={{
                fontFamily: 'var(--font-display)', fontSize: '22px',
                fontWeight: '700', color: 'var(--text-primary)', marginBottom: '16px',
                lineHeight: '1.3',
              }}>{card.back.answer}</h2>
            )
          })()}

          {/* Back images */}
          {card.back.images?.length > 0 && (
            <div style={{
              display: 'grid',
              gridTemplateColumns: card.back.images.length > 1 ? '1fr 1fr' : '1fr',
              gap: '8px', marginBottom: '16px',
            }}>
              {card.back.images.map((img, i) => (
                <CardImage key={i} {...img} maxHeight="160px" />
              ))}
            </div>
          )}

          {/* Differentials */}
          {card.back.differentials?.length > 0 && (
            <div style={{ marginBottom: '16px' }}>
              <div style={{
                fontSize: '11px', fontWeight: '600', letterSpacing: '0.06em',
                textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '8px',
              }}>
                Differential Diagnosis
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {card.back.differentials.map((d, i) => (
                  <div key={i} style={{
                    display: 'flex', alignItems: 'center', gap: '8px',
                    padding: '8px 12px',
                    background: 'var(--bg-elevated)', borderRadius: 'var(--radius-sm)',
                    fontSize: '14px', color: 'var(--text-primary)',
                  }}>
                    <span style={{
                      width: '20px', height: '20px', borderRadius: '50%',
                      background: 'var(--accent-cyan-dim)', color: 'var(--accent-cyan)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '11px', fontWeight: '700', flexShrink: 0,
                    }}>{i + 1}</span>
                    {d.dx}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Explanation */}
          {(() => {
            const items = splitListItems(card.back.explanation)
            if (items) return (
              <ul style={{ marginBottom: '16px', paddingLeft: '0', listStyle: 'none' }}>
                {items.map((item, i) => (
                  <li key={i} style={{
                    fontSize: '14px', lineHeight: '1.65', color: 'var(--text-secondary)',
                    margin: i > 0 ? '6px 0 0' : '0',
                    display: 'flex', gap: '8px',
                  }}>
                    <span style={{ color: 'var(--accent-cyan)', flexShrink: 0, marginTop: '2px' }}>•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )
            return (
              <p style={{ fontSize: '14px', lineHeight: '1.65', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                {card.back.explanation}
              </p>
            )
          })()}

          {/* Key Fact lightbulb */}
          <div style={{
            background: 'linear-gradient(135deg, rgba(34,211,238,0.08), rgba(59,130,246,0.08))',
            border: '1px solid var(--accent-cyan-dim)',
            borderRadius: 'var(--radius-md)', padding: '14px 16px',
            marginBottom: '16px',
            display: 'flex', gap: '10px', alignItems: 'flex-start',
          }}>
            <Icon name="bulb" size={18} color="var(--accent-amber)" style={{ marginTop: '1px' }} />
            <p style={{ fontSize: '14px', lineHeight: '1.55', color: 'var(--text-primary)', fontWeight: '500' }}>
              {card.back.keyFact}
            </p>
          </div>
        </>
      )}

      {/* Radiopaedia link */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '4px', alignItems: 'center' }}>
        {card.back.radiopaediaUrl && (
          <a
            href={card.back.radiopaediaUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={e => e.stopPropagation()}
            style={{
              marginLeft: 'auto', fontSize: '12px', color: 'var(--accent-cyan)',
              display: 'flex', alignItems: 'center', gap: '4px',
              fontWeight: '500',
            }}
          >
            <span>Radiopaedia</span>
            <svg width="10" height="10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        )}
      </div>
      </div>
      </div>
      {moreBelow && (
        <div aria-hidden style={{
          position: 'absolute', left: 0, right: '8px', bottom: 0, height: '40px', pointerEvents: 'none',
          background: 'linear-gradient(to bottom, transparent, var(--bg-card))',
        }} />
      )}
      </div>

      {/* Rating buttons: pinned to the bottom of the card */}
      <div className="card-back-footer" style={{
        flexShrink: 0, padding: '14px 28px 20px',
        borderTop: '1px solid var(--border-subtle)',
      }}>
      <div className="rating-row" style={{ display: 'flex', gap: '8px' }}>
        {RATING_BUTTONS.map(b => {
          const active = cardState === b.state
          return (
            <button
              key={b.state}
              onClick={(e) => { e.stopPropagation(); onRate(b.state) }}
              className="rating-btn"
              style={{
                flex: 1, minWidth: 0, padding: previews ? '8px 6px' : '10px 6px', borderRadius: 'var(--radius-md)',
                border: `2px solid ${active ? b.color : 'var(--border-default)'}`,
                background: active ? b.dim : 'var(--bg-elevated)',
                color: active ? b.color : 'var(--text-secondary)',
                cursor: 'pointer', fontSize: '13px', fontWeight: '600',
                fontFamily: 'var(--font-body)', transition: 'all var(--transition)',
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '2px',
              }}
            >
              <span className="rating-label" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <Icon name={b.icon} size={14} color={b.color} /> {b.label}
                <span className="rating-key" style={{ fontSize: '11px', opacity: 0.6 }}>({b.key})</span>
              </span>
              {previews && (
                <span style={{ fontSize: '11px', fontWeight: '500', color: 'var(--text-muted)' }}>
                  {previews[b.state]}
                </span>
              )}
            </button>
          )
        })}
        <button
          onClick={(e) => { e.stopPropagation(); onFlip() }}
          className="rating-flip-btn"
          title="Flip back"
          style={{
            flexShrink: 0, padding: '10px 14px', borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-default)', background: 'var(--bg-elevated)',
            color: 'var(--text-muted)', cursor: 'pointer', fontSize: '13px',
            fontFamily: 'var(--font-body)', transition: 'all var(--transition)',
          }}
        >
          ↩
        </button>
      </div>
      </div>
    </div>
  )
}

// Main Flashcard
export function Flashcard({ card }) {
  const { isFlipped, flip, rate, repeatMissed, missCounts } = useStudyStore()
  const cardState = useProgressStore(s => s.progress[card.id] ?? CARD_STATE.UNSEEN)
  const getMemory = useProgressStore(s => s.getMemory)
  useProgressStore(s => s.memory[card.id]) // re-render when this card's memory changes
  const { isAuthenticated } = useAuthStore()
  const { flashcardsOn, ctx } = useCoachStatus()

  // Study Coach: next-review time under each button, and the
  // problem-card label. Coach (Premium) only.
  let previews = null
  let problemLapses = null
  if (flashcardsOn && isAuthenticated) {
    const mem = getMemory(card.id)
    const days = previewDays(card.id, mem, ctx)
    const willRepeat = repeatMissed && (missCounts[card.id] ?? 0) + 1 < MAX_SESSION_MISSES
    previews = {
      [CARD_STATE.MISSED]:  willRepeat ? 'again soon' : formatInterval(days[CARD_STATE.MISSED]),
      [CARD_STATE.PARTIAL]: formatInterval(days[CARD_STATE.PARTIAL]),
      [CARD_STATE.GOT_IT]:  formatInterval(days[CARD_STATE.GOT_IT]),
    }
    if (isProblem(mem)) problemLapses = mem.lapses
  }

  // Every rating goes through studyStore.rate — the same path as the
  // A/S/D keys in StudyPage.jsx. A repeat rating of an already-rated card
  // still counts toward "Cards Done Today".
  // The card's height comes from .card-stage in index.css (sized to the
  // window, so the pinned rating bar stays on screen).
  return (
    <div
      className="perspective card-stage"
      style={{ width: '100%', position: 'relative' }}
    >
      <div className={`card-inner ${isFlipped ? 'flipped' : ''}`}>
        <CardFront card={card} onFlip={flip} problemLapses={problemLapses} />
        <CardBack card={card} onFlip={flip} cardState={cardState} onRate={rate} previews={previews} />
      </div>
    </div>
  )
}
