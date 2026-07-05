export const dynamic = 'force-dynamic'

import Link from 'next/link'
import Image from 'next/image'
import { createClient } from '@/lib/supabase/server'
import { LandingPlanes } from '@/components/landing/landing-planes'
import { LandingFaq } from '@/components/landing/landing-faq'
import type { EsimPackage } from '@/types'

// ── Shared style helpers ───────────────────────────────────────────────────

const SECTION = {
  padding: 'clamp(40px,6vw,88px) clamp(20px,5vw,40px)',
  maxWidth: 1120,
  margin: '0 auto',
} as const

// ── Page ──────────────────────────────────────────────────────────────────

const CURATED_CODES  = ['MX', 'US', 'ES', 'BR', 'FR', 'JP', 'CO', 'IT']
const REGIONAL_CODES = ['Europe', 'Asia', 'Africa', 'Australasia', 'Caribbean Islands', 'North America', 'South America']

export default async function HomePage() {
  const supabase = await createClient()

  const [curatedResults, regionalResults] = await Promise.all([
    Promise.all(
      CURATED_CODES.map(code =>
        supabase
          .from('esim_packages')
          .select('*')
          .eq('is_active', true)
          .contains('countries', [code])
          .gt('data_gb', 0)
          .order('price_usd', { ascending: true })
          .limit(1)
      )
    ),
    Promise.all(
      REGIONAL_CODES.map(code =>
        supabase
          .from('esim_packages')
          .select('*')
          .eq('is_active', true)
          .contains('countries', [code])
          .gt('data_gb', 0)
          .order('price_usd', { ascending: true })
          .limit(1)
      )
    ),
  ])

  const packages = curatedResults
    .map(r => r.data?.[0])
    .filter((p): p is EsimPackage => p != null)

  const regionalPackages = regionalResults
    .map(r => r.data?.[0])
    .filter((p): p is EsimPackage => p != null)

  return (
    <div style={{ background: '#fbf3e4', color: '#0d3b54', overflowX: 'hidden', fontFamily: 'var(--font-sans)' }}>

      {/* ── HERO ──────────────────────────────────────────────────────── */}
      <div style={{ ...SECTION, padding: 'clamp(28px,5vw,68px) clamp(20px,5vw,40px) clamp(20px,3vw,40px)' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'clamp(28px,5vw,56px)', alignItems: 'center' }}>

          {/* Left col */}
          <div style={{ flex: '1 1 380px', minWidth: 300 }}>
            {/* Eyebrow sticker */}
            <div
              style={{
                display: 'inline-block',
                transform: 'rotate(-2.5deg)',
                background: '#0d3b54',
                color: '#d3f00a',
                fontFamily: 'var(--font-mono)',
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: '.06em',
                textTransform: 'uppercase',
                padding: '6px 13px',
                borderRadius: 8,
              }}
            >
              eSIM con corazón ❤
            </div>

            {/* H1 */}
            <h1
              style={{
                fontFamily: 'var(--font-bricolage)',
                fontWeight: 800,
                fontSize: 'clamp(42px,6.4vw,72px)',
                lineHeight: 1.0,
                letterSpacing: '-.035em',
                color: '#0d3b54',
                margin: '18px 0 0',
              }}
            >
              Viaja conectado.{' '}
              <span style={{ position: 'relative', display: 'inline-block', whiteSpace: 'nowrap', zIndex: 1 }}>
                Sin perder
                <span
                  style={{
                    position: 'absolute',
                    left: -3,
                    right: -3,
                    bottom: 5,
                    height: '0.24em',
                    background: '#d3f00a',
                    zIndex: -1,
                    borderRadius: 3,
                    transform: 'rotate(-1deg)',
                  }}
                />
              </span>{' '}
              <span style={{ color: '#f9100c' }}>la raíz.</span>
            </h1>

            {/* Tagline */}
            <p
              style={{
                fontFamily: 'var(--font-bricolage)',
                fontSize: 'clamp(13px,1.1vw,15px)',
                fontWeight: 600,
                color: '#2f6f4e',
                margin: '10px 0 0',
                letterSpacing: '0.01em',
              }}
            >
              Viaja, Conecta y Deja Huella.
            </p>

            {/* Subtext */}
            <p
              style={{
                fontSize: 'clamp(15px,1.5vw,18px)',
                lineHeight: 1.5,
                color: '#3f5560',
                margin: '20px 0 0',
                maxWidth: 480,
                fontWeight: 500,
              }}
            >
              Datos móviles en +200 destinos, listos en segundos. Y el 5% de lo que pagas apoya comunidades y ecosistemas de nuestra región.
            </p>

            {/* CTAs */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 24 }}>
              <Link
                href="/planes"
                style={{
                  textAlign: 'center',
                  background: '#f9100c',
                  color: '#fff',
                  fontWeight: 700,
                  fontSize: 16,
                  padding: '16px 28px',
                  borderRadius: 14,
                  textDecoration: 'none',
                  boxShadow: '0 8px 18px -6px rgba(249,16,12,.5)',
                  transition: 'filter .15s, transform .15s',
                }}
                className="hover:brightness-105 hover:-translate-y-px"
              >
                Ver planes →
              </Link>
              <Link
                href="#como"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '16px 24px',
                  background: '#fff',
                  border: '2px solid #0d3b54',
                  borderRadius: 14,
                  textDecoration: 'none',
                  color: '#0d3b54',
                  fontWeight: 700,
                  fontSize: 15,
                }}
              >
                ¿Cómo va?
              </Link>
            </div>

            {/* Social proof */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginTop: 20 }}>
              <span style={{ fontSize: 13, color: '#3f5560', fontWeight: 600 }}>
                +200 destinos · activación en segundos
              </span>
            </div>
          </div>

          {/* Right col — hero photo */}
          <div style={{ flex: '1 1 380px', minWidth: 300, position: 'relative' }}>
            <div
              style={{
                position: 'relative',
                height: 'clamp(240px,42vw,440px)',
                borderRadius: 26,
                overflow: 'hidden',
                border: '3px solid #0d3b54',
              }}
            >
              <Image
                src="/images/andreea-pop-V32AcJFktGQ-unsplash.jpg"
                alt="Grupo de amigos abrazados sonriendo frente a un mural colorido"
                fill
                style={{ objectFit: 'cover', objectPosition: 'center 20%' }}
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
            </div>

            {/* 5% sticker */}
            <div
              style={{
                position: 'absolute',
                right: -6,
                top: -22,
                width: 'clamp(84px,9vw,104px)',
                height: 'clamp(84px,9vw,104px)',
                borderRadius: '50%',
                background: '#2f6f4e',
                border: '4px solid #fbf3e4',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                transform: 'rotate(8deg)',
                boxShadow: '0 12px 24px -6px rgba(47,111,78,.6)',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-bricolage)',
                  fontWeight: 800,
                  fontSize: 'clamp(26px,3vw,34px)',
                  color: '#d3f00a',
                  lineHeight: 1,
                }}
              >
                5%
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 8,
                  color: '#fff',
                  letterSpacing: '.05em',
                  textTransform: 'uppercase',
                  marginTop: 2,
                }}
              >
                a Raíz
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ── FRANJA EDITORIAL ──────────────────────────────────────────── */}
      <div style={{ background: '#0d3b54', marginTop: 'clamp(24px,3vw,40px)' }}>
        <div style={{
          ...SECTION,
          padding: 'clamp(36px,5vw,64px) clamp(20px,5vw,40px)',
          textAlign: 'center',
        }}>
          <h2 style={{
            fontFamily: 'var(--font-bricolage)',
            fontWeight: 800,
            fontSize: 'clamp(26px,4vw,46px)',
            letterSpacing: '-.035em',
            color: '#fff',
            margin: '0 0 12px',
          }}>
            Conectarte también cuida el planeta
          </h2>
          <p style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 'clamp(14px,1.4vw,17px)',
            color: 'rgba(255,255,255,.72)',
            margin: 0,
            fontWeight: 500,
          }}>
            106g menos de CO₂ por cada eSIM. Sin plástico, sin envíos, sin residuo.
          </p>
        </div>
      </div>

      {/* ── CÓMO FUNCIONA ─────────────────────────────────────────────── */}
      <div
        id="como"
        style={{ ...SECTION, paddingBottom: 0, scrollMarginTop: 74 }}
      >
        <h2
          style={{
            fontFamily: 'var(--font-bricolage)',
            fontWeight: 800,
            fontSize: 'clamp(28px,4vw,46px)',
            letterSpacing: '-.025em',
            color: '#0d3b54',
            margin: '0 0 4px',
          }}
        >
          4 pasos y ya. ✦
        </h2>
        <p style={{ fontSize: 'clamp(13.5px,1.4vw,17px)', color: '#6a7a82', margin: '0 0 24px', fontWeight: 500 }}>
          Del clic al avión, sin complicarte.
        </p>
        <div
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14 }}
        >
          {[
            { n: '01', bg: '#d3f00a', fg: '#0d3b54', fgSub: '#3a5240', title: 'Elige tu plan',    sub: 'Por país o región. Filtra por duración y datos hasta encontrar el plan que se ajuste a tu viaje.' },
            { n: '02', bg: '#0d3b54', fg: '#d3f00a', fgSub: 'rgba(255,255,255,.65)', title: 'Paga seguro',      sub: 'Cifrado de extremo a extremo. Paga con tu tarjeta de crédito o débito, sin vueltas ni letras chiquitas.' },
            { n: '03', bg: '#f9100c', fg: '#fff',    fgSub: 'rgba(255,255,255,.82)', title: 'Recibe tu QR',    sub: 'Llega a tu correo. Escanéalo, activa tu eSIM y listo. Conectado antes de aterrizar.' },
            { n: '04', bg: '#2f6f4e', fg: '#d3f00a', fgSub: 'rgba(255,255,255,.8)',  title: 'Ya estás ayudando', sub: 'El 5% de tu compra ya está apoyando Raíz del Lugar: comunidades, conservación y economía local de nuestra región. Sin que hagas nada extra.' },
          ].map(({ n, bg, fg, fgSub, title, sub }) => (
            <div
              key={n}
              style={{
                background: bg,
                borderRadius: 20,
                padding: 'clamp(18px,2vw,26px)',
                minHeight: 150,
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div style={{ fontFamily: 'var(--font-bricolage)', fontWeight: 800, fontSize: 28, color: fg }}>
                {n}
              </div>
              <div style={{ fontSize: 'clamp(15px,1.4vw,18px)', fontWeight: 700, color: fg, marginTop: 10 }}>
                {title}
              </div>
              <div style={{ fontSize: 12.5, color: fgSub, marginTop: 4, lineHeight: 1.35 }}>{sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── PLANES ────────────────────────────────────────────────────── */}
      <div
        id="planes"
        style={{ ...SECTION, paddingBottom: 0, scrollMarginTop: 74 }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 18 }}>
          <div>
            <h2
              style={{
                fontFamily: 'var(--font-bricolage)',
                fontWeight: 800,
                fontSize: 'clamp(28px,4vw,46px)',
                letterSpacing: '-.025em',
                color: '#0d3b54',
                margin: 0,
              }}
            >
              Los más pedidos
            </h2>
            <p style={{ fontSize: 'clamp(13.5px,1.4vw,17px)', color: '#6a7a82', margin: '6px 0 0', fontWeight: 500 }}>
              Elige destino. El 5% ya viene incluido.
            </p>
          </div>
          <Link href="/planes" style={{ fontSize: 14, fontWeight: 700, color: '#f9100c', textDecoration: 'none', whiteSpace: 'nowrap' }}>
            Ver todos los planes →
          </Link>
        </div>
        <LandingPlanes packages={packages} regionalPackages={regionalPackages} />
      </div>

      {/* ── ¿POR QUÉ UAIRA? ──────────────────────────────────────────── */}
      <div style={{ ...SECTION, paddingBottom: 0 }}>
        <h2
          style={{
            fontFamily: 'var(--font-bricolage)',
            fontWeight: 800,
            fontSize: 'clamp(28px,4vw,46px)',
            letterSpacing: '-.025em',
            color: '#0d3b54',
            margin: '0 0 22px',
            maxWidth: 620,
          }}
        >
          Dile adiós al roaming 🙄
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16 }}>
          {/* Roaming card */}
          <div
            style={{
              background: '#fff',
              border: '1.5px solid #ecdcc2',
              borderRadius: 20,
              padding: 'clamp(18px,2vw,26px)',
              opacity: 0.94,
            }}
          >
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 11,
                letterSpacing: '.06em',
                textTransform: 'uppercase',
                color: '#a08a6a',
                marginBottom: 14,
              }}
            >
              Roaming tradicional
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
              {['Cobros sorpresa al volver', 'Activar líneas, llamar al operador', 'No deja nada en las comunidades que visitas'].map(t => (
                <div key={t} style={{ display: 'flex', gap: 10, alignItems: 'center', fontSize: 14, color: '#6a7a82' }}>
                  <span
                    style={{
                      width: 20, height: 20, flex: 'none',
                      borderRadius: '50%', background: '#f1e3cf', color: '#b89a72',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 12, fontWeight: 800,
                    }}
                  >✕</span>
                  {t}
                </div>
              ))}
            </div>
          </div>

          {/* UAIRA card */}
          <div
            style={{
              background: '#0d3b54',
              borderRadius: 20,
              padding: 'clamp(18px,2vw,26px)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                position: 'absolute', right: -24, top: -24,
                width: 120, height: 120, borderRadius: '50%',
                background: 'rgba(211,240,10,.12)',
              }}
            />
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 11,
                letterSpacing: '.06em',
                textTransform: 'uppercase',
                color: '#d3f00a',
                marginBottom: 14,
              }}
            >
              Con UAIRA
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 11, position: 'relative' }}>
              {['Precio fijo, sin sorpresas', 'Activas con un QR en 60s', '5% siembra vida donde viajas'].map(t => (
                <div key={t} style={{ display: 'flex', gap: 10, alignItems: 'center', fontSize: 14, color: '#fff', fontWeight: 600 }}>
                  <span
                    style={{
                      width: 20, height: 20, flex: 'none',
                      borderRadius: '50%', background: '#d3f00a', color: '#0d3b54',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 12, fontWeight: 800,
                    }}
                  >✓</span>
                  {t}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── RAÍZ DEL LUGAR ────────────────────────────────────────────── */}
      <div
        id="raiz"
        style={{
          maxWidth: 1120,
          margin: 'clamp(40px,6vw,88px) auto 0',
          padding: '0 clamp(20px,5vw,40px)',
          scrollMarginTop: 74,
        }}
      >
        <div
          style={{
            borderRadius: 30,
            overflow: 'hidden',
            background: '#d3f00a',
            display: 'flex',
            flexWrap: 'wrap',
          }}
        >
          {/* Left */}
          <div style={{ flex: '1 1 360px', minWidth: 300, padding: 'clamp(24px,3vw,44px)' }}>
            <div
              style={{
                display: 'inline-block',
                background: '#0d3b54',
                color: '#d3f00a',
                fontFamily: 'var(--font-mono)',
                fontSize: 11,
                letterSpacing: '.08em',
                textTransform: 'uppercase',
                padding: '6px 12px',
                borderRadius: 7,
              }}
            >
              Raíz del Lugar
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginTop: 18 }}>
              <span
                style={{
                  fontFamily: 'var(--font-bricolage)',
                  fontWeight: 800,
                  fontSize: 'clamp(72px,9vw,108px)',
                  lineHeight: 0.76,
                  color: '#0d3b54',
                }}
              >
                5
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-bricolage)',
                  fontWeight: 800,
                  fontSize: 'clamp(32px,4vw,48px)',
                  color: '#0d3b54',
                  marginTop: 6,
                }}
              >
                %
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-bricolage)',
                  fontWeight: 700,
                  fontSize: 'clamp(23px,2.6vw,32px)',
                  lineHeight: 1.04,
                  letterSpacing: '-.02em',
                  color: '#0d3b54',
                  marginTop: 10,
                }}
              >
                de tu compra<br />siembra futuro.
              </span>
            </div>

            <p
              style={{
                fontSize: 'clamp(14px,1.4vw,17px)',
                lineHeight: 1.45,
                color: '#284233',
                margin: '18px 0 20px',
                fontWeight: 600,
                maxWidth: 460,
              }}
            >
              No es una donación aparte ni un botón al final. Viene incluido en el precio que ya pagas: viajas conectado y nuestra región crece contigo.
            </p>

            {/* Mini steps */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 22 }}>
              {[
                { n: '01', t: 'Compras tu plan' },
                { n: '02', t: 'El 5% va al fondo' },
                { n: '03', t: 'Llega a la comunidad' },
              ].map(({ n, t }) => (
                <div
                  key={n}
                  style={{ flex: '1 1 120px', background: 'rgba(13,59,84,.08)', borderRadius: 14, padding: 13 }}
                >
                  <div
                    style={{ fontSize: 11, fontWeight: 800, color: '#0d3b54', fontFamily: 'var(--font-mono)' }}
                  >
                    {n}
                  </div>
                  <div style={{ fontSize: 12.5, color: '#284233', fontWeight: 600, marginTop: 7, lineHeight: 1.3 }}>
                    {t}
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="/raiz-del-lugar"
              style={{
                display: 'inline-block',
                background: '#0d3b54',
                color: '#d3f00a',
                fontWeight: 700,
                fontSize: 15,
                padding: '14px 26px',
                borderRadius: 13,
                textDecoration: 'none',
              }}
            >
              Conoce el programa →
            </Link>
          </div>

          {/* Right — photo */}
          <div style={{ flex: '1 1 320px', minWidth: 280, position: 'relative', minHeight: 420 }}>
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ background: '#2f6f4e' }}
            >
              <div
                className="absolute inset-0"
                style={{ backgroundImage: 'repeating-linear-gradient(135deg, rgba(255,255,255,.06) 0 2px, transparent 2px 11px)' }}
              />
              <Image
                src="/images/artesana-raiz.jpg"
                alt="Artesana tejiendo en telar tradicional, representando a las comunidades locales que apoya Raíz del Lugar"
                fill
                style={{ objectFit: 'cover', objectPosition: 'center 15%' }}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

          </div>
        </div>
      </div>

      {/* ── TESTIMONIAL ───────────────────────────────────────────────── */}
      <div
        style={{
          maxWidth: 760,
          margin: '0 auto',
          padding: 'clamp(40px,6vw,88px) clamp(20px,5vw,40px) 0',
        }}
      >
        <div
          style={{
            background: '#fff',
            border: '1.5px solid #ecdcc2',
            borderRadius: 24,
            padding: 'clamp(22px,3vw,40px)',
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-bricolage)',
              fontSize: 54,
              lineHeight: 0.5,
              color: '#f9100c',
              height: 26,
            }}
          >
            "
          </div>
          <p
            style={{
              fontSize: 'clamp(17px,2.2vw,26px)',
              lineHeight: 1.4,
              color: '#0d3b54',
              fontWeight: 600,
              margin: '10px 0 20px',
              letterSpacing: '-.01em',
            }}
          >
            Aterricé en Lisboa con internet antes de salir del avión. Y saber que un pedacito se queda en el destino… le cambia el sentido al viaje.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {/* Avatar placeholder */}
            <div
              className="relative overflow-hidden"
              style={{ width: 46, height: 46, borderRadius: '50%', flex: 'none', background: '#1a6e7e' }}
            >
              <div
                className="absolute inset-0"
                style={{ backgroundImage: 'repeating-linear-gradient(135deg, rgba(255,255,255,.10) 0 2px, transparent 2px 11px)' }}
              />
            </div>
            <div>
              <div style={{ fontSize: 14.5, fontWeight: 700, color: '#0d3b54' }}>Valeria M.</div>
              <div style={{ fontSize: 12, color: '#7a8890' }}>CDMX → Portugal 🇵🇹</div>
            </div>
            <span style={{ marginLeft: 'auto', fontSize: 14, color: '#f9100c', letterSpacing: 1 }}>★★★★★</span>
          </div>
        </div>
      </div>

      {/* ── FAQ ───────────────────────────────────────────────────────── */}
      <div
        style={{
          maxWidth: 900,
          margin: '0 auto',
          padding: 'clamp(40px,6vw,88px) clamp(20px,5vw,40px) 0',
        }}
      >
        <h2
          style={{
            fontFamily: 'var(--font-bricolage)',
            fontWeight: 800,
            fontSize: 'clamp(28px,4vw,46px)',
            letterSpacing: '-.025em',
            color: '#0d3b54',
            margin: '0 0 22px',
          }}
        >
          Dudas rápidas
        </h2>
        <LandingFaq />
      </div>

      {/* ── FINAL CTA ─────────────────────────────────────────────────── */}
      <div style={{ background: '#0d3b54', marginTop: 'clamp(40px,6vw,88px)' }}>
        <div
          style={{
            maxWidth: 1000,
            margin: '0 auto',
            padding: 'clamp(40px,6vw,80px) clamp(20px,5vw,40px)',
            display: 'flex',
            flexWrap: 'wrap',
            gap: 28,
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ flex: '1 1 340px', minWidth: 280 }}>
            <h2
              style={{
                fontFamily: 'var(--font-bricolage)',
                fontWeight: 800,
                fontSize: 'clamp(32px,4.6vw,56px)',
                lineHeight: 0.98,
                letterSpacing: '-.03em',
                color: '#fff',
                margin: 0,
              }}
            >
              Empaca. Nosotros te{' '}
              <span style={{ color: '#d3f00a' }}>conectamos.</span>
            </h2>
            <p style={{ fontSize: 'clamp(14px,1.5vw,17px)', color: 'rgba(255,255,255,.72)', margin: '16px 0 0' }}>
              Activa tu eSIM antes de despegar y aterriza en línea, ayudando.
            </p>
          </div>
          <div style={{ flex: '0 1 300px', minWidth: 240 }}>
            <Link
              href="/planes"
              style={{
                display: 'block',
                textAlign: 'center',
                background: '#f9100c',
                color: '#fff',
                fontWeight: 700,
                fontSize: 17,
                padding: 17,
                borderRadius: 14,
                textDecoration: 'none',
                boxShadow: '0 8px 18px -6px rgba(249,16,12,.5)',
              }}
              className="hover:brightness-105 hover:-translate-y-px transition-all"
            >
              Ver planes →
            </Link>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexWrap: 'wrap',
                gap: 8,
                marginTop: 16,
              }}
            >
              {[
                {
                  icon: (
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ),
                  label: 'Pago seguro',
                },
                {
                  icon: (
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ),
                  label: 'QR en 60s',
                },
                {
                  icon: (
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ),
                  label: '24/7',
                },
              ].map(({ icon, label }, i, a) => (
                <span key={label} style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <span style={{ display: 'inline-flex', color: 'rgba(255,255,255,.6)' }}>{icon}</span>
                  <span style={{ fontSize: 12, color: 'rgba(255,255,255,.6)' }}>{label}</span>
                  {i < a.length - 1 && <span style={{ color: 'rgba(255,255,255,.25)', marginLeft: 3 }}>·</span>}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}
