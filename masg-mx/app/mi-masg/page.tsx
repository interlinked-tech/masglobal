'use client'

import { useState } from 'react'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'

const H = "var(--font-heading, 'Plus Jakarta Sans', sans-serif)"

// ─────────────────────────────────────────────────────────────────────────────
// Mock data — reemplazar con queries reales de Supabase cuando el backend esté listo.
// Ver comentarios TODO a lo largo del archivo para los puntos exactos de integración.
// ─────────────────────────────────────────────────────────────────────────────

const MOCK_USER = {
  nombre:   'Carla',
  apellido: 'Domínguez',
  email:    'od@interlinked.mx',
}

const MOCK_LINES = [
  { number: '099 845 5347', plan: 'másG Full · eSIM',        status: 'Activa',     iconColor: '#E9004C',  statusColor: '#2FAE66',  statusBg: 'rgba(47,174,102,0.1)' },
  { number: 'Travel eSIM · México', plan: 'Vence en 4 días', status: 'Por vencer', iconColor: '#FF6B1A',  statusColor: '#B7883E',  statusBg: 'rgba(255,107,26,0.1)' },
]

const MOCK_CONSUMO = [
  { label: 'Datos libres', value: '7.2',     total: '12 GB', barPct: 60,  barColor: '#E9004C' },
  { label: 'Datos RRSS',  value: 'Ilimitado', total: null,   barPct: 100, barColor: '#FF6B1A' },
  { label: 'Minutos',     value: 'Ilimitado', total: null,   barPct: 100, barColor: '#FF6B1A' },
  { label: 'SMS',         value: 'Ilimitado', total: null,   barPct: 100, barColor: '#FF6B1A' },
]

const MOCK_STATS = [
  { label: 'Referidos totales',    value: '38',     color: '#141310' },
  { label: 'Activos este mes',     value: '12',     color: '#141310' },
  { label: 'Comisión por referido', value: '$2.00', color: '#FF6B1A' },
  { label: 'Ganancias del mes',    value: '$76.00', color: '#E9004C' },
]

const MOCK_REFERIDOS = [
  { nombre: 'Juan P.',   fecha: '02 ago', status: 'Activo',    statusColor: '#2FAE66' },
  { nombre: 'María G.',  fecha: '29 jul', status: 'Activo',    statusColor: '#2FAE66' },
  { nombre: 'Diego R.',  fecha: '21 jul', status: 'Pendiente', statusColor: '#B7B5AE' },
]

const REFERRAL_LINK = 'masg.mx/ref/carla23'

// ── Helpers ───────────────────────────────────────────────────────────────────

type AuthMode = 'login' | 'register'
type Section  = 'perfil' | 'lineas' | 'consumo' | 'afiliado'

const SIDEBAR_ITEMS: { id: Section; label: string }[] = [
  { id: 'perfil',   label: 'Datos personales' },
  { id: 'lineas',   label: 'Mis líneas'        },
  { id: 'consumo',  label: 'Consumo'           },
  { id: 'afiliado', label: 'Panel de afiliado' },
]

// ── Formulario de login/registro ──────────────────────────────────────────────

