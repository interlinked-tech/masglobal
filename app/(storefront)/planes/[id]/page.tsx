export const dynamic = 'force-dynamic'

import { notFound } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { AddToCartButton } from '@/components/esim/add-to-cart-button'
import type { EsimPackage } from '@/types'

function countryFlag(code: string) {
  return code
    .toUpperCase()
    .replace(/./g, c => String.fromCodePoint(c.charCodeAt(0) + 127397))
}

type Props = { params: Promise<{ id: string }> }

export async function generateMetadata({ params }: Props) {
  const { id } = await params
  const supabase = await createClient()
  const { data } = await supabase
    .from('esim_packages')
    .select('name, description')
    .eq('id', id)
    .single()
  return {
    title: data?.name ?? 'Plan eSIM',
    description: data?.description ?? undefined,
  }
}

export default async function PlanPage({ params }: Props) {
  const { id } = await params
  const supabase = await createClient()
  const { data } = await supabase
    .from('esim_packages')
    .select('*')
    .eq('id', id)
    .single()

  if (!data) notFound()
  const pkg = data as EsimPackage

  return (
    <div style={{
      background: '#F4F4F4',
      minHeight: '100vh',
      fontFamily: 'var(--font-sans)',
      color: '#141310',
    }}>
      <div style={{ maxWidth: 760, margin: '0 auto', padding: 'clamp(28px,4vw,48px) clamp(20px,5vw,40px) 60px' }}>

        {/* Back link */}
        <Link
          href="/planes"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            fontFamily: 'var(--font-mono)',
            fontSize: 11,
            letterSpacing: '.1em',
            textTransform: 'uppercase',
            color: '#6F7271',
            textDecoration: 'none',
            marginBottom: 24,
          }}
        >
          <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Volver a planes
        </Link>

        {/* Main card */}
        <div style={{ background: '#fff', border: '1.5px solid #E0E0E0', borderRadius: 22, overflow: 'hidden' }}>

          {/* Header: flags + name */}
          <div style={{ padding: 'clamp(20px,3vw,32px)', borderBottom: '1px solid #E0E0E0' }}>
            <div style={{ fontSize: 28, letterSpacing: 2, marginBottom: 14, lineHeight: 1 }}>
              {pkg.countries.slice(0, 8).map(code => (
                <span key={code} title={code}>{countryFlag(code)}</span>
              ))}
              {pkg.countries.length > 8 && (
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: '#6F7271', marginLeft: 8, letterSpacing: '.06em' }}>
                  +{pkg.countries.length - 8} más
                </span>
              )}
            </div>
            <h1 style={{
              fontFamily: 'var(--font-bricolage)',
              fontWeight: 800,
              fontSize: 'clamp(22px,3.5vw,32px)',
              letterSpacing: '-.03em',
              color: '#141310',
              margin: '0 0 8px',
            }}>
              {pkg.name}
            </h1>
            {pkg.description && (
              <p style={{ fontSize: 14.5, color: '#6F7271', margin: 0, lineHeight: 1.55 }}>
                {pkg.description}
              </p>
            )}
          </div>

          {/* Spec pills */}
          <div style={{ padding: 'clamp(16px,2.5vw,24px)', borderBottom: '1px solid #E0E0E0', display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <span style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 12,
              letterSpacing: '.06em',
              fontWeight: 700,
              background: '#141310',
              color: '#FF6B1A',
              padding: '5px 14px',
              borderRadius: 100,
            }}>
              {pkg.data_gb === 0 ? 'Datos ilimitados' : `${pkg.data_gb} GB`}
            </span>
            <span style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 12,
              letterSpacing: '.06em',
              color: '#6F7271',
              background: '#fff',
              border: '1.5px solid #E0E0E0',
              padding: '5px 14px',
              borderRadius: 100,
            }}>
              {pkg.validity_days} días
            </span>
            {pkg.metadata?.withHotspot === true && (
              <span style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 12,
                letterSpacing: '.06em',
                color: '#1c6b3f',
                background: '#dff0e4',
                border: '1.5px solid #b8e0c4',
                padding: '5px 14px',
                borderRadius: 100,
              }}>
                Incluye hotspot
              </span>
            )}
            {pkg.metadata?.withHotspot === false && (
              <span style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 12,
                letterSpacing: '.06em',
                color: '#6F7271',
                background: '#f5ede0',
                border: '1.5px solid #E0E0E0',
                padding: '5px 14px',
                borderRadius: 100,
              }}>
                Sin hotspot
              </span>
            )}
          </div>

          {/* Coverage */}
          <div style={{ padding: 'clamp(16px,2.5vw,24px)', borderBottom: '1px solid #E0E0E0' }}>
            <div style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 10.5,
              letterSpacing: '.12em',
              textTransform: 'uppercase',
              color: '#6F7271',
              marginBottom: 14,
            }}>
              Cobertura: {pkg.countries.length} {pkg.countries.length === 1 ? 'país' : 'países'}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
              {pkg.countries.map(code => (
                <span
                  key={code}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                    fontSize: 14,
                    background: '#f5ede0',
                    border: '1px solid #E0E0E0',
                    padding: '4px 10px',
                    borderRadius: 8,
                  }}
                >
                  {countryFlag(code)}
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: '#6F7271', letterSpacing: '.06em' }}>
                    {code}
                  </span>
                </span>
              ))}
            </div>
          </div>

          {/* Price + CTA */}
          <div style={{
            padding: 'clamp(16px,2.5vw,24px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 16,
          }}>
            <div>
              <div style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 10,
                letterSpacing: '.12em',
                textTransform: 'uppercase',
                color: '#6F7271',
                marginBottom: 4,
              }}>
                Precio
              </div>
              <div style={{
                fontFamily: 'var(--font-bricolage)',
                fontWeight: 800,
                fontSize: 'clamp(36px,5vw,48px)',
                letterSpacing: '-.04em',
                color: '#141310',
                lineHeight: 1,
              }}>
                ${pkg.price_usd.toFixed(2)}
                <span style={{
                  fontFamily: 'var(--font-mono)', fontWeight: 500,
                  fontSize: '0.32em', color: '#6F7271',
                  letterSpacing: '.1em', marginLeft: 5, verticalAlign: 'middle',
                }}>USD</span>
              </div>
            </div>
            <AddToCartButton pkg={pkg} />
          </div>

        </div>
      </div>
    </div>
  )
}
