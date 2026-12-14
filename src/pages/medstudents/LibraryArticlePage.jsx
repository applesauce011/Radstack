import React from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { Navbar } from '../../components/layout/Navbar'
import { usePageMeta } from '../../hooks/usePageMeta'
import { JsonLd } from '../../components/seo/JsonLd'
import { LibraryBlocks } from '../../components/library/LibraryBlocks'
import { LinkButton } from '../../components/ui/LinkButton'
import { getArticleBySlug, getRelatedArticles } from '../../data/library'
import { LIBRARY_DISCLAIMER_SHORT } from '../../data/library/disclaimer'

// Builds FAQPage schema directly from an article's already-parsed Q:/A:
// blocks — zero new content authoring, just wiring existing parsed data
// into structured data. Returns null when the article has no faq blocks.
function buildFaqSchema(article) {
  const faqItems = article.blocks.filter(b => b.type === 'faq').flatMap(b => b.items)
  if (faqItems.length === 0) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map(item => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }
}

function buildArticleSchema(article) {
  const url = `https://radiologystack.com/medstudents/library/${article.slug}`
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    headline: article.title,
    description: article.dek,
    url,
    about: article.groupLabel,
    audience: { '@type': 'EducationalAudience', educationalRole: 'student', audienceType: 'Medical students' },
    isPartOf: { '@type': 'WebSite', name: 'RadiologyStack', url: 'https://radiologystack.com' },
  }
}

// Requested explicitly alongside the richer MedicalWebPage schema above —
// a plain schema.org Article block (headline/description/url/publisher)
// for crawlers that key off that more generic, widely-recognized type.
function buildArticleJsonLd(article) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.dek,
    url: `https://radiologystack.com/medstudents/library/${article.slug}`,
    publisher: {
      '@type': 'Organization',
      name: 'RadiologyStack',
      url: 'https://radiologystack.com',
    },
  }
}

function buildBreadcrumbSchema(article) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'RadiologyStack', item: 'https://radiologystack.com/' },
      { '@type': 'ListItem', position: 2, name: 'For Medical Students', item: 'https://radiologystack.com/medstudents' },
      { '@type': 'ListItem', position: 3, name: 'Library', item: 'https://radiologystack.com/medstudents/library' },
      { '@type': 'ListItem', position: 4, name: article.title, item: `https://radiologystack.com/medstudents/library/${article.slug}` },
    ],
  }
}

export function LibraryArticlePage() {
  const { slug } = useParams()
  const article = getArticleBySlug(slug)

  // usePageMeta must run unconditionally (hooks can't be called after an
  // early return) — guard the values it reads instead.
  usePageMeta({
    title: article ? `${article.title} | RadiologyStack` : 'Article not found | RadiologyStack',
    description: article?.dek,
    canonical: article ? `https://radiologystack.com/medstudents/library/${article.slug}` : undefined,
    keywords: article ? `${article.title}, radiology for medical students, ${article.groupLabel.toLowerCase()}, radiology clerkship` : undefined,
  })

  if (!article) {
    return <Navigate to="/medstudents/library" replace />
  }

  const faqSchema = buildFaqSchema(article)
  const related = getRelatedArticles(article)

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
      <JsonLd data={buildArticleSchema(article)} />
      <JsonLd data={buildArticleJsonLd(article)} />
      <JsonLd data={buildBreadcrumbSchema(article)} />
      {faqSchema && <JsonLd data={faqSchema} />}
      <Navbar />

      <article style={{ maxWidth: '680px', margin: '0 auto', padding: '48px 24px 80px' }}>
        <LinkButton
          to="/medstudents/library"
          style={{
            background: 'none', border: 'none', cursor: 'pointer',
            color: 'var(--text-muted)', fontSize: '13px', fontFamily: 'var(--font-body)',
            padding: 0, marginBottom: '20px',
          }}
        >
          ← Back to Library
        </LinkButton>

        <div style={{
          fontSize: '12px', fontWeight: '700', letterSpacing: '0.06em', textTransform: 'uppercase',
          color: 'var(--accent-amber)', marginBottom: '10px',
        }}>
          {article.groupLabel} · {article.sectionLabel}
        </div>

        <h1 style={{
          fontFamily: 'var(--font-display)', fontSize: 'clamp(26px, 4vw, 38px)',
          fontWeight: '800', color: 'var(--text-primary)', letterSpacing: '-0.02em',
          lineHeight: '1.15', marginBottom: '14px',
        }}>
          {article.title}
        </h1>

        <p style={{ fontSize: '16px', lineHeight: '1.65', color: 'var(--text-secondary)', marginBottom: '36px' }}>
          {article.dek}
        </p>

        <LibraryBlocks blocks={article.blocks} />

        {related.length > 0 && (
          <nav aria-label="Related articles" style={{ marginTop: '40px' }}>
            <h2 style={{
              fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: '800',
              color: 'var(--text-primary)', letterSpacing: '-0.02em', marginBottom: '14px',
            }}>
              Related articles
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {related.map(a => (
                <Link
                  key={a.slug}
                  to={`/medstudents/library/${a.slug}`}
                  style={{
                    display: 'block', padding: '14px 18px', textDecoration: 'none',
                    background: 'var(--bg-card)', border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-md)',
                  }}
                >
                  <div style={{ fontSize: '15px', fontWeight: '600', color: 'var(--text-primary)', marginBottom: '4px' }}>
                    {a.title}
                  </div>
                  <div style={{ fontSize: '13px', lineHeight: '1.5', color: 'var(--text-secondary)' }}>
                    {a.dek}
                  </div>
                </Link>
              ))}
            </div>
          </nav>
        )}

        <p style={{
          marginTop: '12px', paddingTop: '20px', borderTop: '1px solid var(--border-subtle)',
          fontSize: '12px', lineHeight: '1.6', color: 'var(--text-muted)',
        }}>
          {LIBRARY_DISCLAIMER_SHORT}
        </p>
      </article>
    </div>
  )
}
