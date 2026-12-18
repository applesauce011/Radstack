import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import { SUBSPECIALTIES, getPremiumCardCount } from '../data/index'
import { LAST_UPDATED } from '../data/config'
import { PLANS } from '../data/plans'
import { Navbar } from '../components/layout/Navbar'
import { usePageMeta } from '../hooks/usePageMeta'
import { startCheckout, storePendingPlan } from '../utils/checkout'
import { trackEvent } from '../utils/analytics'
import { Icon } from '../components/ui/Icon'
import { LinkButton } from '../components/ui/LinkButton'
import { FLASHCARDS_PATH, DIFFERENTIALS_PATH, flashcardsPath, cheatSheetPath } from '../data/routes'
import { JsonLd } from '../components/seo/JsonLd'

// "1,700+" rather than "1701+": rounded down so it stays true as cards
// are added or retired.
const CARD_COUNT_ROUNDED = `${(Math.floor(getPremiumCardCount() / 100) * 100).toLocaleString('en-US')}+`

// Homepage-only structured data (it used to sit in index.html, which put
// it on every page of the site). No rating: Google only accepts ratings
// that come from reviews shown on the page.
const SOFTWARE_APPLICATION_JSONLD = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'RadiologyStack',
  applicationCategory: 'EducationalApplication',
  operatingSystem: 'Web, iOS, Android',
  url: 'https://radiologystack.com',
  description: 'A radiology Core Exam study platform covering 12 subspecialties for the ABR Core Exam and Canadian Royal College (FRCPC) boards: high-yield flashcards, Differential Sprint differential diagnosis practice, Cheat Sheets for daily review, and a Study Coach that plans daily reviews around your exam date.',
  featureList: [
    `${CARD_COUNT_ROUNDED} high-yield radiology flashcards across 12 subspecialties`,
    'Differential Sprint: rapid Core-style differential diagnosis practice',
    'Cheat Sheets: compact daily-review sheets with quiz mode and starred-only filtering',
    'Progress tracking and personal study stats',
    'Study Coach: spaced-repetition daily review plan timed to your exam date',
    'Radiopaedia links on most cards',
    'Group access for residency programs',
  ],
  screenshot: 'https://radiologystack.com/og-image.png',
  offers: PLANS.map(plan => ({
    '@type': 'Offer',
    name: `${plan.label} Access`,
    price: plan.price.replace('$', '') + '.00',
    priceCurrency: 'USD',
    description: plan.features[0],
  })),
  educationalLevel: 'PostSecondary',
  audience: {
    '@type': 'EducationalAudience',
    educationalRole: 'student',
    audienceType: 'Radiology residents, medical students, diagnostic radiology fellows',
  },
  inLanguage: 'en',
}

function StatPill({ value, label }) {
  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{
        fontFamily: 'var(--font-display)', fontSize: '32px',
        fontWeight: '800', color: 'var(--accent-cyan)',
        letterSpacing: '-0.03em',
      }}>{value}</div>
      <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '2px' }}>{label}</div>
    </div>
  )
}

function SubspecialtyPill({ sub }) {
  return (
    <LinkButton to={flashcardsPath(sub.id)} style={{
      display: 'flex', alignItems: 'center', gap: '8px',
      padding: '8px 16px', borderRadius: '999px',
      background: sub.colorDim,
      border: `1px solid ${sub.color}30`,
      fontSize: '14px', fontWeight: '500', color: sub.color,
      whiteSpace: 'nowrap',
    }}>
      <Icon name={sub.icon} size={16} />
      {sub.label}
    </LinkButton>
  )
}

