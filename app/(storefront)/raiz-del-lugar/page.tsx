// TODO: Programa social masGlobal — esta página pertenecía a "Raíz del Lugar" de UAIRA.
// Conservada para referencia. Reemplazar con el programa de impacto de masGlobal cuando esté definido.
// Por ahora redirige al inicio.

import { redirect } from 'next/navigation'
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import Link from 'next/link'

export const metadata = {
  title: 'masGlobal',
  description: 'eSIM global al instante para mas de 200 destinos.',
}

export default function RaizDelLugarPage() {
  redirect('/')
}

// ── CONTENIDO ORIGINAL UAIRA — preservado para referencia al definir el programa masGlobal ──

// ── Step icons — Cómo funciona ────────────────────────────────────────────

function SimIcon() {
  return (
    <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true">
      <path
        d="M9 10 L15 3 H29 A2 2 0 0 1 31 5 V29 A2 2 0 0 1 29 31 H5 A2 2 0 0 1 3 29 V12 Z"
        stroke="#1B1F3B" strokeWidth="1.6" strokeLinejoin="round"
      />
      <rect x="10" y="15" width="14" height="10" rx="2" stroke="#1B1F3B" strokeWidth="1.6"/>
      <line x1="10" y1="20" x2="24" y2="20" stroke="#1B1F3B" strokeWidth="1.4"/>
      <line x1="17" y1="15" x2="17" y2="25" stroke="#1B1F3B" strokeWidth="1.4"/>
    </svg>
  )
}

function PieIcon() {
  return (
    <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true">
      <circle cx="17" cy="17" r="13" stroke="#1B1F3B" strokeWidth="1.6"/>
      {/* ~72° wedge (1/5) starting from 12 o'clock, clockwise */}
      <path
        d="M17 4 A13 13 0 0 1 29.4 13.5 L17 17 Z"
        fill="#1B1F3B" fillOpacity="0.15" stroke="#1B1F3B" strokeWidth="1.4" strokeLinejoin="round"
      />
      <line x1="17" y1="4" x2="17" y2="17" stroke="#1B1F3B" strokeWidth="1.4"/>
    </svg>
  )
}

function OrgIcon() {
  return (
    <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true">
      <circle cx="17" cy="7" r="3.5" stroke="#1B1F3B" strokeWidth="1.6"/>
      <circle cx="8"  cy="27" r="3"   stroke="#1B1F3B" strokeWidth="1.6"/>
      <circle cx="26" cy="27" r="3"   stroke="#1B1F3B" strokeWidth="1.6"/>
      <line x1="17" y1="10.5" x2="17" y2="17" stroke="#1B1F3B" strokeWidth="1.6"/>
      <circle cx="17" cy="17" r="2.5" fill="#1B1F3B"/>
      <line x1="15" y1="18.8" x2="10" y2="24.2" stroke="#1B1F3B" strokeWidth="1.6"/>
      <line x1="19" y1="18.8" x2="24" y2="24.2" stroke="#1B1F3B" strokeWidth="1.6"/>
    </svg>
  )
}

// ── Pillar icons — grayscale geometric ───────────────────────────────────

function CompassIcon() {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true">
      <circle cx="15" cy="15" r="12" stroke="#6F7271" strokeWidth="1.5"/>
      <line x1="15" y1="3"    x2="15" y2="6.5"  stroke="#6F7271" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="15" y1="23.5" x2="15" y2="27"   stroke="#6F7271" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="3"  y1="15"   x2="6.5" y2="15"  stroke="#6F7271" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="23.5" y1="15" x2="27" y2="15"   stroke="#6F7271" strokeWidth="1.5" strokeLinecap="round"/>
      {/* North needle — darker */}
      <path d="M15 15 L12.5 13 L15 7 L17.5 13 Z" fill="#6F7271" fillOpacity="0.75" stroke="none"/>
      {/* South needle — lighter */}
      <path d="M15 15 L17.5 17 L15 23 L12.5 17 Z" fill="#6F7271" fillOpacity="0.2" stroke="none"/>
    </svg>
  )
}

function LeafIcon() {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true">
      <line x1="15" y1="27" x2="15" y2="14" stroke="#6F7271" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M15 14 C15 14 5 11 7 4 C7 4 15 4 15 14 Z"
        stroke="#6F7271" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M15 14 C15 14 25 11 23 4 C23 4 15 4 15 14 Z"
        stroke="#6F7271" strokeWidth="1.5" strokeLinejoin="round"/>
    </svg>
  )
}

