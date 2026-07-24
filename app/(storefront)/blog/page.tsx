import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { ARTICLES } from '@/lib/blog'

export const metadata: Metadata = {
  title: 'Blog | masGlobal',
  description: 'Guías, consejos y perspectivas sobre conectividad global, eSIM y viajes.',
}

const CARD_BG = ['#E9004C', '#141310', '#FF6B1A']
const CARD_FG = ['#fff', '#fff', '#141310']

function formatDate(iso: string): string {
  const d = new Date(iso)
  return d.toLocaleDateString('es-MX', { year: 'numeric', month: 'long', day: 'numeric' })
}

export default function BlogPage() {
  return (
    <div style={{ background: '#F4F4F4', minHeight: '100vh', fontFamily: 'var(--font-sans)', color: '#141310' }}>
      <style>{`
        [data-blog-grid]{grid-template-columns:repeat(3,1fr)}
        @media(max-width:900px){[data-blog-grid]{grid-template-columns:repeat(2,1fr)}}
        @media(max-width:600px){[data-blog-grid]{grid-template-columns:1fr}}
        [data-blog-card]{transition:transform .15s,box-shadow .15s}
        [data-blog-card]:hover{transform:translateY(-3px);box-shadow:0 12px 32px rgba(20,19,16,.10)}
      `}</style>

      {/* Hero */}
      <div style={{ background: 'linear-gradient(160deg, #141310, #1e1b17)', padding: 'clamp(52px,7vw,88px) clamp(20px,5vw,40px)' }}>
        <div style={{ maxWidth: 780, margin: '0 auto', textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '.16em', textTransform: 'uppercase', color: 'rgba(255,107,26,.9)', marginBottom: 16 }}>
            masGlobal blog
          </div>
          <h1 style={{ fontFamily: 'var(--font-bricolage)', fontWeight: 700, fontSize: 'clamp(28px,4.5vw,52px)', letterSpacing: '-.035em', color: '#fff', margin: '0 0 16px', lineHeight: 1.1 }}>
            Conectado a donde vas.
          </h1>
          <p style={{ fontSize: 'clamp(14px,1.5vw,17px)', color: 'rgba(255,255,255,.65)', margin: 0, lineHeight: 1.6, maxWidth: 480, marginInline: 'auto' }}>
            Guías prácticas sobre eSIM, conectividad global y cómo viajar sin perder el ritmo.
          </p>
        </div>
      </div>

      {/* Articles grid */}
      <div style={{ maxWidth: 1040, margin: '0 auto', padding: 'clamp(40px,6vw,72px) clamp(20px,5vw,40px)' }}>
        <div data-blog-grid className="grid" style={{ gap: 22 }}>
          {ARTICLES.map((article, i) => (
            <Link key={article.slug} href={`/blog/${article.slug}`} style={{ textDecoration: 'none', color: 'inherit', display: 'block', height: '100%' }}>
              <article
                data-blog-card
                style={{
                  background: '#fff',
                  borderRadius: 20,
                  border: '1.5px solid #E0E0E0',
                  overflow: 'hidden',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                {/* Cover image */}
                <div
                  style={{
                    height: 160,
                    position: 'relative',
                    flexShrink: 0,
                    background: CARD_BG[i % CARD_BG.length],
                    backgroundImage: article.imageSrc ? 'none' : 'repeating-linear-gradient(135deg, rgba(255,255,255,.06) 0 2px, transparent 2px 11px)',
                  }}
                >
                  {article.imageSrc ? (
                    <Image
                      src={article.imageSrc}
                      alt={article.title}
                      fill
                      style={{ objectFit: 'cover', objectPosition: 'center' }}
                      sizes="(max-width:600px) 100vw, (max-width:900px) 50vw, 33vw"
                    />
                  ) : (
                    <span
                      style={{
                        position: 'absolute', inset: 0,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontFamily: 'var(--font-bricolage)', fontWeight: 800,
                        fontSize: 'clamp(32px,5vw,52px)', color: CARD_FG[i % CARD_FG.length],
                        opacity: 0.18, letterSpacing: '-.04em', userSelect: 'none',
                      }}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  )}
                </div>

                {/* Content */}
                <div style={{ padding: 'clamp(18px,2vw,24px)', flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '.12em', textTransform: 'uppercase', color: '#6F7271', marginBottom: 10 }}>
                    {formatDate(article.date)}
                  </div>
                  <h2 style={{ fontFamily: 'var(--font-bricolage)', fontWeight: 700, fontSize: 'clamp(16px,1.6vw,19px)', letterSpacing: '-.02em', color: '#141310', margin: '0 0 10px', lineHeight: 1.25 }}>
                    {article.title}
                  </h2>
                  <p style={{ fontSize: 13.5, color: '#6F7271', lineHeight: 1.55, margin: '0 0 18px', flex: 1 }}>
                    {article.meta}
                  </p>
                  <span style={{ fontSize: 13, fontWeight: 600, color: '#E9004C', fontFamily: 'var(--font-sans)' }}>
                    Leer artículo →
                  </span>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>

    </div>
  )
}