function AuthView({ onLogin }: { onLogin: () => void }) {
  const [mode, setMode]   = useState<AuthMode>('login')
  const [loading, setLd]  = useState(false)

  const isLogin = mode === 'login'
  const eyebrow = isLogin ? 'Iniciar sesión' : 'Crear cuenta'
  const heading = isLogin ? 'Qué bueno verte'   : 'Únete a másG'
  const btnLabel = isLogin ? 'Iniciar sesión'   : 'Crear mi cuenta'
  const switchPrompt = isLogin ? '¿Aún no tienes cuenta?' : '¿Ya tienes cuenta?'
  const switchAction = isLogin ? 'Crea una' : 'Inicia sesión'

  // ─────────────────────────────────────────────────────────────────────────
  // TODO: integrar Supabase Auth real
  //
  // Reemplazar este simulador por:
  //   import { createClient } from '@/lib/supabase/client'
  //   const supabase = createClient()
  //   // Login:
  //   const { error } = await supabase.auth.signInWithPassword({ email, password })
  //   // Registro:
  //   const { error } = await supabase.auth.signUp({ email, password, options: { data: { full_name: nombre } } })
  //
  // El estado `loggedIn` de esta página se reemplaza por:
  //   - Server component con cookie de sesión de Supabase (createClient en RSC)
  //   - O bien un useEffect que llama supabase.auth.getUser() en el montaje
  //   - Redirigir al dashboard en / si la sesión ya existe (middleware de Next.js)
  // ─────────────────────────────────────────────────────────────────────────
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLd(true)
    setTimeout(() => { setLd(false); onLogin() }, 900)
  }

  const inputStyle: React.CSSProperties = {
    padding: '14px 16px', borderRadius: '12px',
    border: '1px solid #3A362C', background: '#141310',
    color: '#FFFFFF', fontSize: '14px', fontFamily: 'inherit', outline: 'none', width: '100%',
    boxSizing: 'border-box',
  }
  const labelStyle: React.CSSProperties = {
    fontFamily: H, fontWeight: 600, fontSize: '13px', color: '#D8D6CF',
  }

  return (
    <section style={{
      background: '#141310', padding: '72px 24px',
      minHeight: 'calc(100vh - 65px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <form
        onSubmit={handleSubmit}
        style={{
          maxWidth: '400px', width: '100%',
          background: '#1C1A15', border: '1px solid #2A2820',
          borderRadius: '24px', padding: '40px',
        }}
      >
        <div style={{ fontFamily: H, fontWeight: 700, fontSize: '12px', color: '#FF6B1A', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px' }}>
          {eyebrow}
        </div>
        <h1 style={{ fontFamily: H, fontWeight: 800, fontSize: '26px', color: '#FFFFFF', margin: '0 0 24px' }}>
          {heading}
        </h1>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '8px' }}>
          {!isLogin && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={labelStyle}>Nombre completo</label>
              <input type="text" placeholder="Como quieres que te llamemos" style={inputStyle} />
            </div>
          )}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={labelStyle}>Correo electrónico</label>
            <input type="email" placeholder="tucorreo@email.com" style={inputStyle} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={labelStyle}>Contraseña</label>
            <input type="password" placeholder="••••••••" style={inputStyle} />
          </div>
        </div>

        {isLogin ? (
          <div style={{ textAlign: 'right', margin: '8px 0 20px' }}>
            <a href="#" style={{ fontSize: '12.5px', color: '#B7B5AE', textDecoration: 'none' }}>¿Olvidaste tu contraseña?</a>
          </div>
        ) : (
          <div style={{ marginBottom: '20px' }} />
        )}

        <button
          type="submit"
          disabled={loading}
          style={{
            width: '100%', fontFamily: H, fontWeight: 700, fontSize: '15px',
            padding: '15px', borderRadius: '999px', border: 'none',
            background: loading ? 'rgba(233,0,76,0.5)' : '#E9004C',
            color: '#FFFFFF', cursor: loading ? 'not-allowed' : 'pointer',
            marginBottom: '16px', transition: 'background .2s',
          }}
        >
          {loading ? 'Un momento…' : btnLabel}
        </button>

        <div style={{ textAlign: 'center', fontSize: '13.5px', color: '#B7B5AE' }}>
          {switchPrompt}{' '}
          <button
            type="button"
            onClick={() => setMode(isLogin ? 'register' : 'login')}
            style={{ fontWeight: 700, color: '#E9004C', background: 'none', border: 'none', cursor: 'pointer', padding: 0, fontSize: 'inherit' }}
          >
            {switchAction}
          </button>
        </div>
      </form>
    </section>
  )
}

// ── Dashboard ────────────────────────────────────────────────────────────────