function CoinIcon() {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true">
      <circle cx="15" cy="15" r="11" stroke="#6F7271" strokeWidth="1.5"/>
      <circle cx="15" cy="15" r="7.5" stroke="#6F7271" strokeWidth="1" strokeOpacity="0.45"/>
      <line x1="11" y1="15" x2="19" y2="15" stroke="#6F7271" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="15" y1="11" x2="15" y2="19" stroke="#6F7271" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  )
}

// ── Data ─────────────────────────────────────────────────────────────────

const HOW_STEPS = [
  {
    Icon: SimIcon,
    num: '01',
    title: 'Compras una eSIM para tu destino',
    desc: 'Eliges un plan para el país o región al que viajas. El precio que ves es el precio final: el 5% ya está incluido, no es un cargo adicional.',
  },
  {
    Icon: PieIcon,
    num: '02',
    title: 'El 5% se separa automáticamente',
    desc: 'De cada compra completada, el 5% del valor total se destina al fondo de Raíz del Lugar. Funciona con cualquier plan, de cualquier destino.',
  },
  {
    Icon: OrgIcon,
    num: '03',
    title: 'Se canaliza a organizaciones locales verificadas',
    desc: 'Los fondos acumulados se dirigen a iniciativas verificadas en los destinos cubiertos: comunidades de guías locales, artesanos, conservación de ecosistemas, u otros proyectos según la campaña activa.',
  },
]

const PILLARS = [
  {
    Icon: CompassIcon,
    title: 'Turismo Sustentable',
    desc: 'El turismo sustentable representa el equilibrio entre el deseo de explorar y la responsabilidad de proteger. Es un modelo de viaje consciente que respeta la identidad cultural, minimiza la huella del visitante y transforma el traslado global en un intercambio ético, asegurando que los destinos mantengan su esencia para las futuras generaciones.',
  },
  {
    Icon: LeafIcon,
    title: 'Preservación del Ecosistema',
    desc: 'La preservación del ecosistema es el compromiso activo con la restauración y el cuidado de la biodiversidad. Ante la presión del turismo masivo, financiamos proyectos de conservación y turismo regenerativo que protegen áreas naturales, salvan recursos vitales y devuelven la salud a los entornos naturales que nos reciben.',
  },
  {
    Icon: CoinIcon,
    title: 'Economía Local',
    desc: 'La economía local es el motor que sostiene la vida comunitaria en las regiones de acogida. Al canalizar recursos directamente a guías independientes, artesanos y emprendimientos familiares, garantizamos ingresos justos y reducimos la brecha de desigualdad, logrando que los beneficios del turismo permanezcan verdaderamente en las manos de quienes habitan el territorio.',
  },
]

