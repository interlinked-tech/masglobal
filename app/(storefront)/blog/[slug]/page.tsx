import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { ARTICLES, getArticle } from '@/lib/blog'
import { ShareButtons } from '@/components/blog/share-buttons'

export function generateStaticParams() {
  return ARTICLES.map(a => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const article = getArticle(slug)
  if (!article) return {}
  return {
    title: `${article.title} | masGlobal`,
    description: article.meta,
  }
}

function formatDate(iso: string): string {
  const d = new Date(iso)
  return d.toLocaleDateString('es-MX', { year: 'numeric', month: 'long', day: 'numeric' })
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const article = getArticle(slug)
  if (!article) notFound()

  return (
    <div style={{ background: '#F4F4F4', minHeight: '100vh', fontFamily: 'var(--font-sans)', color: '#141310' }}>

      {/* Hero */}
      <div
        style={{
          background: 'linear-gradient(160deg, #141310, #1e1b17)',
          padding: 'clamp(52px,7vw,88px) clamp(20px,5vw,40px)',
        }}
      >
        <div style={{ maxWidth: 720, margin: '0 auto' }}>
          <Link
            href="/blog"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 13,
              color: 'rgba(255,255,255,.5)',
              textDecoration: 'none',
              fontFamily: 'var(--font-sans)',
              marginBottom: 28,
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="15 18 9 12 15 6"/>
            </svg>
            Blog
          </Link>

          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 11,
              letterSpacing: '.14em',
              textTransform: 'uppercase',
              color: 'rgba(255,107,26,.9)',
              marginBottom: 14,
            }}
          >
            {formatDate(article.date)}
          </div>

          <h1
            style={{
              fontFamily: 'var(--font-bricolage)',
              fontWeight: 700,
              fontSize: 'clamp(24px,4vw,46px)',
              letterSpacing: '-.03em',
              color: '#fff',
              margin: '0 0 18px',
              lineHeight: 1.12,
            }}
          >
            {article.title}
          </h1>

          <p
            style={{
              fontSize: 'clamp(14px,1.5vw,17px)',
              color: 'rgba(255,255,255,.65)',
              margin: 0,
              lineHeight: 1.6,
              maxWidth: 600,
            }}
          >
            {article.meta}
          </p>
        </div>
      </div>

      {/* Article cover image */}
      {article.imageSrc && (
        <div style={{ maxWidth: 720, margin: '0 auto', padding: 'clamp(24px,4vw,40px) clamp(20px,5vw,40px) 0' }}>
          <div style={{ position: 'relative', height: 'clamp(200px,30vw,340px)', borderRadius: 18, overflow: 'hidden' }}>
            <Image
              src={article.imageSrc}
              alt={article.title}
              fill
              style={{ objectFit: 'cover', objectPosition: 'center' }}
              sizes="(max-width:768px) 100vw, 720px"
              priority
            />
          </div>
        </div>
      )}

      {/* Article body */}
      <div style={{ maxWidth: 720, margin: '0 auto', padding: 'clamp(24px,4vw,40px) clamp(20px,5vw,40px) clamp(40px,6vw,72px)' }}>
        <div
          style={{
            background: '#fff',
            borderRadius: 22,
            border: '1.5px solid #E0E0E0',
            padding: 'clamp(28px,4vw,52px)',
          }}
        >
          {article.sections.map((section, i) => (
            <div key={i} style={{ marginBottom: section.heading ? 0 : 20 }}>
              {section.heading && (
                <h2
                  style={{
                    fontFamily: 'var(--font-bricolage)',
                    fontWeight: 700,
                    fontSize: 'clamp(18px,2vw,22px)',
                    letterSpacing: '-.02em',
                    color: '#141310',
                    margin: i === 0 ? '0 0 14px' : '36px 0 14px',
                    lineHeight: 1.2,
                  }}
                >
                  {section.heading}
                </h2>
              )}
              <p
                style={{
                  fontSize: 'clamp(15px,1.4vw,16.5px)',
                  color: '#3a3d52',
                  lineHeight: 1.72,
                  margin: 0,
                  marginBottom: 16,
                }}
              >
                {section.body}
              </p>
            </div>
          ))}

          {/* Divider */}
          <div style={{ borderTop: '1.5px solid #E0E0E0', margin: '40px 0 32px' }} />

          {/* Share */}
          <ShareButtons title={article.title} />
        </div>

        {/* CTA */}
        <div
          style={{
            marginTop: 32,
            background: 'linear-gradient(160deg, #141310, #1e1b17)',
            borderRadius: 22,
            padding: 'clamp(28px,4vw,44px)',
            textAlign: 'center',
            backgroundImage: 'repeating-linear-gradient(135deg, rgba(255,255,255,.04) 0 2px, transparent 2px 11px)',
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 11,
              letterSpacing: '.14em',
              textTransform: 'uppercase',
              color: 'rgba(255,107,26,.9)',
              marginBottom: 14,
            }}
          >
            Listo para conectarte
          </div>
          <p
            style={{
              fontFamily: 'var(--font-bricolage)',
              fontSize: 'clamp(18px,2.2vw,24px)',
              fontWeight: 700,
              color: '#fff',
              margin: '0 0 22px',
              letterSpacing: '-.02em',
              lineHeight: 1.2,
            }}
          >
            Tu próxima eSIM, a un clic.
          </p>
          <Link
            href="/planes"
            style={{
              display: 'inline-block',
              background: '#E9004C',
              color: '#fff',
              fontFamily: 'var(--font-bricolage)',
              fontSize: 15,
              fontWeight: 700,
              padding: '14px 36px',
              borderRadius: 100,
              textDecoration: 'none',
              boxShadow: '0 6px 14px -4px rgba(233,0,76,.45)',
            }}
          >
            Ver planes
          </Link>
        </div>
      </div>

    </div>
  )
}