function Dashboard({ onLogout }: { onLogout: () => void }) {
  const [activeSec, setActiveSec] = useState<Section>('perfil')
  const [copied, setCopied]       = useState(false)

  function scrollTo(id: Section) {
    setActiveSec(id)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  function copyLink() {
    navigator.clipboard.writeText(REFERRAL_LINK).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  // Tarjeta de campo de perfil (read-only)
  function Field({ label, value, span2 }: { label: string; value: string; span2?: boolean }) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', ...(span2 ? { gridColumn: 'span 2' } : {}) }}>
        <label style={{ fontFamily: H, fontWeight: 600, fontSize: '13px', color: '#6F7271' }}>{label}</label>
        <div style={{ fontFamily: H, fontWeight: 700, fontSize: '15px', color: '#141310', background: '#FFFFFF', border: '1px solid #E0E0E0', borderRadius: '12px', padding: '14px 16px' }}>
          {value}
        </div>
      </div>
    )
  }

  return (
    <div style={{ background: '#FFFFFF', minHeight: 'calc(100vh - 65px)' }}>
      {/* ── Barra superior del dashboard ── */}
      <section style={{ background: '#141310', padding: '36px 24px' }}>
        <div style={{ maxWidth: '1180px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div style={{ fontFamily: H, fontWeight: 700, fontSize: '12px', color: '#FF6B1A', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '6px' }}>
              Mi másG
            </div>
            <h1 style={{ fontFamily: H, fontWeight: 800, fontSize: '28px', color: '#FFFFFF', margin: 0 }}>
              Hola, {MOCK_USER.nombre} 👋
            </h1>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <Link href="/recarga" style={{ fontFamily: H, fontWeight: 700, fontSize: '14px', padding: '12px 24px', borderRadius: '999px', background: '#E9004C', color: '#FFFFFF', textDecoration: 'none' }}>
              Recargar saldo
            </Link>
            <button
              type="button"
              onClick={onLogout}
              style={{ fontFamily: H, fontWeight: 700, fontSize: '14px', color: '#B7B5AE', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
            >
              Cerrar sesión
            </button>
          </div>
        </div>
      </section>

      {/* ── Layout principal ── */}
      <section style={{ padding: '40px 24px 80px', maxWidth: '1180px', margin: '0 auto' }}>
        <div className="dash-layout" style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: '40px', alignItems: 'start' }}>

          {/* ── SIDEBAR ── */}
          <nav
            className="dash-side"
            aria-label="Secciones de Mi másG"
            style={{ position: 'sticky', top: '88px', display: 'flex', flexDirection: 'column', gap: '4px' }}
          >
            {SIDEBAR_ITEMS.map(({ id, label }) => {
              const active = activeSec === id
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => scrollTo(id)}
                  style={{
                    fontFamily: H, fontWeight: active ? 700 : 600, fontSize: '14px',
                    color: active ? '#141310' : '#6F7271',
                    padding: '10px 14px', borderRadius: '10px',
                    background: active ? '#F4F4F4' : 'transparent',
                    border: 'none', cursor: 'pointer', textAlign: 'left',
                    whiteSpace: 'nowrap', transition: 'background .15s',
                  }}
                >
                  {label}
                </button>
              )
            })}
          </nav>

          {/* ── CONTENIDO ── */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '56px' }}>

            {/* ═══ DATOS PERSONALES ═══ */}
            {/* TODO: reemplazar MOCK_USER con datos reales de supabase.auth.getUser() */}
            <div id="perfil" style={{ scrollMarginTop: '108px' }}>
              <h2 style={{ fontFamily: H, fontWeight: 800, fontSize: '22px', color: '#141310', margin: '0 0 18px' }}>Datos personales</h2>
              <div className="profile-grid" style={{ background: '#F4F4F4', borderRadius: '20px', padding: '28px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <Field label="Nombre"            value={MOCK_USER.nombre} />
                <Field label="Apellido"          value={MOCK_USER.apellido} />
                <Field label="Correo electrónico" value={MOCK_USER.email} span2 />
              </div>
            </div>

            {/* ═══ MIS LÍNEAS ═══ */}
            {/* TODO: reemplazar MOCK_LINES con SELECT de tabla `lines` WHERE user_id = auth.uid() */}
            <div id="lineas" style={{ scrollMarginTop: '108px' }}>
              <h2 style={{ fontFamily: H, fontWeight: 800, fontSize: '22px', color: '#141310', margin: '0 0 18px' }}>Mis líneas</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {MOCK_LINES.map((line, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#F4F4F4', borderRadius: '16px', padding: '18px 22px', flexWrap: 'wrap', gap: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                      <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: `${line.iconColor}1A`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                          <rect x="7" y="2" width="10" height="20" rx="2" stroke={line.iconColor} strokeWidth="1.6" />
                        </svg>
                      </div>
                      <div>
                        <div style={{ fontFamily: H, fontWeight: 700, fontSize: '15px', color: '#141310' }}>{line.number}</div>
                        <div style={{ fontSize: '12.5px', color: '#6F7271' }}>{line.plan}</div>
                      </div>
                    </div>
                    <span style={{ fontFamily: H, fontWeight: 700, fontSize: '12px', color: line.statusColor, background: line.statusBg, padding: '6px 14px', borderRadius: '999px' }}>
                      {line.status}
                    </span>
                  </div>
                ))}
                <Link href="/#paquetes" style={{ alignSelf: 'flex-start', fontFamily: H, fontWeight: 700, fontSize: '14px', color: '#E9004C', textDecoration: 'none' }}>
                  + Agregar otra línea
                </Link>
              </div>
            </div>

            {/* ═══ CONSUMO ═══ */}
            {/* TODO: reemplazar MOCK_CONSUMO con datos reales del proveedor eSIM vía /api/esim/usage */}
            <div id="consumo" style={{ scrollMarginTop: '108px' }}>
              <h2 style={{ fontFamily: H, fontWeight: 800, fontSize: '22px', color: '#141310', margin: '0 0 18px' }}>Consumo · másG Full</h2>
              <div className="consumo-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '14px' }}>
                {MOCK_CONSUMO.map(item => (
                  <div key={item.label} style={{ background: '#F4F4F4', borderRadius: '16px', padding: '20px' }}>
                    <div style={{ fontSize: '12px', color: '#6F7271', marginBottom: '10px' }}>{item.label}</div>
                    <div style={{ fontFamily: H, fontWeight: 800, fontSize: '20px', color: '#141310', marginBottom: '10px', lineHeight: 1 }}>
                      {item.value}
                      {item.total && <span style={{ fontSize: '13px', color: '#B7B5AE', fontWeight: 600 }}> / {item.total}</span>}
                    </div>
                    <div style={{ height: '6px', background: '#EDEDED', borderRadius: '999px', overflow: 'hidden' }}>
                      <div style={{ width: `${item.barPct}%`, height: '100%', background: item.barColor, borderRadius: '999px' }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ═══ PANEL DE AFILIADO ═══ */}
            {/* TODO: reemplazar MOCK_STATS y MOCK_REFERIDOS con SELECT de tabla `referrals` WHERE referrer_id = auth.uid() */}
            <div id="afiliado" style={{ scrollMarginTop: '108px' }}>
              <div style={{ fontFamily: H, fontWeight: 700, fontSize: '13px', color: '#FF6B1A', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px' }}>
                Programa de afiliados
              </div>
              <h2 style={{ fontFamily: H, fontWeight: 800, fontSize: '22px', color: '#141310', margin: '0 0 18px' }}>Panel de afiliado</h2>

              <div style={{ background: '#F4F4F4', borderRadius: '24px', padding: '32px' }}>
                {/* Enlace de referido */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '24px' }}>
                  <div>
                    <div style={{ fontFamily: H, fontWeight: 700, fontSize: '13px', color: '#6F7271', marginBottom: '6px' }}>
                      Tu enlace de referido
                    </div>
                    <div style={{ fontFamily: 'ui-monospace, monospace', fontSize: '14px', color: '#141310', background: '#FFFFFF', border: '1px solid #E0E0E0', borderRadius: '10px', padding: '10px 14px' }}>
                      {REFERRAL_LINK}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={copyLink}
                    style={{
                      fontFamily: H, fontWeight: 700, fontSize: '13px',
                      padding: '12px 20px', borderRadius: '999px', border: 'none',
                      background: copied ? '#2FAE66' : '#E9004C',
                      color: '#FFFFFF', cursor: 'pointer', whiteSpace: 'nowrap',
                      transition: 'background .2s',
                    }}
                  >
                    {copied ? '¡Copiado!' : 'Copiar enlace'}
                  </button>
                </div>

                {/* Stats */}
                <div className="stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '14px', marginBottom: '28px' }}>
                  {MOCK_STATS.map(stat => (
                    <div key={stat.label} style={{ background: '#FFFFFF', borderRadius: '14px', padding: '18px' }}>
                      <div style={{ fontSize: '12px', color: '#6F7271', marginBottom: '6px' }}>{stat.label}</div>
                      <div style={{ fontFamily: H, fontWeight: 800, fontSize: '24px', color: stat.color }}>{stat.value}</div>
                    </div>
                  ))}
                </div>

                {/* Tabla de referidos recientes */}
                <div style={{ fontFamily: H, fontWeight: 700, fontSize: '14px', color: '#141310', marginBottom: '12px' }}>
                  Referidos recientes
                </div>
                <div style={{ background: '#FFFFFF', borderRadius: '14px', overflow: 'hidden' }}>
                  {/* Header de tabla */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr', padding: '12px 18px', fontSize: '12px', fontWeight: 700, color: '#6F7271', textTransform: 'uppercase', letterSpacing: '0.4px', borderBottom: '1px solid #F0F0F0' }}>
                    <span>Nombre</span><span>Fecha</span><span>Estado</span>
                  </div>
                  {MOCK_REFERIDOS.map((ref, i) => (
                    <div
                      key={i}
                      style={{
                        display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr',
                        padding: '14px 18px', fontSize: '13.5px', color: '#141310',
                        borderBottom: i < MOCK_REFERIDOS.length - 1 ? '1px solid #F5F5F5' : 'none',
                        alignItems: 'center',
                      }}
                    >
                      <span>{ref.nombre}</span>
                      <span>{ref.fecha}</span>
                      <span style={{ fontWeight: 700, color: ref.statusColor }}>{ref.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  )
}

// ── Raíz de la página ─────────────────────────────────────────────────────────

export default function MiMasgPage() {
  const [loggedIn, setLoggedIn] = useState(false)

  return (
    <div style={{ fontFamily: `var(--font-body, Inter, sans-serif)`, color: '#141310', minHeight: '100vh' }}>
      <Header />

      {!loggedIn
        ? <AuthView onLogin={() => setLoggedIn(true)} />
        : <Dashboard onLogout={() => setLoggedIn(false)} />
      }

      <Footer />
      <WhatsAppButton />

      {/* Responsive */}
      <style>{`
        @media (max-width:960px) {
          .dash-layout { grid-template-columns: 1fr !important; }
          .dash-side    { position: relative !important; top: 0 !important; flex-direction: row !important; overflow-x: auto !important; gap: 6px !important; }
        }
        @media (max-width:880px) {
          .consumo-grid { grid-template-columns: 1fr 1fr !important; }
          .stats-grid   { grid-template-columns: 1fr 1fr !important; }
          .profile-grid { grid-template-columns: 1fr !important; }
          .profile-grid > [style*="span 2"] { grid-column: span 1 !important; }
        }
        @media (max-width:560px) {
          .consumo-grid { grid-template-columns: 1fr !important; }
          .stats-grid   { grid-template-columns: 1fr !important; }
        }
        input::placeholder { color: #4A4840; }
        input:focus { border-color: #5A5650 !important; }
      `}</style>
    </div>
  )
}