function PricingSection({ isAuthenticated, navigate }) {
  const [loadingPlanId, setLoadingPlanId] = useState(null)
  const [error, setError] = useState(null)

  const handleSelectPlan = async (plan) => {
    setError(null)
    trackEvent('pricing_plan_clicked', { plan_type: plan.id, price: plan.price, source: 'landing' })

    if (!isAuthenticated) {
      storePendingPlan(plan.id)
      navigate('/register')
      return
    }

    setLoadingPlanId(plan.id)
    try {
      await startCheckout(plan)
    } catch (err) {
      console.error('[landing] checkout error:', err)
      if (err.message === 'Please sign in to continue.') {
        navigate('/login')
      } else {
        setError(err.message || 'Something went wrong. Please try again.')
      }
      setLoadingPlanId(null)
    }
  }

  return (
    <section style={{ maxWidth: '860px', margin: '0 auto', padding: '0 24px 80px' }}>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h2 style={{
          fontFamily: 'var(--font-display)', fontSize: 'clamp(24px, 4vw, 36px)',
          fontWeight: '800', color: 'var(--text-primary)', letterSpacing: '-0.02em',
          marginBottom: '12px',
        }}>
          Simple, one-time pricing
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '15px' }}>
          No subscriptions. No auto-renewal. Pay once, study at your own pace.
        </p>
      </div>

      <div style={{
        display: 'flex', gap: '16px', flexWrap: 'wrap',
        justifyContent: 'center', alignItems: 'stretch',
        marginBottom: '28px',
      }}>
        {PLANS.map(plan => (
          <div
            key={plan.id}
            style={{
              flex: 1, minWidth: '220px', maxWidth: '280px',
              padding: '28px 24px',
              background: plan.highlight
                ? 'linear-gradient(135deg, rgba(34,211,238,0.07), rgba(59,130,246,0.07))'
                : 'var(--bg-card)',
              border: `1px solid ${plan.highlight ? 'rgba(34,211,238,0.35)' : 'var(--border-subtle)'}`,
              borderRadius: 'var(--radius-xl)',
              display: 'flex', flexDirection: 'column',
              position: 'relative',
            }}
          >
            {plan.badge && (
              <div style={{
                position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)',
                background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-blue))',
                color: '#fff', fontSize: '10px', fontWeight: '700', letterSpacing: '0.06em',
                textTransform: 'uppercase', padding: '3px 12px', borderRadius: '999px',
                whiteSpace: 'nowrap',
              }}>{plan.badge}</div>
            )}
            <div style={{
              fontSize: '15px', fontWeight: '700', color: 'var(--text-primary)',
              fontFamily: 'var(--font-display)', marginBottom: '8px',
            }}>{plan.label}</div>
            <div style={{ marginBottom: '20px' }}>
              <span style={{
                fontSize: '36px', fontWeight: '800',
                color: plan.highlight ? 'var(--accent-cyan)' : 'var(--text-primary)',
                fontFamily: 'var(--font-display)', letterSpacing: '-0.03em',
              }}>{plan.price}</span>
              <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                <span style={{ whiteSpace: 'nowrap' }}>{plan.period}</span>
                {plan.perDay && <> · <span style={{ fontSize: '12px', whiteSpace: 'nowrap' }}>{plan.perDay}</span></>}
              </div>
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 24px', flex: 1 }}>
              {plan.features.map(f => (
                <li key={f} style={{
                  display: 'flex', gap: '8px', fontSize: '13px',
                  color: 'var(--text-secondary)', marginBottom: '8px',
                }}>
                  <span style={{ color: 'var(--accent-cyan)', flexShrink: 0 }}>✓</span>
                  {f}
                </li>
              ))}
            </ul>
            <button
              onClick={() => handleSelectPlan(plan)}
              disabled={loadingPlanId === plan.id}
              style={{
                width: '100%', padding: '11px',
                background: plan.highlight ? 'var(--accent-cyan)' : 'var(--bg-elevated)',
                border: plan.highlight ? 'none' : '1px solid var(--border-default)',
                color: plan.highlight ? 'var(--bg-primary)' : 'var(--text-primary)',
                borderRadius: 'var(--radius-md)', fontSize: '14px', fontWeight: '700',
                cursor: loadingPlanId === plan.id ? 'wait' : 'pointer',
                fontFamily: 'var(--font-display)',
                opacity: loadingPlanId === plan.id ? 0.6 : 1,
              }}
            >
              {loadingPlanId === plan.id ? 'Redirecting…' : 'Get Access →'}
            </button>
          </div>
        ))}
      </div>

      {error && (
        <div style={{
          textAlign: 'center', fontSize: '13px', color: 'var(--accent-rose)',
          marginBottom: '16px',
        }}>
          {error}
        </div>
      )}

      <div style={{ textAlign: 'center', fontSize: '13px', color: 'var(--text-muted)' }}>
        ✓ Secure payment via Stripe &nbsp;·&nbsp; ✓ No auto-renewal &nbsp;·&nbsp; ✓ Free preview always available
      </div>
    </section>
  )
}

