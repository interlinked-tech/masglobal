import Link from 'next/link'
import { Zap, Smartphone, ShieldCheck, Globe, AlertTriangle, Check, X } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export const metadata = {
  title: '¿Qué es una eSIM?',
  description: 'Aprende qué es una eSIM, cómo funciona y por qué es mejor que una SIM física cuando viajas al extranjero.',
}

const BENEFITS: { Icon: LucideIcon; title: string; desc: string }[] = [
  {
    Icon: Zap,
    title: 'Activación en segundos',
    desc: 'Escaneas un QR y tienes datos móviles. Sin tienda, sin mensajería, sin espera.',
  },
  {
    Icon: Smartphone,
    title: 'Dual SIM real',
    desc: 'Tu número local sigue activo. La eSIM viaja contigo, tu SIM física se queda en casa.',
  },
  {
    Icon: ShieldCheck,
    title: 'Sin tarjeta que perder',
    desc: 'Nada que guardar, doblar ni extraviar. Todo digital, siempre en tu teléfono.',
  },
  {
    Icon: Globe,
    title: '+200 destinos',
    desc: 'Un plan para casi cualquier parte del mundo, desde México hasta Japón o el Caribe.',
  },
]

const STEPS = [
  {
    n: '01',
    title: 'Elige tu plan',
    desc: 'Selecciona el país o región y el paquete de datos. Paga con tarjeta de forma segura.',
  },
  {
    n: '02',
    title: 'Recibe el QR por email',
    desc: 'En cuestión de segundos recibirás un código QR y tu ICCID en tu correo.',
  },
  {
    n: '03',
    title: 'Instala antes de salir',
    desc: 'Ve a Ajustes → Datos móviles → Añadir plan. Escanea el QR con Wi-Fi en casa o el aeropuerto.',
  },
  {
    n: '04',
    title: 'Activa al aterrizar',
    desc: 'Enciende la eSIM en Ajustes. Tu teléfono se conectará solo a la red local. Listo.',
  },
]

const COMPARE = [
  { feat: 'Activación', esim: 'Inmediata (QR)', sim: 'Días de espera o tienda' },
  { feat: 'Sin cambiar tarjeta', esim: true, sim: false },
  { feat: 'Mantén tu número activo', esim: true, sim: false },
  { feat: 'Múltiples planes guardados', esim: true, sim: false },
  { feat: 'Compatible con todos los móviles', esim: false, sim: true },
  { feat: 'Riesgo de perder la tarjeta', esim: false, sim: true },
]

const BRANDS = [
  { brand: 'iPhone', models: 'XS, XR y posteriores: iPhone 11, 12, 13, 14, 15, 16 y sus variantes (Pro, Plus, Pro Max, Mini)' },
  { brand: 'Samsung Galaxy', models: 'S20, S21, S22, S23, S24, Z Fold, Z Flip y superiores' },
  { brand: 'Google Pixel', models: 'Pixel 3 y posteriores: Pixel 4, 5, 6, 7, 8, 9' },
]

function CheckBadge({ ok }: { ok: boolean }) {
  return ok
    ? <Check size={16} color="#1c6b3f" strokeWidth={2.5} />
    : <X size={16} color="#ecdcc2" strokeWidth={2.5} />
}

