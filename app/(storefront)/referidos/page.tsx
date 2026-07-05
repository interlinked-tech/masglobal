import Link from 'next/link'
import Image from 'next/image'
import { createClient } from '@/lib/supabase/server'

export const metadata = {
  title: 'Programa de afiliados | UAIRA',
  description: '10% de comisión por cada venta. 90 días para que se acredite. Y el 5% de cada compra que generes también llega a comunidades reales en el destino.',
}


export default async function ReferidosPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  return (
    <div style={{ background: '#fbf3e4', color: '#0d3b54', fontFamily: 'var(--font-sans)' }}>

      {/* ── 1. Hero ── */}
      <section style={{
        background: 'linear-gradient(160deg,#0d3b54,#134b66)',
        color: '#fff',
        padding: 'clamp(52px,7vw,88px) clamp(20px,5vw,40px)',
      }}>
        <div style={{
          maxWidth: 1160, margin: '0 auto',
          display: 'flex', flexWrap: 'wrap',
          gap: 'clamp(32px,4vw,56px)', alignItems: 'center',
        }}>

          {/* Text */}
          <div style={{ flex: '1 1 360px', minWidth: 0 }}>
            <div style={{
              fontFamily: 'var(--font-mono)', fontSize: 10.5, letterSpacing: '.1em',
              textTransform: 'uppercase', color: '#d3f00a',
              border: '1px solid rgba(211,240,10,.4)',
              display: 'inline-block', padding: '6px 13px',
              borderRadius: 100, marginBottom: 24,
            }}>
              Programa de afiliados
            </div>

            <h1 style={{
              fontFamily: 'var(--font-bricolage)', fontWeight: 800,
              fontSize: 'clamp(30px,5vw,58px)', letterSpacing: '-.035em',
              margin: '0 0 20px', lineHeight: .94,
            }}>
              Comparte UAIRA.<br />
              Gana con cada viaje.<br />
              <span style={{ color: '#d3f00a' }}>Cambia algo en el camino.</span>
            </h1>

            <p style={{
              fontSize: 'clamp(14px,1.4vw,17px)', color: 'rgba(255,255,255,.8)',
              lineHeight: 1.65, margin: '0 0 32px', maxWidth: 500,
            }}>
              10% de comisión por cada venta. 90 días para que se acredite. Y el 5% de cada compra que generes también llega a comunidades reales en el destino.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              {user ? (
                <Link href="/afiliados" style={{
                  background: '#f9100c', color: '#fff',
                  fontWeight: 700, fontSize: 16, padding: '15px 28px',
                  borderRadius: 100, textDecoration: 'none',
                  boxShadow: '0 6px 14px -4px rgba(249,16,12,.5)',
                }}>
                  Ver mi panel →
                </Link>
              ) : (
                <>
                  <Link href="/signup" style={{
                    background: '#f9100c', color: '#fff',
                    fontWeight: 700, fontSize: 16, padding: '15px 28px',
                    borderRadius: 100, textDecoration: 'none',
                    boxShadow: '0 6px 14px -4px rgba(249,16,12,.5)',
                  }}>
                    Únete al programa →
                  </Link>
                  <Link href="/login" style={{
                    background: 'rgba(255,255,255,.12)', color: '#fff',
                    border: '1px solid rgba(255,255,255,.28)',
                    fontWeight: 700, fontSize: 14.5, padding: '13px 22px',
                    borderRadius: 100, textDecoration: 'none',
                  }}>
                    Ya tengo cuenta
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Hero image */}
          <div style={{
            flex: '1 1 300px', minWidth: 260,
            borderRadius: 22, overflow: 'hidden',
            position: 'relative', minHeight: 'clamp(320px,40vw,480px)',
          }}>
            <Image
              src="/images/afiliados/viajera-calle-europea.jpg"
              alt="Persona viajando y compartiendo su experiencia en una calle europea"
              fill
              style={{ objectFit: 'cover', objectPosition: 'center 20%' }}
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>

        </div>
      </section>

      {/* ── 2. Franja de números ── */}
      <section style={{
        background: '#fff', borderBottom: '1px solid #ecdcc2',
        padding: 'clamp(20px,3vw,32px) clamp(20px,5vw,40px)',
      }}>
        <div style={{
          maxWidth: 900, margin: '0 auto',
          display: 'flex', flexWrap: 'wrap',
        }}>
          {[
            { n: '10%',      label: 'de comisión por venta',  sub: 'Sin tope. Sin mínimos.' },
            { n: '90 días',  label: 'de ventana de atribución', sub: 'Desde el primer clic.' },
            { n: 'Mensual',  label: 'frecuencia de pago',     sub: 'Puntual, sin demoras.' },
          ].map((stat, i) => (
            <div key={stat.n} style={{
              flex: '1 1 180px', textAlign: 'center',
              padding: 'clamp(18px,2vw,28px) 20px',
              borderLeft: i === 0 ? 'none' : '1px solid #ecdcc2',
            }}>
              <div style={{
                fontFamily: 'var(--font-bricolage)', fontWeight: 800,
                fontSize: 'clamp(32px,4.5vw,50px)', letterSpacing: '-.04em',
                lineHeight: .9, color: '#0d3b54', marginBottom: 8,
              }}>
                {stat.n}
              </div>
              <div style={{ fontSize: 13.5, fontWeight: 700, color: '#0d3b54', marginBottom: 4 }}>
                {stat.label}
              </div>
              <div style={{
                fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '.08em',
                textTransform: 'uppercase', color: '#a08a6a',
              }}>
                {stat.sub}
              </div>
            </div>
          ))}
        </div>
      </section>

      <div style={{ maxWidth: 1160, margin: '0 auto', padding: '0 clamp(20px,5vw,40px) 80px' }}>

        {/* ── 3. Por qué es distinto ── */}
        <section style={{ margin: 'clamp(52px,6vw,80px) 0' }}>
          <div style={{
            display: 'flex', flexWrap: 'wrap',
            gap: 'clamp(28px,4vw,60px)', alignItems: 'center',
          }}>

            {/* Artisan / community image */}
            <div style={{
              flex: '1 1 300px', minWidth: 260,
              borderRadius: 22, overflow: 'hidden',
              position: 'relative', minHeight: 'clamp(300px,38vw,460px)',
            }}>
              <Image
                src="/images/afiliados/mercado-artesano.jpg"
                alt="Joven explorando artesanías junto a un vendedor local en un mercado"
                fill
                style={{ objectFit: 'cover', objectPosition: 'center 20%' }}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            {/* Text */}
            <div style={{ flex: '1 1 340px', minWidth: 0 }}>
              <div style={{
                fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '.14em',
                textTransform: 'uppercase', color: '#a08a6a', marginBottom: 14,
              }}>
                El diferenciador
              </div>
              <h2 style={{
                fontFamily: 'var(--font-bricolage)', fontWeight: 800,
                fontSize: 'clamp(26px,3.5vw,44px)', letterSpacing: '-.03em',
                margin: '0 0 18px', lineHeight: 1.05,
              }}>
                No es solo<br />una comisión más
              </h2>
              <p style={{
                fontSize: 15, color: '#3f5560', lineHeight: 1.7, margin: '0 0 28px',
              }}>
                Cada venta que generas con tu link también financia comunidades reales en el destino de tus seguidores. Ningún otro programa de afiliados de eSIM en el mercado conecta tu trabajo con impacto verificable.
              </p>

              {/* Mini-stat */}
              <div style={{
                background: '#d3f00a', borderRadius: 16,
                padding: '16px 20px', display: 'inline-block',
              }}>
                <div style={{
                  fontFamily: 'var(--font-mono)', fontSize: 9.5, letterSpacing: '.1em',
                  textTransform: 'uppercase', color: '#2f6f4e', marginBottom: 6,
                }}>
                  Cálculo real
                </div>
                <div style={{
                  fontFamily: 'var(--font-bricolage)', fontWeight: 800,
                  fontSize: 'clamp(15px,1.8vw,18px)', color: '#0d3b54', lineHeight: 1.3,
                }}>
                  Por cada $100 en ventas que generas,{' '}
                  <span style={{ color: '#2f6f4e' }}>$5 llegan directo a Raíz del Lugar</span>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ── 4. Cómo funciona ── */}
        <section style={{ marginBottom: 'clamp(52px,6vw,80px)' }}>
          <div style={{ textAlign: 'center', marginBottom: 'clamp(28px,3vw,40px)' }}>
            <div style={{
              fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '.14em',
              textTransform: 'uppercase', color: '#a08a6a', marginBottom: 10,
            }}>
              El proceso
            </div>
            <h2 style={{
              fontFamily: 'var(--font-bricolage)', fontWeight: 800,
              fontSize: 'clamp(24px,3vw,38px)', letterSpacing: '-.03em',
              margin: 0, lineHeight: 1.1,
            }}>
              Cómo funciona
            </h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
            gap: 14,
          }}>
            {([
              { n: '01', title: 'Te registras', desc: 'Crea tu cuenta y activa tu link de referido desde el panel. Gratis, sin letra chica.' },
              { n: '02', title: 'Compartes tu link', desc: 'Por WhatsApp, Instagram, tu newsletter o donde tengas audiencia. Sin límite de referidos.' },
              { n: '03', title: 'Tu audiencia compra', desc: '90 días de ventana desde el primer clic. Tu audiencia decide cuándo viajar, no nosotros.' },
              { n: '04', title: 'Cobras cada mes', desc: 'Ves tu comisión acumulada y cuánto generaste para Raíz del Lugar, todo en tu panel.' },
            ] as const).map(step => (
              <div key={step.n} style={{
                background: '#fff', border: '1.5px solid #ecdcc2', borderRadius: 22,
                padding: 'clamp(18px,2.2vw,26px)',
              }}>
                <div style={{ marginBottom: 14 }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: '50%',
                    background: '#0d3b54', color: '#d3f00a',
                    fontFamily: 'var(--font-mono)', fontSize: 11.5, fontWeight: 700,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    {step.n}
                  </div>
                </div>
                <div style={{
                  fontFamily: 'var(--font-bricolage)', fontWeight: 800,
                  fontSize: 17, marginBottom: 8, color: '#0d3b54',
                }}>
                  {step.title}
                </div>
                <div style={{ fontSize: 13.5, color: '#6a7a82', lineHeight: 1.55 }}>
                  {step.desc}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── 5. CTA final ── */}
        <section style={{
          background: 'linear-gradient(145deg,#0d3b54,#134b66)',
          borderRadius: 24,
          padding: 'clamp(36px,4vw,56px) clamp(24px,4vw,48px)',
          textAlign: 'center',
        }}>
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: 10.5, letterSpacing: '.12em',
            textTransform: 'uppercase', color: 'rgba(211,240,10,.85)', marginBottom: 14,
          }}>
            ¿Listo para empezar?
          </div>
          <h2 style={{
            fontFamily: 'var(--font-bricolage)', fontWeight: 800,
            fontSize: 'clamp(24px,3.5vw,40px)', color: '#fff',
            letterSpacing: '-.03em', margin: '0 0 14px', lineHeight: 1.1,
          }}>
            Comparte UAIRA.<br />Gana con cada viaje.
          </h2>

          <p style={{
            fontSize: 14, lineHeight: 1.65,
            margin: '0 auto 28px', maxWidth: 560,
            color: 'rgba(255,255,255,.88)',
            borderLeft: '3px solid #d3f00a',
            paddingLeft: 14, textAlign: 'left',
          }}>
            No promuevas solo una eSIM más. Cada venta que generas también financia comunidades reales en el destino. Algo que ningún otro programa de afiliados de este sector ofrece.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center', marginBottom: 16 }}>
            {user ? (
              <Link href="/afiliados" style={{
                background: '#d3f00a', color: '#0d3b54',
                fontWeight: 700, fontSize: 16, padding: '15px 28px',
                borderRadius: 100, textDecoration: 'none',
              }}>
                Ir a mi panel →
              </Link>
            ) : (
              <>
                <Link href="/signup" style={{
                  background: '#d3f00a', color: '#0d3b54',
                  fontWeight: 700, fontSize: 16, padding: '15px 28px',
                  borderRadius: 100, textDecoration: 'none',
                }}>
                  Únete al programa →
                </Link>
                <Link href="/login" style={{
                  background: 'rgba(255,255,255,.12)', color: '#fff',
                  border: '1px solid rgba(255,255,255,.28)',
                  fontWeight: 700, fontSize: 14.5, padding: '13px 20px',
                  borderRadius: 100, textDecoration: 'none',
                }}>
                  Ya tengo cuenta
                </Link>
              </>
            )}
          </div>

          <p style={{
            margin: 0,
            fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '.05em',
            color: 'rgba(255,255,255,.38)',
          }}>
            Sin costo. Sin mínimos. Cancela cuando quieras.
          </p>
        </section>

      </div>
    </div>
  )
}
