'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'

const H = "var(--font-heading, 'Plus Jakarta Sans', sans-serif)"

// ── Tipos ────────────────────────────────────────────────────────────────────

type FormState = {
  nombre: string
  cedula: string
  operador: string
  numero: string
  nip: string
  numeroTemporal: string
  correo: string
}

type FormErrors = Partial<Record<keyof FormState, string>>

const INITIAL_FORM: FormState = {
  nombre: '',
  cedula: '',
  operador: '',
  numero: '',
  nip: '',
  numeroTemporal: '',
  correo: '',
}

// ── Validación ────────────────────────────────────────────────────────────────

function validate(f: FormState): FormErrors {
  const e: FormErrors = {}
  if (!f.nombre.trim())                                    e.nombre        = 'Nombre requerido.'
  if (!/^\d{10}$/.test(f.cedula))                         e.cedula        = 'Cédula debe tener 10 dígitos.'
  if (!f.operador.trim())                                  e.operador      = 'Indica tu operador actual.'
  if (!/^09\d{8}$/.test(f.numero))                        e.numero        = 'Número inválido (ej. 09XXXXXXXX).'
  if (!/^\d{4}$/.test(f.nip))                             e.nip           = 'NIP debe ser de 4 dígitos.'
  if (!/^09\d{8}$/.test(f.numeroTemporal))                e.numeroTemporal = 'Número temporal inválido.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.correo))      e.correo        = 'Correo inválido.'
  return e
}

// ── Componentes de iconos del modal ───────────────────────────────────────────

function IconBox({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      width: '36px', height: '36px', flexShrink: 0, borderRadius: '10px',
      background: 'rgba(255,255,255,0.18)', border: '1px solid rgba(255,255,255,0.3)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      {children}
    </div>
  )
}

// ── Página ────────────────────────────────────────────────────────────────────