export default function QueEsEsimPage() {
  return (
    <div style={{ background: '#fbf3e4', color: '#0d3b54', fontFamily: 'var(--font-sans)' }}>

      {/* Hero */}
      <section style={{
        background: 'linear-gradient(160deg,#0d3b54,#134b66)',
        color: '#fff', padding: 'clamp(52px,7vw,88px) clamp(20px,5vw,40px)',
        textAlign: 'center',
      }}>
        <div style={{ maxWidth: 700, margin: '0 auto' }}>
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '.16em',
            textTransform: 'uppercase', color: 'rgba(211,240,10,.9)', marginBottom: 18,
          }}>
            Guía completa
          </div>
          <h1 style={{
            fontFamily: 'var(--font-bricolage)', fontWeight: 800,
            fontSize: 'clamp(34px,5.5vw,62px)', letterSpacing: '-.035em',
            margin: '0 0 18px', lineHeight: .92,
          }}>
            ¿Qué es una eSIM?
          </h1>
          <p style={{ fontSize: 'clamp(15px,1.5vw,18px)', color: 'rgba(255,255,255,.82)', lineHeight: 1.55, maxWidth: 560, margin: '0 auto' }}>
            Una SIM integrada en tu teléfono. Sin tarjeta física, sin visitar tiendas, sin esperar días. Datos móviles en otro país en cuestión de segundos.
          </p>
        </div>
      </section>

      <div style={{ maxWidth: 820, margin: '0 auto', padding: '0 clamp(20px,5vw,40px) 80px' }}>

        {/* Definition block */}
        <section style={{
          background: '#0d3b54', borderRadius: 24, color: '#fff',
          padding: 'clamp(28px,3.5vw,44px)',
          margin: 'clamp(24px,3vw,40px) 0',
        }}>
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: 10.5, letterSpacing: '.12em',
            textTransform: 'uppercase', color: '#d3f00a', marginBottom: 14,
          }}>
            La versión simple
          </div>
          <p style={{ fontSize: 'clamp(15px,1.4vw,17.5px)', color: 'rgba(255,255,255,.9)', lineHeight: 1.6, margin: '0 0 14px' }}>
            Tu teléfono necesita una SIM para conectarse a una red móvil. La SIM tradicional es esa pequeña tarjeta de plástico. Una <strong style={{ color: '#d3f00a' }}>eSIM (SIM embebida)</strong> hace exactamente lo mismo, pero está soldada dentro del teléfono de fábrica, no hay ranura, no hay tarjeta física.
          </p>
          <p style={{ fontSize: 'clamp(15px,1.4vw,17.5px)', color: 'rgba(255,255,255,.9)', lineHeight: 1.6, margin: 0 }}>
            Activar un plan en una eSIM es como instalar una app: escaneas un código QR y listo. En segundos tienes datos móviles activos en otro país.
          </p>
        </section>

        {/* Benefits */}
        <section style={{ marginBottom: 'clamp(36px,4vw,56px)' }}>
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '.14em',
            textTransform: 'uppercase', color: '#a08a6a', marginBottom: 14,
          }}>
            Por qué eSIM
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            {BENEFITS.map(({ Icon, title, desc }) => (
              <div key={title} style={{
                flex: '1 1 220px',
                background: '#fff', border: '1.5px solid #ecdcc2', borderRadius: 18,
                padding: 'clamp(16px,2vw,22px)',
              }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 12, marginBottom: 14,
                  background: '#eef4f1', display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Icon size={20} color="#2f6f4e" strokeWidth={1.8} />
                </div>
                <div style={{ fontFamily: 'var(--font-bricolage)', fontWeight: 800, fontSize: 16.5, marginBottom: 6 }}>
                  {title}
                </div>
                <div style={{ fontSize: 13.5, color: '#6a7a82', lineHeight: 1.5 }}>{desc}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Steps */}
        <section style={{ marginBottom: 'clamp(36px,4vw,56px)' }}>
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '.14em',
            textTransform: 'uppercase', color: '#a08a6a', marginBottom: 14,
          }}>
            Cómo funciona
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {STEPS.map((step, i) => (
              <div key={step.n} style={{ display: 'flex', gap: 18, position: 'relative' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
                  <div style={{
                    width: 42, height: 42, borderRadius: '50%',
                    background: '#0d3b54', color: '#d3f00a',
                    fontFamily: 'var(--font-mono)', fontSize: 11.5, fontWeight: 700,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    {step.n}
                  </div>
                  {i < STEPS.length - 1 && (
                    <div style={{ width: 1.5, flex: 1, minHeight: 24, background: '#e4d9c5', margin: '6px 0' }} />
                  )}
                </div>
                <div style={{ paddingBottom: i < STEPS.length - 1 ? 22 : 0, paddingTop: 10 }}>
                  <div style={{ fontFamily: 'var(--font-bricolage)', fontWeight: 800, fontSize: 17, marginBottom: 5 }}>
                    {step.title}
                  </div>
                  <div style={{ fontSize: 13.5, color: '#6a7a82', lineHeight: 1.55 }}>{step.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Comparison table */}
        <section style={{ marginBottom: 'clamp(36px,4vw,56px)' }}>
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '.14em',
            textTransform: 'uppercase', color: '#a08a6a', marginBottom: 14,
          }}>
            eSIM vs SIM física
          </div>
          <div style={{ background: '#fff', border: '1.5px solid #ecdcc2', borderRadius: 20, overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13.5 }}>
              <thead>
                <tr style={{ background: '#f5ede0' }}>
                  <th style={{ textAlign: 'left', padding: '13px 18px', fontWeight: 700, color: '#6a7a82', fontSize: 12 }}>Característica</th>
                  <th style={{ textAlign: 'center', padding: '13px 14px', fontWeight: 800, color: '#0d3b54', fontSize: 13 }}>eSIM</th>
                  <th style={{ textAlign: 'center', padding: '13px 14px', fontWeight: 600, color: '#9aa6ac', fontSize: 12 }}>SIM física</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE.map((row, i) => (
                  <tr key={row.feat} style={{ borderTop: '1px solid #f1e8d8', background: i % 2 === 0 ? '#fff' : '#fdf8f0' }}>
                    <td style={{ padding: '12px 18px', color: '#3f5560', fontWeight: 600 }}>{row.feat}</td>
                    <td style={{ padding: '12px 14px', textAlign: 'center' }}>
                      {typeof row.esim === 'boolean' ? <CheckBadge ok={row.esim} /> : (
                        <span style={{ fontWeight: 700, fontSize: 13 }}>{row.esim}</span>
                      )}
                    </td>
                    <td style={{ padding: '12px 14px', textAlign: 'center' }}>
                      {typeof row.sim === 'boolean' ? <CheckBadge ok={row.sim} /> : (
                        <span style={{ color: '#9aa6ac', fontSize: 13 }}>{row.sim}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Compatibility */}
        <section style={{ marginBottom: 'clamp(36px,4vw,56px)' }}>
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '.14em',
            textTransform: 'uppercase', color: '#a08a6a', marginBottom: 14,
          }}>
            ¿Mi teléfono es compatible?
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 18 }}>
            {BRANDS.map(b => (
              <div key={b.brand} style={{
                flex: '1 1 220px',
                background: '#fff', border: '1.5px solid #ecdcc2', borderRadius: 16, padding: '16px 18px',
              }}>
                <div style={{ fontFamily: 'var(--font-bricolage)', fontWeight: 800, fontSize: 16, marginBottom: 6 }}>
                  {b.brand}
                </div>
                <div style={{ fontSize: 12.5, color: '#6a7a82', lineHeight: 1.5 }}>{b.models}</div>
              </div>
            ))}
          </div>

          {/* Callout */}
          <div style={{
            background: '#d3f00a', borderRadius: 16, padding: '16px 20px',
            display: 'flex', gap: 14, alignItems: 'flex-start',
          }}>
            <AlertTriangle size={20} color="#0d3b54" strokeWidth={2} style={{ flexShrink: 0, marginTop: 2 }} />
            <div style={{ fontSize: 13.5, color: '#0d3b54', lineHeight: 1.55 }}>
              <strong>Importante:</strong> tu teléfono debe estar <strong>desbloqueado de red</strong>. Si lo compraste con un operador (Telcel, AT&T, Movistar…) y nunca lo desbloqueaste, contacta a tu operador antes de viajar: es gratuito en la mayoría de casos una vez terminado el contrato.
            </div>
          </div>
        </section>

        {/* CTA */}
        <section style={{
          background: 'linear-gradient(145deg,#0d3b54,#134b66)',
          borderRadius: 24, padding: 'clamp(28px,3vw,40px)',
          display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 22,
          justifyContent: 'space-between',
        }}>
          <div>
            <div style={{
              fontFamily: 'var(--font-mono)', fontSize: 10.5, letterSpacing: '.12em',
              textTransform: 'uppercase', color: '#d3f00a', marginBottom: 10,
            }}>
              Listo para conectarte
            </div>
            <h2 style={{
              fontFamily: 'var(--font-bricolage)', fontWeight: 800, fontSize: 'clamp(22px,3vw,30px)',
              color: '#fff', margin: '0 0 8px',
            }}>
              Elige tu destino y viaja conectado
            </h2>
            <p style={{ fontSize: 14, color: 'rgba(255,255,255,.75)', margin: 0 }}>
              Más de 200 destinos. Pago seguro. QR en segundos.
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <Link
              href="/planes"
              style={{
                background: '#f9100c', color: '#fff',
                fontWeight: 700, fontSize: 15, padding: '14px 22px',
                borderRadius: 100, textDecoration: 'none', whiteSpace: 'nowrap',
                boxShadow: '0 6px 14px -4px rgba(249,16,12,.5)',
              }}
            >
              Ver planes →
            </Link>
            <Link
              href="/ayuda"
              style={{
                background: 'rgba(255,255,255,.12)', color: '#fff',
                border: '1px solid rgba(255,255,255,.25)',
                fontWeight: 700, fontSize: 14.5, padding: '13px 18px',
                borderRadius: 100, textDecoration: 'none', whiteSpace: 'nowrap',
              }}
            >
              Centro de ayuda
            </Link>
          </div>
        </section>

      </div>
    </div>
  )
}