export function LandingPage() {
  const navigate = useNavigate()
  const { isAuthenticated } = useAuthStore()

  usePageMeta({
    title: 'Radiology Core Exam Flashcards & Board Prep | RadiologyStack',
    description: `Radiology Core Exam prep for residents: ${CARD_COUNT_ROUNDED} high-yield flashcards, differential diagnosis practice and cheat sheets. Built for the ABR Core and FRCPC boards.`,
    canonical: 'https://radiologystack.com/',
  })

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
      <JsonLd data={SOFTWARE_APPLICATION_JSONLD} />
      <Navbar />

      {/* Hero */}
      <section style={{
        maxWidth: '900px', margin: '0 auto', padding: '80px 24px 60px',
        textAlign: 'center',
      }}>
        {/* Badge */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '8px',
          padding: '6px 16px', borderRadius: '999px',
          background: 'var(--accent-cyan-dim)', border: '1px solid rgba(34,211,238,0.25)',
          fontSize: '12px', fontWeight: '600', letterSpacing: '0.06em',
          textTransform: 'uppercase', color: 'var(--accent-cyan)',
          marginBottom: '28px',
        }}>
          <Icon name="grad-cap" size={15} style={{ marginRight: '6px' }} /> ABR Core · Royal College Prep
        </div>

        <h1 style={{
          fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 6vw, 64px)',
          fontWeight: '800', lineHeight: '1.1', letterSpacing: '-0.03em',
          color: 'var(--text-primary)', marginBottom: '20px',
        }}>
          The radiology study platform<br />
          <span style={{
            background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-blue))',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          }}>built for the <span style={{ whiteSpace: 'nowrap' }}>Core Exam</span></span>
        </h1>

        <p style={{
          fontSize: '18px', color: 'var(--text-secondary)', lineHeight: '1.65',
          maxWidth: '520px', margin: '0 auto 24px',
        }}>
          Everything you need to pass the ABR Core Exam and your Royal College (FRCPC) boards.
        </p>

        <div style={{
          display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap',
          marginBottom: '40px',
        }}>
          {[
            { icon: 'cards', label: 'Flashcards', color: 'var(--accent-cyan)' },
            { icon: 'bolt', label: 'Differential Sprint', color: '#8B5CF6' },
            { icon: 'clipboard', label: 'Cheat Sheets', color: '#10B981' },
            { icon: 'compass', label: 'Study Coach', color: 'var(--accent-amber)' },
          ].map(f => (
            <div key={f.label} style={{
              display: 'flex', alignItems: 'center', gap: '7px',
              padding: '8px 14px', borderRadius: '999px',
              background: 'var(--bg-card)', border: '1px solid var(--border-subtle)',
              fontSize: '13px', fontWeight: '600', color: 'var(--text-primary)',
              whiteSpace: 'nowrap',
            }}>
              <Icon name={f.icon} size={15} color={f.color} />
              {f.label}
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <LinkButton
            to={isAuthenticated ? '/dashboard' : FLASHCARDS_PATH}
            style={{
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              padding: '14px 32px', borderRadius: 'var(--radius-md)',
              background: 'var(--accent-cyan)', border: 'none',
              color: 'var(--bg-primary)', fontSize: '16px', fontWeight: '700',
              cursor: 'pointer', fontFamily: 'var(--font-display)',
              letterSpacing: '-0.01em',
              boxShadow: '0 0 24px rgba(34,211,238,0.3)',
              transition: 'all var(--transition)',
            }}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-1px)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
          >
            {isAuthenticated ? 'Go to Dashboard →' : 'Try Free →'}
          </LinkButton>
          <LinkButton
            to="/pricing"
            style={{
              padding: '14px 32px', borderRadius: 'var(--radius-md)',
              background: 'var(--bg-elevated)', border: '1px solid var(--border-default)',
              color: 'var(--text-primary)', fontSize: '16px', fontWeight: '600',
              cursor: 'pointer', fontFamily: 'var(--font-body)',
              transition: 'all var(--transition)',
            }}
          >
            View Pricing
          </LinkButton>
        </div>

        {/* Stats */}
        <div style={{
          display: 'flex', gap: '48px', justifyContent: 'center',
          marginTop: '60px', flexWrap: 'wrap',
        }}>
          <StatPill value={SUBSPECIALTIES.length} label="Subspecialties" />
          <StatPill value={getPremiumCardCount() + '+'} label="Flashcards" />
          <StatPill value="2" label="Exams covered" />
        </div>

        <p style={{
          marginTop: '20px', marginBottom: 0,
          fontSize: '12px', color: 'var(--text-muted)',
          opacity: 0.75,
        }}>
          Updated regularly to reflect the latest literature and clinical accuracy · Last updated: {LAST_UPDATED}
        </p>

      </section>

      {/* Subspecialties row */}
      <section style={{ padding: '0 24px 60px', overflow: 'hidden' }}>
        <div style={{
          display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap',
          maxWidth: '800px', margin: '0 auto',
        }}>
          {SUBSPECIALTIES.map(sub => (
            <SubspecialtyPill key={sub.id} sub={sub} />
          ))}
        </div>
      </section>

      {/* See it in action — real screenshots/recordings of the app */}
      <section style={{ maxWidth: '1040px', margin: '0 auto', padding: '0 24px 80px' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h2 style={{
            fontFamily: 'var(--font-display)', fontSize: 'clamp(22px, 4vw, 32px)',
            fontWeight: '800', color: 'var(--text-primary)', letterSpacing: '-0.02em',
            marginBottom: '12px',
          }}>
            Your personal study coach
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '15px', maxWidth: '520px', margin: '0 auto' }}>
            Real screens from the real app.
          </p>
        </div>

        <div style={{
          borderRadius: 'var(--radius-xl)', overflow: 'hidden',
          border: '1px solid var(--border-default)', marginBottom: '20px',
          boxShadow: '0 12px 40px rgba(0,0,0,0.35)',
        }}>
          <img
            src="/images/marketing/dashboard-demo.webp"
            alt="Dashboard with Study Coach: today's plan, cards due, and a 7-day activity timeline"
            style={{ width: '100%', display: 'block' }}
          />
        </div>
        <p style={{ textAlign: 'center', fontSize: '13px', color: 'var(--text-muted)', marginBottom: '32px' }}>
          Your daily plan: what's due, a Differential Sprint, and your week at a glance.
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '20px',
        }}>
          {[
            {
              src: '/images/marketing/flashcards-demo.gif',
              title: 'Flashcards',
              desc: 'Flip a card, rate it Missed, Partial, or Got it.',
            },
            {
              src: '/images/marketing/cheatsheet-demo.gif',
              title: 'Cheat Sheets',
              desc: 'Quick reference to the high-yield facts you need to know for every subspecialty.',
            },
            {
              src: '/images/marketing/sprint-demo.gif',
              title: 'Differential Sprint',
              desc: 'Type a differential, reveal the answer, self-grade.',
            },
          ].map(item => (
            <div key={item.title} style={{
              background: 'var(--bg-card)', border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-lg)', overflow: 'hidden',
            }}>
              <div style={{ aspectRatio: '1.4', overflow: 'hidden' }}>
                <img
                  src={item.src}
                  alt={`${item.title} in RadiologyStack`}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top', display: 'block' }}
                />
              </div>
              <div style={{ padding: '16px 18px' }}>
                <h3 style={{
                  fontFamily: 'var(--font-display)', fontSize: '15px',
                  fontWeight: '700', color: 'var(--text-primary)', marginBottom: '4px',
                }}>{item.title}</h3>
                <p style={{ fontSize: '13px', lineHeight: '1.55', color: 'var(--text-muted)' }}>
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Comprehensive Overview */}
      <section style={{ maxWidth: '960px', margin: '0 auto', padding: '0 24px 80px' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h2 style={{
            fontFamily: 'var(--font-display)', fontSize: 'clamp(22px, 4vw, 32px)',
            fontWeight: '800', color: 'var(--text-primary)', letterSpacing: '-0.02em',
            marginBottom: '12px',
          }}>
            Everything the exams test
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '15px', maxWidth: '520px', margin: '0 auto' }}>
            Built specifically for the ABR Core Exam and Royal College (FRCPC) boards. Every card is mapped to high-yield exam objectives.
          </p>
        </div>

        {/* Exam badges */}
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '48px' }}>
          {[
            {
              label: 'Royal College FRCPC',
              desc: 'Aligned with the Royal College Diagnostic Radiology objectives. Covers all 12 subspecialties tested on the written and oral exams.',
              color: '#8B5CF6',
              colorDim: 'rgba(139,92,246,0.1)',
              icon: 'maple',
            },
            {
              label: 'ABR Core & Certifying',
              desc: 'Covers ABR Core Exam physics, anatomy, and clinical content, plus high-yield topics for the Certifying Exam.',
              color: '#3B82F6',
              colorDim: 'rgba(59,130,246,0.1)',
              icon: 'eagle',
            },
          ].map(e => (
            <div key={e.label} style={{
              flex: 1, minWidth: '260px', maxWidth: '400px',
              padding: '28px 24px',
              background: e.colorDim,
              border: `1px solid ${e.color}30`,
              borderRadius: 'var(--radius-xl)',
            }}>
              <div style={{ marginBottom: '10px', color: e.color }}><Icon name={e.icon} size={28} /></div>
              <div style={{
                fontSize: '15px', fontWeight: '700',
                color: e.color, fontFamily: 'var(--font-display)', marginBottom: '10px',
              }}>{e.label}</div>
              <p style={{ fontSize: '14px', lineHeight: '1.65', color: 'var(--text-secondary)' }}>
                {e.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Feature grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '16px',
        }}>
          {[
            {
              icon: 'bulb',
              title: 'High-yield key facts',
              desc: 'Each card surfaces the single most testable fact: exactly what you need to know for the Core.',
            },
            {
              icon: 'bolt',
              title: 'Differential Sprint',
              desc: 'Rapid, Core-style prompts tailored to mimic real exam thinking, sharpening differential diagnosis instincts, not just recall.',
            },
            {
              icon: 'bar-chart',
              title: 'Track your progress',
              desc: 'Rate cards Got it, Partial or Missed. Study only what you need. Never lose your progress.',
            },
            {
              icon: 'compass',
              title: 'Study Coach',
              desc: "Rate each card Got it, Partial or Missed. The coach brings back what you're forgetting and spaces out what you know, all timed to your exam date.",
            },
            {
              icon: 'mobile',
              title: 'Works everywhere',
              desc: 'Optimized for laptop, iPad, and iPhone. Study on rounds, at home, or on the go.',
            },
            {
              icon: 'link',
              title: 'Radiopaedia linked',
              desc: 'Every card links to the relevant Radiopaedia article for deeper reading.',
            },
          ].map(f => (
            <div key={f.title} style={{
              padding: '24px', background: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)',
            }}>
              <div style={{ marginBottom: '12px', color: 'var(--accent-cyan)' }}><Icon name={f.icon} size={28} /></div>
              <h3 style={{
                fontFamily: 'var(--font-display)', fontSize: '16px',
                fontWeight: '700', color: 'var(--text-primary)', marginBottom: '8px',
              }}>{f.title}</h3>
              <p style={{ fontSize: '14px', lineHeight: '1.6', color: 'var(--text-muted)' }}>
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ maxWidth: '480px', margin: '0 auto', padding: '0 24px 60px' }}>
        <p style={{
          textAlign: 'center', fontSize: '13px', color: 'var(--text-muted)',
          letterSpacing: '0.01em', marginBottom: '24px',
        }}>
          What residents are saying
        </p>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '16px',
        }}>
          {[
            {
              quote: 'I was struggling to keep up with MSK and neuro. RadiologyStack\'s high-yield cards helped me focus on what actually shows up on the boards.',
              initials: 'N.M.',
              role: 'Radiology Resident',
              location: 'Toronto, Canada',
            },
          ].map(t => (
            <div key={t.initials} style={{
              padding: '24px', background: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)',
              display: 'flex', flexDirection: 'column', gap: '16px',
            }}>
              <p style={{
                fontSize: '14px', lineHeight: '1.65', color: 'var(--text-secondary)',
                fontStyle: 'italic', margin: 0, flex: 1,
              }}>
                "{t.quote}"
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '36px', height: '36px', borderRadius: '50%',
                  background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-blue))',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '12px', fontWeight: '700', color: 'var(--bg-primary)',
                  flexShrink: 0,
                }}>
                  {t.initials}
                </div>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-primary)' }}>
                    {t.role}
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                    {t.location}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Start free preview — two paths, above pricing so visitors try
          before they're asked to pay */}
      {!isAuthenticated && (
        <section style={{ maxWidth: '860px', margin: '0 auto', padding: '0 24px 80px' }}>
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <h2 style={{
              fontFamily: 'var(--font-display)', fontSize: 'clamp(24px, 4vw, 34px)',
              fontWeight: '800', color: 'var(--text-primary)', letterSpacing: '-0.02em',
              marginBottom: '10px',
            }}>
              Start with a free preview
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '15px' }}>
              No account required. Pick a mode and try it right now.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
            <div style={{
              flex: 1, minWidth: '260px', padding: '32px 28px',
              background: 'var(--bg-card)', border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-xl)', textAlign: 'center',
            }}>
              <div style={{ marginBottom: '14px', color: 'var(--accent-cyan)' }}><Icon name="cards" size={40} strokeWidth={1.35} /></div>
              <h3 style={{
                fontFamily: 'var(--font-display)', fontSize: '18px',
                fontWeight: '800', color: 'var(--text-primary)', marginBottom: '8px',
              }}>
                Flashcards
              </h3>
              <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: '1.6', marginBottom: '20px' }}>
                Try a free section from every subspecialty: {getPremiumCardCount()}+ cards total once unlocked.
              </p>
              <LinkButton
                to={FLASHCARDS_PATH}
                style={{
                  width: '100%', padding: '12px', borderRadius: 'var(--radius-md)',
                  background: 'var(--accent-cyan)', border: 'none',
                  color: 'var(--bg-primary)', fontSize: '14px', fontWeight: '700',
                  cursor: 'pointer', fontFamily: 'var(--font-display)',
                }}
              >
                Try Flashcards Free →
              </LinkButton>
            </div>

            <div style={{
              flex: 1, minWidth: '260px', padding: '32px 28px',
              background: 'var(--bg-card)', border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-xl)', textAlign: 'center',
            }}>
              <div style={{ marginBottom: '14px', color: '#8B5CF6' }}><Icon name="bolt" size={40} strokeWidth={1.35} /></div>
              <h3 style={{
                fontFamily: 'var(--font-display)', fontSize: '18px',
                fontWeight: '800', color: 'var(--text-primary)', marginBottom: '8px',
              }}>
                Differential Sprint
              </h3>
              <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: '1.6', marginBottom: '20px' }}>
                Try up to 4 Core-style differential questions across any subspecialty.
              </p>
              <LinkButton
                to={DIFFERENTIALS_PATH}
                style={{
                  width: '100%', padding: '12px', borderRadius: 'var(--radius-md)',
                  background: '#8B5CF6', border: 'none',
                  color: '#fff', fontSize: '14px', fontWeight: '700',
                  cursor: 'pointer', fontFamily: 'var(--font-display)',
                }}
              >
                Try Differential Sprint Free →
              </LinkButton>
            </div>

            <div style={{
              flex: 1, minWidth: '260px', padding: '32px 28px',
              background: 'var(--bg-card)', border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-xl)', textAlign: 'center',
              position: 'relative',
            }}>
              <div style={{
                position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)',
                background: 'linear-gradient(135deg, #10B981, #22D3EE)',
                color: '#fff', fontSize: '10px', fontWeight: '700', letterSpacing: '0.06em',
                textTransform: 'uppercase', padding: '3px 12px', borderRadius: '999px',
                whiteSpace: 'nowrap',
              }}>New</div>
              <div style={{ marginBottom: '14px', color: 'var(--accent-amber)' }}><Icon name="clipboard" size={40} strokeWidth={1.35} /></div>
              <h3 style={{
                fontFamily: 'var(--font-display)', fontSize: '18px',
                fontWeight: '800', color: 'var(--text-primary)', marginBottom: '8px',
              }}>
                Cheat Sheets
              </h3>
              <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: '1.6', marginBottom: '20px' }}>
                Compact daily-review sheets with quiz mode and a <Icon name="star" color="var(--accent-amber)" />-only filter. Try Nuclear Medicine free.
              </p>
              <LinkButton
                to={cheatSheetPath('nucs')}
                style={{
                  width: '100%', padding: '12px', borderRadius: 'var(--radius-md)',
                  background: '#10B981', border: 'none',
                  color: '#fff', fontSize: '14px', fontWeight: '700',
                  cursor: 'pointer', fontFamily: 'var(--font-display)',
                }}
              >
                Try Cheat Sheets Free →
              </LinkButton>
            </div>
          </div>

          <p style={{ textAlign: 'center', marginTop: '24px', fontSize: '13px', color: 'var(--text-muted)' }}>
            Subscribe to unlock full access and track your progress. Buying for your program?{' '}
            <a
              href={`mailto:team@radiologystack.com?subject=${encodeURIComponent('Group access for my program')}`}
              style={{
                color: 'var(--accent-cyan)',
                cursor: 'pointer', fontSize: '13px', fontFamily: 'inherit', fontWeight: '600',
                textDecoration: 'none',
              }}
            >
              Email us for group access →
            </a>
          </p>
        </section>
      )}

      {/* Pricing section */}
      <PricingSection isAuthenticated={isAuthenticated} navigate={navigate} />

    </div>
  )
}