export default function PortabilidadPage() {
  // showModal arranca en true → se muestra SIEMPRE al entrar a esta ruta
  const [showModal, setShowModal]   = useState(true)
  const [form, setForm]             = useState<FormState>(INITIAL_FORM)
  const [errors, setErrors]         = useState<FormErrors>({})
  const [submitted, setSubmitted]   = useState(false)
  const [loading, setLoading]       = useState(false)

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (errors[name as keyof FormState]) {
      setErrors(prev => ({ ...prev, [name]: undefined }))
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const errs = validate(form)
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    setLoading(true)

    // ─────────────────────────────────────────────────────────────────────────
    // TODO: conectar al endpoint real de portabilidad
    // Ejemplo: POST /api/portabilidad con { ...form }
    // El endpoint valida con el operador donante, crea la solicitud en Supabase
    // y dispara el flujo regulatorio de portabilidad numérica (IFT en México).
    // ─────────────────────────────────────────────────────────────────────────
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 1200)
  }

  // ── Estilos compartidos de campo ─────────────────────────────────────────

  const labelStyle: React.CSSProperties = {
    fontFamily: H, fontWeight: 600, fontSize: '13px', color: '#D8D6CF',
  }

  function inputStyle(hasError: boolean): React.CSSProperties {
    return {
      padding: '14px 16px',
      borderRadius: '12px',
      border: `1px solid ${hasError ? '#E9004C' : 'rgba(255,255,255,0.12)'}`,
      background: 'rgba(255,255,255,0.05)',
      color: '#EDEBE4',
      fontSize: '14px',
      fontFamily: `var(--font-body, Inter, sans-serif)`,
      outline: 'none',
      width: '100%',
    }
  }

  function fieldWrap(span2 = false): React.CSSProperties {
    return {
      display: 'flex', flexDirection: 'column', gap: '6px',
      ...(span2 ? { gridColumn: 'span 2' } : {}),
    }
  }

  return (
    <div style={{
      fontFamily: `var(--font-body, Inter, sans-serif)`,
      background: '#141310',
      color: '#EDEBE4',
      minHeight: '100vh',
    }}>

      {/* ═══════════════════════════════════════════════════════════════════
          POPUP BLOQUEANTE — fondo rojo marca, siempre al entrar
      ════════════════════════════════════════════════════════════════════ */}
      {showModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          style={{
            position: 'fixed', inset: 0, zIndex: 100,
            background: 'rgba(0,0,0,0.82)',
            backdropFilter: 'blur(3px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '24px',
          }}
        >
          <div style={{
            position: 'relative',
            maxWidth: '460px',
            width: '100%',
            background: '#E9004C',
            borderRadius: '28px',
            padding: '40px 32px 32px',
            boxShadow: '0 24px 60px rgba(233,0,76,0.4)',
          }}>

            {/* Botón cerrar */}
            <button
              onClick={() => setShowModal(false)}
              aria-label="Cerrar aviso"
              style={{
                position: 'absolute', top: '20px', right: '20px',
                width: '34px', height: '34px', borderRadius: '50%', border: 'none',
                background: 'rgba(255,255,255,0.2)', color: '#FFFFFF',
                fontSize: '16px', cursor: 'pointer', lineHeight: 1,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >
              ✕
            </button>

            {/* Icono */}
            <div style={{
              width: '56px', height: '56px', borderRadius: '16px',
              background: 'rgba(255,255,255,0.2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              marginBottom: '20px',
            }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
                <rect x="4" y="2" width="16" height="20" rx="3" stroke="#FFFFFF" strokeWidth="1.8" />
                <circle cx="12" cy="18" r="1" fill="#FFFFFF" />
              </svg>
            </div>

            {/* Título */}
            <h2
              id="modal-title"
              style={{
                fontFamily: H, fontWeight: 800, fontSize: '26px',
                color: '#FFFFFF', margin: '0 0 14px', lineHeight: 1.2,
              }}
            >
              ¡Necesitas una línea másG activa antes de portar!
            </h2>

            {/* Cuerpo con frase obligatoria en negrita */}
            <p style={{
              fontSize: '15px', color: 'rgba(255,255,255,0.88)',
              lineHeight: 1.6, margin: '0 0 28px',
            }}>
              Activa tu eSIM o SIM física másG antes de iniciar el trámite.{' '}
              <strong style={{ color: '#FFFFFF' }}>Sin eso no podemos iniciar el trámite.</strong>
            </p>

            {/* Separador */}
            <div style={{ height: '1px', background: 'rgba(255,255,255,0.25)', marginBottom: '24px' }} />

            {/* Pasos */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '28px' }}>

              <div style={{ display: 'flex', gap: '14px' }}>
                <IconBox>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path d="M6.6 10.8c1.4 2.7 3.6 4.9 6.3 6.3l2.1-2.1c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.5.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.7 21 3 13.3 3 4c0-.6.4-1 1-1h3.6c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.5.1.3 0 .7-.2 1z" stroke="#FFFFFF" strokeWidth="1.6" />
                  </svg>
                </IconBox>
                <div>
                  <div style={{ fontFamily: H, fontWeight: 700, fontSize: '14px', color: '#FFFFFF', marginBottom: '2px' }}>1. Consigue tu NIP</div>
                  <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.78)', lineHeight: 1.5 }}>Llama o envía SMS al 611 desde tu línea actual. (Válido 5 días).</div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '14px' }}>
                <IconBox>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <rect x="3" y="3" width="7" height="7" rx="1" stroke="#FFFFFF" strokeWidth="1.6" />
                    <rect x="14" y="3" width="7" height="7" rx="1" stroke="#FFFFFF" strokeWidth="1.6" />
                    <rect x="3" y="14" width="7" height="7" rx="1" stroke="#FFFFFF" strokeWidth="1.6" />
                    <rect x="14" y="14" width="7" height="7" rx="1" stroke="#FFFFFF" strokeWidth="1.6" />
                  </svg>
                </IconBox>
                <div>
                  <div style={{ fontFamily: H, fontWeight: 700, fontSize: '14px', color: '#FFFFFF', marginBottom: '2px' }}>2. Tu número temporal</div>
                  <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.78)', lineHeight: 1.5 }}>Escanea tu eSIM o inserta tu SIM física másG. Lo recibirás por SMS.</div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '14px' }}>
                <IconBox>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path d="M4 12.5 9 17.5 20 6.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </IconBox>
                <div>
                  <div style={{ fontFamily: H, fontWeight: 700, fontSize: '14px', color: '#FFFFFF', marginBottom: '2px' }}>3. Inicia el trámite</div>
                  <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.78)', lineHeight: 1.5 }}>Con tu NIP y número temporal listos, llena el formulario de abajo.</div>
                </div>
              </div>

            </div>

            {/* CTA */}
            <button
              onClick={() => setShowModal(false)}
              style={{
                width: '100%',
                fontFamily: H, fontWeight: 700, fontSize: '15px',
                padding: '16px', borderRadius: '999px', border: 'none',
                background: '#FFFFFF', color: '#E9004C', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                letterSpacing: '0.2px',
              }}
            >
              ENTENDIDO, INICIAR TRÁMITE →
            </button>

          </div>
        </div>
      )}

      <Header />

      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <section style={{
        background: 'linear-gradient(160deg, #141310 0%, #2A140E 55%, #3A1409 100%)',
        padding: '64px 24px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Blobs decorativos */}
        <div style={{ position: 'absolute', top: '-100px', right: '-60px', width: '300px', height: '300px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,107,26,0.28), transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '-90px', left: '-60px', width: '280px', height: '280px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(233,0,76,0.28), transparent 70%)', pointerEvents: 'none' }} />

        <div style={{ maxWidth: '1240px', margin: '0 auto', textAlign: 'center', position: 'relative' }}>
          <div style={{
            fontFamily: H, fontWeight: 700, fontSize: '13px',
            color: '#FF6B1A', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px',
          }}>
            Portabilidad
          </div>
          <h1 style={{
            fontFamily: H, fontWeight: 800, fontSize: 'clamp(28px, 5vw, 38px)',
            color: '#FFFFFF', margin: '0 auto 16px', letterSpacing: '-1px', lineHeight: 1.1,
          }}>
            Trae tu número.<br />Conserva tu esencia.
          </h1>
          <p style={{
            fontSize: '16px', lineHeight: 1.6, color: '#B7B5AE',
            margin: '0 auto', maxWidth: '520px',
          }}>
            Sin perder tu número de siempre te subes a{' '}
            <strong style={{ color: '#FFFFFF' }}>másG</strong> en minutos.
            Nosotros hacemos el trámite, tú solo sigues con tu vida.
          </p>
        </div>
      </section>

      {/* ── BANNER DE REQUISITO (siempre visible en la página) ────────────── */}
      <div style={{ padding: '40px 24px 0', maxWidth: '800px', margin: '0 auto' }}>
        <div style={{
          display: 'flex', gap: '14px', alignItems: 'flex-start',
          background: '#E9004C', borderRadius: '16px', padding: '20px 22px',
        }}>
          <div style={{
            width: '44px', height: '44px', flexShrink: 0, borderRadius: '10px',
            background: 'rgba(255,255,255,0.2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
              <rect x="4" y="2" width="16" height="20" rx="3" stroke="#FFFFFF" strokeWidth="1.8" />
              <circle cx="12" cy="18" r="1" fill="#FFFFFF" />
            </svg>
          </div>
          <div>
            <div style={{ fontFamily: H, fontWeight: 800, fontSize: '19px', color: '#FFFFFF', marginBottom: '4px' }}>
              Necesitas una línea másG activa
            </div>
            <div style={{ fontSize: '14px', color: '#FFE1EA', lineHeight: 1.5 }}>
              Antes de iniciar la portabilidad, activa tu eSIM o SIM física másG.{' '}
              <strong style={{ color: '#FFFFFF' }}>Sin eso no podemos iniciar el trámite.</strong>
            </div>
          </div>
        </div>
      </div>

      {/* ── PASOS ─────────────────────────────────────────────────────────── */}
      <section style={{ padding: '40px 24px 0', maxWidth: '800px', margin: '0 auto' }}>
        <h2 style={{
          fontFamily: H, fontWeight: 800, fontSize: '22px',
          color: '#FFFFFF', margin: '0 0 24px',
        }}>
          Sigue estos pasos
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '22px', marginBottom: '56px' }}>
          {[
            {
              svg: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden><path d="M6.6 10.8c1.4 2.7 3.6 4.9 6.3 6.3l2.1-2.1c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.5.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.7 21 3 13.3 3 4c0-.6.4-1 1-1h3.6c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.5.1.3 0 .7-.2 1z" stroke="#E9004C" strokeWidth="1.6" /></svg>,
              title: '1. Consigue tu NIP',
              desc: 'Llama o envía SMS al 611 desde tu línea actual. (Válido 5 días).',
            },
            {
              svg: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden><rect x="3" y="3" width="7" height="7" rx="1" stroke="#E9004C" strokeWidth="1.6" /><rect x="14" y="3" width="7" height="7" rx="1" stroke="#E9004C" strokeWidth="1.6" /><rect x="3" y="14" width="7" height="7" rx="1" stroke="#E9004C" strokeWidth="1.6" /><rect x="14" y="14" width="7" height="7" rx="1" stroke="#E9004C" strokeWidth="1.6" /></svg>,
              title: '2. Tu número temporal',
              desc: 'Escanea tu eSIM o inserta tu SIM física másG. Lo recibirás por SMS.',
            },
            {
              svg: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden><path d="M4 12.5 9 17.5 20 6.5" stroke="#E9004C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>,
              title: '3. Inicia el trámite',
              desc: 'Con tu NIP y número temporal listos, llena el formulario de abajo.',
            },
          ].map(({ svg, title, desc }) => (
            <div key={title} style={{ display: 'flex', gap: '16px' }}>
              <div style={{
                width: '40px', height: '40px', flexShrink: 0, borderRadius: '10px',
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.12)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                {svg}
              </div>
              <div>
                <div style={{ fontFamily: H, fontWeight: 700, fontSize: '15px', color: '#FFFFFF', marginBottom: '2px' }}>{title}</div>
                <div style={{ fontSize: '14px', color: '#8A8C8B', lineHeight: 1.5 }}>{desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FORMULARIO ────────────────────────────────────────────────────── */}
      <section style={{ padding: '0 24px 88px', maxWidth: '800px', margin: '0 auto' }}>

        {submitted ? (

          /* Estado de éxito */
          <div style={{
            background: '#1C1A15',
            border: '1px solid #2A2820',
            borderRadius: '24px',
            padding: '48px 40px',
            textAlign: 'center',
          }}>
            <div style={{
              width: '64px', height: '64px', borderRadius: '50%',
              background: 'rgba(47,174,102,0.15)', border: '1px solid rgba(47,174,102,0.4)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 24px',
            }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M4 12.5 9 17.5 20 6.5" stroke="#2FAE66" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h3 style={{ fontFamily: H, fontWeight: 800, fontSize: '24px', color: '#FFFFFF', margin: '0 0 12px' }}>
              ¡Solicitud enviada!
            </h3>
            <p style={{ fontSize: '15px', color: '#B7B5AE', lineHeight: 1.6, margin: '0 auto', maxWidth: '400px' }}>
              Recibimos tu solicitud de portabilidad. Te contactaremos a <strong style={{ color: '#FFFFFF' }}>{form.correo}</strong> con los próximos pasos en máximo 24 horas hábiles.
            </p>
          </div>

        ) : (

          /* Formulario */
          <form
            onSubmit={handleSubmit}
            noValidate
            style={{
              background: '#1C1A15',
              border: '1px solid #2A2820',
              borderRadius: '24px',
              padding: '40px',
            }}
          >
            <div style={{
              fontFamily: H, fontWeight: 700, fontSize: '13px',
              color: '#FF6B1A', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px',
            }}>
              Formulario de portabilidad
            </div>
            <h3 style={{
              fontFamily: H, fontWeight: 800, fontSize: '22px',
              color: '#FFFFFF', margin: '0 0 28px',
            }}>
              Cuéntanos los datos de tu trámite
            </h3>

            <div
              className="form-grid"
              style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}
            >

              {/* Nombre completo — full width */}
              <div style={fieldWrap(true)}>
                <label style={labelStyle}>Nombre completo</label>
                <input
                  name="nombre"
                  type="text"
                  placeholder="Como aparece en tu cédula"
                  value={form.nombre}
                  onChange={handleChange}
                  style={inputStyle(!!errors.nombre)}
                  autoComplete="name"
                />
                {errors.nombre && <span style={{ fontSize: '12px', color: '#E9004C' }}>{errors.nombre}</span>}
              </div>

              {/* Cédula / RUC */}
              <div style={fieldWrap()}>
                <label style={labelStyle}>Cédula / RUC</label>
                <input
                  name="cedula"
                  type="text"
                  placeholder="0000000000"
                  value={form.cedula}
                  onChange={handleChange}
                  maxLength={10}
                  inputMode="numeric"
                  style={inputStyle(!!errors.cedula)}
                  autoComplete="off"
                />
                {errors.cedula && <span style={{ fontSize: '12px', color: '#E9004C' }}>{errors.cedula}</span>}
              </div>

              {/* Operador actual */}
              <div style={fieldWrap()}>
                <label style={labelStyle}>Operador actual</label>
                <input
                  name="operador"
                  type="text"
                  placeholder="Ej. Telcel, AT&T, Movistar"
                  value={form.operador}
                  onChange={handleChange}
                  style={inputStyle(!!errors.operador)}
                  autoComplete="off"
                />
                {errors.operador && <span style={{ fontSize: '12px', color: '#E9004C' }}>{errors.operador}</span>}
              </div>

              {/* Número a portar */}
              <div style={fieldWrap()}>
                <label style={labelStyle}>Número a portar</label>
                <input
                  name="numero"
                  type="tel"
                  placeholder="09XXXXXXXX"
                  value={form.numero}
                  onChange={handleChange}
                  maxLength={10}
                  inputMode="tel"
                  style={inputStyle(!!errors.numero)}
                  autoComplete="tel"
                />
                {errors.numero && <span style={{ fontSize: '12px', color: '#E9004C' }}>{errors.numero}</span>}
              </div>

              {/* NIP */}
              <div style={fieldWrap()}>
                <label style={labelStyle}>NIP</label>
                <input
                  name="nip"
                  type="text"
                  placeholder="Código de 4 dígitos"
                  value={form.nip}
                  onChange={handleChange}
                  maxLength={4}
                  inputMode="numeric"
                  style={inputStyle(!!errors.nip)}
                  autoComplete="off"
                />
                {errors.nip && <span style={{ fontSize: '12px', color: '#E9004C' }}>{errors.nip}</span>}
              </div>

              {/* Número temporal másG */}
              <div style={fieldWrap()}>
                <label style={labelStyle}>Número temporal másG</label>
                <input
                  name="numeroTemporal"
                  type="tel"
                  placeholder="Recibido por SMS"
                  value={form.numeroTemporal}
                  onChange={handleChange}
                  maxLength={10}
                  inputMode="tel"
                  style={inputStyle(!!errors.numeroTemporal)}
                  autoComplete="off"
                />
                {errors.numeroTemporal && <span style={{ fontSize: '12px', color: '#E9004C' }}>{errors.numeroTemporal}</span>}
              </div>

              {/* Correo de contacto */}
              <div style={fieldWrap()}>
                <label style={labelStyle}>Correo de contacto</label>
                <input
                  name="correo"
                  type="email"
                  placeholder="tucorreo@email.com"
                  value={form.correo}
                  onChange={handleChange}
                  style={inputStyle(!!errors.correo)}
                  autoComplete="email"
                />
                {errors.correo && <span style={{ fontSize: '12px', color: '#E9004C' }}>{errors.correo}</span>}
              </div>

            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                marginTop: '28px',
                width: '100%',
                fontFamily: H, fontWeight: 700, fontSize: '16px',
                padding: '16px', borderRadius: '999px', border: 'none',
                background: loading ? '#6F7271' : '#E9004C',
                color: '#FFFFFF',
                cursor: loading ? 'not-allowed' : 'pointer',
                transition: 'background 0.2s',
              }}
            >
              {loading ? 'Enviando solicitud…' : 'Enviar solicitud de portabilidad'}
            </button>
          </form>

        )}
      </section>

      <Footer />
      <WhatsAppButton />

      {/* Responsive */}
      <style>{`
        @media (max-width: 640px) {
          .form-grid { grid-template-columns: 1fr !important; }
          .form-grid > *[style*="span 2"] { grid-column: span 1 !important; }
        }
        input::placeholder { color: #6F6D64; }
        input:focus { border-color: rgba(255,107,26,0.6) !important; outline: none; }
      `}</style>

    </div>
  )
}