// ── CONTENIDO ORIGINAL — preservado para referencia al definir el programa masGlobal ──
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function RaizDelLugarOriginalContent() {
  return (
    <div style={{ background: '#F4F4F4', color: '#1B1F3B', fontFamily: 'var(--font-sans)' }}>

      {/* ── Hero ── */}
      <section style={{
        background: 'linear-gradient(160deg,#1B1F3B,#1B1F3B)',
        color: '#fff',
        padding: 'clamp(52px,7vw,88px) clamp(20px,5vw,40px)',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          backgroundImage: 'repeating-linear-gradient(135deg, rgba(255,255,255,.04) 0 2px, transparent 2px 11px)',
        }} />
        <div style={{ maxWidth: 820, margin: '0 auto', position: 'relative' }}>
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '.16em',
            textTransform: 'uppercase', color: 'rgba(211,240,10,.9)', marginBottom: 18,
          }}>
            Programa de impacto
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: 20, justifyContent: 'space-between' }}>
            <div style={{ flex: '1 1 400px' }}>
              <h1 style={{
                fontFamily: 'var(--font-bricolage)', fontWeight: 800,
                fontSize: 'clamp(36px,5.5vw,60px)', letterSpacing: '-.04em',
                margin: '0 0 16px', lineHeight: .9,
              }}>
                Raíz del Lugar
              </h1>
              <p style={{ fontSize: 'clamp(15px,1.4vw,18px)', color: 'rgba(255,255,255,.85)', lineHeight: 1.55, maxWidth: 520, margin: 0 }}>
                El 5% de cada eSIM que compras se destina a proyectos sociales y medioambientales en los destinos según la campaña activa.
              </p>
            </div>
            <div style={{
              width: 100, height: 100, flexShrink: 0,
              borderRadius: '50%', border: '3px solid #FFB100',
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              transform: 'rotate(-8deg)', marginTop: 10,
            }}>
              <span style={{ fontFamily: 'var(--font-bricolage)', fontWeight: 800, fontSize: 36, lineHeight: 1, color: '#FFB100' }}>5%</span>
              <span style={{ fontSize: 9.5, color: 'rgba(255,255,255,.75)', fontWeight: 600, letterSpacing: '.06em', textTransform: 'uppercase' }}>
                de tu compra
              </span>
            </div>
          </div>
        </div>
      </section>

      <div style={{ maxWidth: 860, margin: '0 auto', padding: '0 clamp(20px,5vw,40px) 80px' }}>

        {/* ── ¿Qué nos motiva? ── */}
        <section style={{ margin: 'clamp(36px,4vw,56px) 0' }}>
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '.14em',
            textTransform: 'uppercase', color: '#a08a6a', marginBottom: 18,
          }}>
            ¿Qué nos motiva?
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, fontSize: 'clamp(15px,1.2vw,17px)', color: '#6F7271', lineHeight: 1.7 }}>
            <p style={{ margin: 0 }}>
              Nos mueve la convicción de que viajar debe dejar el mundo mejor de como lo encontramos. A través de nuestras propias experiencias, hemos visto cómo los destinos más asombrosos del planeta y las comunidades que los habitan a menudo enfrentan presiones ambientales y sociales silenciosas que amenazan su futuro.
            </p>
            <p style={{ margin: 0 }}>
              Entendemos que la economía local y la salud de los ecosistemas son el corazón de cada viaje. Por eso creamos Raíz del Lugar.
            </p>
            <p style={{ margin: 0 }}>
              Nos motiva transformar un gesto tan cotidiano como conectarse a internet en un acto de apoyo colectivo. Mientras que la conectividad tradicional se limita a ofrecer datos, nosotros elegimos conectar conciencias: al elegir nuestra eSIM, el 5% de tu compra se destina directamente a ONGs globales que protegen la naturaleza y mejoran la calidad de vida local. Nos motiva saber que, juntos, cada conexión es un voto a favor del turismo sustentable.
            </p>
          </div>
        </section>

        {/* ── Cómo funciona ── */}
        <section style={{ marginBottom: 'clamp(36px,4vw,56px)' }}>
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '.14em',
            textTransform: 'uppercase', color: '#a08a6a', marginBottom: 18,
          }}>
            Cómo funciona
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
            {HOW_STEPS.map(({ Icon, num, title, desc }) => (
              <div key={num} style={{
                flex: '1 1 230px',
                background: '#fff', border: '1.5px solid #E0E0E0', borderRadius: 20,
                padding: 'clamp(18px,2vw,24px)',
              }}>
                <div style={{
                  fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700,
                  color: '#a08a6a', marginBottom: 14, letterSpacing: '.06em',
                }}>
                  {num}
                </div>
                <div style={{ marginBottom: 14 }}>
                  <Icon />
                </div>
                <div style={{
                  fontFamily: 'var(--font-bricolage)', fontWeight: 800,
                  fontSize: 'clamp(15px,1.3vw,17px)', color: '#1B1F3B', marginBottom: 8, lineHeight: 1.2,
                }}>
                  {title}
                </div>
                <div style={{ fontSize: 13.5, color: '#6F7271', lineHeight: 1.6 }}>{desc}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Nuestros Pilares ── */}
        <section style={{ marginBottom: 'clamp(36px,4vw,56px)' }}>
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '.14em',
            textTransform: 'uppercase', color: '#a08a6a', marginBottom: 18,
          }}>
            Nuestros pilares
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
            {PILLARS.map(({ Icon, title, desc }) => (
              <div key={title} style={{
                flex: '1 1 230px',
                background: '#fff', border: '1.5px solid #E0E0E0', borderRadius: 20,
                padding: 'clamp(18px,2vw,24px)',
              }}>
                <div style={{ marginBottom: 14 }}>
                  <Icon />
                </div>
                <div style={{
                  fontFamily: 'var(--font-bricolage)', fontWeight: 800,
                  fontSize: 'clamp(15px,1.3vw,17px)', color: '#1B1F3B', marginBottom: 10, lineHeight: 1.2,
                }}>
                  {title}
                </div>
                <div style={{ fontSize: 13.5, color: '#6F7271', lineHeight: 1.65 }}>{desc}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Cierre — identidad latinoamericana ── */}
        <section style={{
          background: 'linear-gradient(160deg,#1B1F3B,#252a4d)',
          borderRadius: 24, overflow: 'hidden',
          marginBottom: 'clamp(36px,4vw,56px)',
        }}>
          <div style={{ padding: 'clamp(24px,3vw,40px)' }}>
            <div style={{
              fontFamily: 'var(--font-mono)', fontSize: 10.5, letterSpacing: '.14em',
              textTransform: 'uppercase', color: 'rgba(211,240,10,.85)', marginBottom: 14,
            }}>
              Comunidad
            </div>
            <h2 style={{
              fontFamily: 'var(--font-bricolage)', fontWeight: 800,
              fontSize: 'clamp(22px,3vw,32px)', color: '#fff',
              letterSpacing: '-.025em', margin: '0 0 18px', lineHeight: 1.05,
            }}>
              Tu eSIM conecta el mundo y apoya a nuestra región
            </h2>

            <p style={{ fontSize: 'clamp(14px,1.2vw,16px)', color: 'rgba(255,255,255,.82)', lineHeight: 1.65, margin: '0 0 14px' }}>
              UAIRA nació desde nuestra identidad latinoamericana. Sin importar si tu próximo destino es Europa, Asia, América del Norte o cualquier rincón del planeta, tu viaje tiene un retorno directo: una parte de tu compra regresa a nuestra región en forma de apoyo concreto a la preservación de sus comunidades y ecosistemas más vulnerables.
            </p>
            <p style={{ fontSize: 'clamp(14px,1.2vw,16px)', color: 'rgba(255,255,255,.82)', lineHeight: 1.65, margin: '0 0 24px' }}>
              No importa si adquieres tu eSIM para viajar a Italia, Japón o Canadá: si eres parte de nuestra comunidad global y viajas con propósito, el 5% del valor total de tu plan se destina directamente al fondo de impacto de Raíz del Lugar.
            </p>

            {/* Transparency note */}
            <div style={{
              background: 'rgba(211,240,10,.09)', border: '1px solid rgba(211,240,10,.22)',
              borderRadius: 14, padding: '16px 20px', marginBottom: 20,
            }}>
              <div style={{
                fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '.1em',
                textTransform: 'uppercase', color: '#FFB100', marginBottom: 8,
              }}>
                Transparencia
              </div>
              <p style={{ fontSize: 13.5, color: 'rgba(255,255,255,.78)', lineHeight: 1.6, margin: 0 }}>
                La confianza de nuestra comunidad es lo más importante. Los fondos derivados de cada compra se acumulan y resguardan de manera transparente en un fondo dedicado. En cuanto los convenios sean suscritos, publicaremos formalmente los nombres de las entidades aliadas con indicadores de impacto. Buscamos organizaciones que impulsen el cambio sistémico, claro y diseñado desde las propias comunidades.
              </p>
            </div>

            {/* Contact */}
            <p style={{ fontSize: 14, color: 'rgba(255,255,255,.65)', lineHeight: 1.6, margin: 0 }}>
              Si tu organización trabaja con programas alineados a nuestros pilares, queremos conocerte.{' '}
              <a
                href="mailto:hola@uaira.mx"
                style={{ color: '#FFB100', fontWeight: 700, textDecoration: 'none' }}
              >
                Escríbenos a hola@uaira.mx
              </a>
            </p>
          </div>
        </section>

        {/* ── CTA ── */}
        <section style={{
          background: '#FFB100', borderRadius: 24,
          padding: 'clamp(26px,3vw,40px)',
          display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 20, justifyContent: 'space-between',
        }}>
          <div>
            <div style={{
              fontFamily: 'var(--font-mono)', fontSize: 10.5, letterSpacing: '.12em',
              textTransform: 'uppercase', color: '#1B1F3B', marginBottom: 8,
            }}>
              Cada eSIM cuenta
            </div>
            <h2 style={{
              fontFamily: 'var(--font-bricolage)', fontWeight: 800,
              fontSize: 'clamp(22px,3vw,30px)', color: '#1B1F3B',
              letterSpacing: '-.025em', margin: '0 0 8px',
            }}>
              Elige tu plan. El 5% llega al destino contigo.
            </h2>
            <p style={{ fontSize: 14, color: '#1B1F3B', margin: 0 }}>
              Sin cargos extra. Sin complicaciones.
            </p>
          </div>
          <Link
            href="/planes"
            style={{
              background: '#1B1F3B', color: '#FFB100',
              fontWeight: 700, fontSize: 16, padding: '15px 26px',
              borderRadius: 100, textDecoration: 'none', whiteSpace: 'nowrap',
            }}
          >
            Ver planes →
          </Link>
        </section>

      </div>
    </div>
  )
}
