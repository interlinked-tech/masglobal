'use client'

import { useState } from 'react'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'
import { PACKAGES } from '@/lib/mock-data'
import type { Package } from '@/lib/mock-data'

const H = "var(--font-heading, 'Plus Jakarta Sans', sans-serif)"

type Step = 1 | 2 | 3

// ── Helpers ───────────────────────────────────────────────────────────────────

const isValidEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)

function CheckIcon({ color = '#2FAE66', size = 13 }: { color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M4 12.5 9 17.5 20 6.5" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function LockIcon({ size = 14, color = '#6F7271' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="4" y="10" width="16" height="10" rx="2" stroke={color} strokeWidth="1.6" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" stroke={color} strokeWidth="1.6" />
    </svg>
  )
}

// Tarjeta de plan (radio-style, funciona sin input[type=radio] nativo para mayor control visual)
function PlanCard({ pkg, selected, onSelect }: { pkg: Package; selected: boolean; onSelect: () => void }) {
  return (
    <div
      role="radio"
      aria-checked={selected}
      tabIndex={0}
      onClick={onSelect}
      onKeyDown={e => e.key === 'Enter' || e.key === ' ' ? onSelect() : null}
      style={{
        border: `1.5px solid ${selected ? '#E9004C' : '#2A2820'}`,
        background: selected ? 'rgba(233,0,76,0.06)' : '#1C1A15',
        borderRadius: '16px',
        padding: '18px 16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        cursor: 'pointer',
        position: 'relative',
        transition: 'border-color .15s, background .15s',
      }}
    >
      {pkg.popular && (
        <div style={{
          position: 'absolute', top: '-10px', right: '14px',
          background: '#E9004C', color: '#FFFFFF',
          fontFamily: H, fontWeight: 700, fontSize: '9px',
          padding: '4px 10px', borderRadius: '999px', letterSpacing: '0.3px',
        }}>
          Más popular
        </div>
      )}
      {/* Radio indicator */}
      <div style={{
        width: '16px', height: '16px', borderRadius: '50%',
        border: `2px solid ${selected ? '#E9004C' : '#3A362C'}`,
        background: selected ? '#E9004C' : 'transparent',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        transition: 'all .15s',
      }}>
        {selected && <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#FFFFFF' }} />}
      </div>
      <span style={{ fontFamily: H, fontWeight: 700, fontSize: '13px', color: selected ? '#EDEBE4' : '#B7B5AE' }}>
        {pkg.name}
      </span>
      <span style={{ fontFamily: H, fontWeight: 800, fontSize: '22px', color: selected ? '#E9004C' : '#EDEBE4', letterSpacing: '-0.5px' }}>
        {pkg.price}
      </span>
      <span style={{ fontSize: '11.5px', color: '#6F6D64' }}>
        {pkg.gb} / {pkg.period}
      </span>
    </div>
  )
}

// ── Página principal ──────────────────────────────────────────────────────────

export default function SuscripcionPage() {
  const [step, setStep]         = useState<Step>(1)
  const [selectedId, setId]     = useState('mini')
  const [cardName, setCardName] = useState('')
  const [expiry, setExpiry]     = useState('')
  const [cvc, setCvc]           = useState('')
  const [email, setEmail]       = useState('')
  const [authorized, setAuth]   = useState(false)
  const [saving, setSaving]     = useState(false)
  const [emailErr, setEmailErr] = useState('')

  const selected = PACKAGES.find(p => p.id === selectedId) ?? PACKAGES[0]
  const formOk   = cardName.trim().length > 1 && expiry.length >= 4 && cvc.length >= 3 && isValidEmail(email) && authorized

  function goToStep2() {
    setStep(2)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function submit() {
    if (!isValidEmail(email)) { setEmailErr('Correo inválido.'); return }
    if (!formOk || saving) return
    setSaving(true)

    // ─────────────────────────────────────────────────────────────────────────
    // TODO: integrar Stripe Billing / Subscriptions
    //
    // Reemplazar este setTimeout por:
    //   const res = await fetch('/api/suscripcion/crear', {
    //     method: 'POST',
    //     body: JSON.stringify({ pkgId: selected.id, email }),
    //   })
    //   const { subscriptionId, clientSecret } = await res.json()
    //   // Confirmar pago con Stripe.js:
    //   const stripe = await loadStripe(process.env.NEXT_PUBLIC_STRIPE_PK!)
    //   await stripe!.confirmCardPayment(clientSecret, { payment_method: { card: cardElement } })
    //
    // Webhook de renovación mensual → /api/webhooks/stripe
    //   Evento: 'invoice.paid'       → marcar suscripción activa en Supabase, notificar al usuario
    //   Evento: 'invoice.payment_failed' → notificar al usuario, marcar suscripción suspendida
    //   Evento: 'customer.subscription.deleted' → cancelar en Supabase
    // ─────────────────────────────────────────────────────────────────────────
    setTimeout(() => {
      setSaving(false)
      setStep(3)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }, 1600)
  }

  function back() {
    setStep(1)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // ── Render ────────────────────────────────────────────────────────────────

  return (
    <div style={{ fontFamily: `var(--font-body, Inter, sans-serif)`, background: '#141310', color: '#EDEBE4', minHeight: '100vh' }}>
      <Header />

      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <section style={{
        background: 'linear-gradient(160deg,#141310 0%,#2A140E 55%,#3A1409 100%)',
        padding: 'clamp(52px,7vw,80px) 24px',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* Blobs decorativos */}
        <div style={{
          position: 'absolute', top: '-100px', left: '-60px',
          width: '320px', height: '320px', borderRadius: '50%',
          background: 'radial-gradient(circle,rgba(233,0,76,0.28),transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', bottom: '-90px', right: '-60px',
          width: '280px', height: '280px', borderRadius: '50%',
          background: 'radial-gradient(circle,rgba(255,107,26,0.28),transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{ maxWidth: '1240px', margin: '0 auto', textAlign: 'center', position: 'relative' }}>
          <div style={{
            fontFamily: H, fontWeight: 700, fontSize: '12px',
            color: '#FF6B1A', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '10px',
          }}>
            Suscripción
          </div>
          <h1 style={{
            fontFamily: H, fontWeight: 800, fontSize: 'clamp(28px,4.5vw,40px)',
            color: '#FFFFFF', margin: '0 auto 18px', letterSpacing: '-1px', maxWidth: '640px',
          }}>
            Que se renueve solo, no tú.
          </h1>
          <p style={{
            fontSize: '15px', lineHeight: 1.6, color: '#B7B5AE',
            margin: '0 auto', maxWidth: '520px',
          }}>
            Elige tu paquete favorito, asocia tu medio de pago una sola vez y deja que se recargue automáticamente cada mes.
          </p>
        </div>
      </section>

      {/* ── CONTENIDO ────────────────────────────────────────────────── */}
      <section style={{ padding: '56px 24px 88px', maxWidth: '960px', margin: '0 auto' }}>

        {/* ═══ PASO 1: Selección de paquete ═══ */}
        {step === 1 && (
          <>
            <h2 style={{ fontFamily: H, fontWeight: 800, fontSize: '22px', color: '#FFFFFF', margin: '0 0 8px' }}>
              1. Elige el paquete a renovar
            </h2>
            <p style={{ fontSize: '14px', color: '#8A8C8B', margin: '0 0 24px' }}>
              Se cobrará automáticamente este paquete cada mes hasta que canceles.
            </p>

            <div className="sub-plan-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '14px', marginBottom: '32px' }}>
              {PACKAGES.map(pkg => (
                <PlanCard
                  key={pkg.id}
                  pkg={pkg}
                  selected={selectedId === pkg.id}
                  onSelect={() => setId(pkg.id)}
                />
              ))}
            </div>

            {/* Resumen del plan seleccionado */}
            <div style={{
              background: '#1C1A15', border: '1px solid #2A2820',
              borderRadius: '16px', padding: '18px 22px',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              flexWrap: 'wrap', gap: '12px', marginBottom: '28px',
            }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span style={{ fontFamily: H, fontWeight: 700, fontSize: '13px', color: '#8A8C8B' }}>Plan seleccionado</span>
                <span style={{ fontFamily: H, fontWeight: 800, fontSize: '18px', color: '#EDEBE4' }}>{selected.name}</span>
                <span style={{ fontSize: '13px', color: '#6F6D64' }}>{selected.gb} · incluye {selected.features.join(' · ')}</span>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontFamily: H, fontWeight: 800, fontSize: '26px', color: '#E9004C' }}>{selected.price}</span>
                <span style={{ fontSize: '13px', color: '#6F6D64' }}> /{selected.period}</span>
              </div>
            </div>

            <button
              onClick={goToStep2}
              style={{
                fontFamily: H, fontWeight: 700, fontSize: '16px',
                padding: '16px 40px', borderRadius: '999px', border: 'none',
                background: '#E9004C', color: '#FFFFFF', cursor: 'pointer',
              }}
            >
              Continuar →
            </button>
          </>
        )}

        {/* ═══ PASO 2: Datos de pago ═══ */}
        {step === 2 && (
          <>
            <h2 style={{ fontFamily: H, fontWeight: 800, fontSize: '22px', color: '#FFFFFF', margin: '0 0 8px' }}>
              2. Asocia tu medio de pago
            </h2>
            <p style={{ fontSize: '14px', color: '#8A8C8B', margin: '0 0 24px' }}>
              Se guardará de forma segura. No te cobraremos nada más allá del plan elegido.
            </p>

            {/* Chip del plan activo */}
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '10px',
              background: 'rgba(233,0,76,0.08)', border: '1px solid rgba(233,0,76,0.3)',
              borderRadius: '999px', padding: '8px 16px', marginBottom: '24px',
              cursor: 'pointer',
            }} onClick={back}>
              <span style={{ fontFamily: H, fontWeight: 700, fontSize: '13px', color: '#E9004C' }}>{selected.name}</span>
              <span style={{ fontSize: '13px', color: '#8A8C8B' }}>{selected.price}/{selected.period}</span>
              <span style={{ fontSize: '11px', color: '#6F6D64', textDecoration: 'underline' }}>cambiar</span>
            </div>

            {/* Formulario de tarjeta */}
            <div style={{
              background: '#1C1A15', border: '1px solid #2A2820',
              borderRadius: '20px', padding: '32px',
            }}>
              {/* Header del formulario */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
                <span style={{ fontFamily: H, fontWeight: 700, fontSize: '13px', color: '#6F6D64' }}>Pago seguro</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <LockIcon />
                  <span style={{ fontFamily: H, fontWeight: 700, fontSize: '12px', color: '#6F6D64' }}>Powered by Stripe</span>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

                {/* Nombre en tarjeta */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label style={{ fontFamily: H, fontWeight: 600, fontSize: '13px', color: '#B7B5AE' }}>
                    Nombre en la tarjeta
                  </label>
                  <input
                    type="text"
                    placeholder="Como aparece en tu tarjeta"
                    value={cardName}
                    onChange={e => setCardName(e.target.value)}
                    style={{
                      padding: '14px 16px', borderRadius: '12px',
                      border: `1px solid ${cardName.trim().length > 1 ? '#3A362C' : '#2A2820'}`,
                      background: '#141310', color: '#EDEBE4',
                      fontSize: '14px', fontFamily: 'inherit', outline: 'none',
                    }}
                  />
                </div>

                {/* Número de tarjeta */}
                {/* ─────────────────────────────────────────────────────────
                    TODO: reemplazar este campo placeholder por <CardNumberElement>
                    de @stripe/react-stripe-js. Monta un iframe seguro de Stripe con
                    el número real de tarjeta sin que el número pase por nuestros servidores.
                    ───────────────────────────────────────────────────────── */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label style={{ fontFamily: H, fontWeight: 600, fontSize: '13px', color: '#B7B5AE' }}>
                    Número de tarjeta
                  </label>
                  <div style={{
                    display: 'flex', alignItems: 'center', gap: '10px',
                    border: '1px solid #2A2820', borderRadius: '12px',
                    padding: '14px 16px', background: '#141310',
                  }}>
                    <svg width="20" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                      <rect x="2" y="5" width="20" height="14" rx="2" stroke="#3A362C" strokeWidth="1.6" />
                      <path d="M2 9.5h20" stroke="#3A362C" strokeWidth="1.6" />
                    </svg>
                    <span style={{ fontSize: '14px', color: '#6F6D64', flex: 1, letterSpacing: '2px' }}>1234  1234  1234  1234</span>
                  </div>
                </div>

                {/* Vencimiento + CVC */}
                <div className="sub-card-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <label style={{ fontFamily: H, fontWeight: 600, fontSize: '13px', color: '#B7B5AE' }}>
                      Vencimiento
                    </label>
                    <input
                      type="text"
                      placeholder="MM / AA"
                      value={expiry}
                      onChange={e => {
                        let v = e.target.value.replace(/\D/g, '').slice(0, 4)
                        if (v.length > 2) v = v.slice(0, 2) + ' / ' + v.slice(2)
                        setExpiry(v)
                      }}
                      maxLength={7}
                      style={{
                        padding: '14px 16px', borderRadius: '12px',
                        border: '1px solid #2A2820', background: '#141310',
                        color: '#EDEBE4', fontSize: '14px', fontFamily: 'inherit', outline: 'none',
                      }}
                    />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <label style={{ fontFamily: H, fontWeight: 600, fontSize: '13px', color: '#B7B5AE' }}>
                      CVC
                    </label>
                    <input
                      type="text"
                      placeholder="123"
                      value={cvc}
                      onChange={e => setCvc(e.target.value.replace(/\D/g, '').slice(0, 4))}
                      inputMode="numeric"
                      maxLength={4}
                      style={{
                        padding: '14px 16px', borderRadius: '12px',
                        border: '1px solid #2A2820', background: '#141310',
                        color: '#EDEBE4', fontSize: '14px', fontFamily: 'inherit', outline: 'none',
                      }}
                    />
                  </div>
                </div>

                {/* Correo de contacto */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label style={{ fontFamily: H, fontWeight: 600, fontSize: '13px', color: '#B7B5AE' }}>
                    Correo de contacto
                  </label>
                  <div style={{ position: 'relative' }}>
                    <input
                      type="email"
                      placeholder="tucorreo@email.com"
                      value={email}
                      onChange={e => { setEmail(e.target.value); setEmailErr('') }}
                      style={{
                        width: '100%', padding: '14px 16px', borderRadius: '12px',
                        border: `1px solid ${emailErr ? '#E9004C' : isValidEmail(email) ? '#2FAE66' : '#2A2820'}`,
                        background: '#141310', color: '#EDEBE4',
                        fontSize: '14px', fontFamily: 'inherit', outline: 'none', boxSizing: 'border-box',
                      }}
                    />
                  </div>
                  {emailErr && <span style={{ fontSize: '12px', color: '#E9004C' }}>{emailErr}</span>}
                  {!emailErr && isValidEmail(email) && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#2FAE66', fontSize: '12px', fontWeight: 600 }}>
                      <CheckIcon size={12} /> Te enviaremos la confirmación y tus recibos mensuales aquí
                    </div>
                  )}
                </div>
              </div>

              {/* Autorización de cobro recurrente */}
              <label style={{
                display: 'flex', alignItems: 'flex-start', gap: '10px',
                fontSize: '13px', color: '#8A8C8B', lineHeight: 1.5,
                marginTop: '22px', cursor: 'pointer',
              }}>
                <input
                  type="checkbox"
                  checked={authorized}
                  onChange={e => setAuth(e.target.checked)}
                  style={{ width: '16px', height: '16px', accentColor: '#E9004C', marginTop: '1px', flexShrink: 0, cursor: 'pointer' }}
                />
                Autorizo a másG a cobrar automáticamente el valor de mi paquete cada mes a esta tarjeta hasta que cancele la suscripción.
              </label>

              {/* CTA principal */}
              <button
                onClick={submit}
                disabled={!formOk || saving}
                style={{
                  marginTop: '24px', width: '100%',
                  fontFamily: H, fontWeight: 700, fontSize: '16px',
                  padding: '16px', borderRadius: '999px', border: 'none',
                  background: formOk && !saving ? '#E9004C' : 'rgba(233,0,76,0.3)',
                  color: formOk && !saving ? '#FFFFFF' : 'rgba(255,255,255,0.4)',
                  cursor: formOk && !saving ? 'pointer' : 'not-allowed',
                  transition: 'background .2s',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                }}
              >
                {saving ? 'Activando…' : (
                  <>
                    <LockIcon size={15} color={formOk ? '#FFFFFF' : 'rgba(255,255,255,0.4)'} />
                    Activar suscripción automática
                  </>
                )}
              </button>

              {/* Nota de seguridad */}
              <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
                marginTop: '14px', fontSize: '12px', color: '#6F6D64',
              }}>
                <LockIcon size={12} color="#6F6D64" />
                Cobro seguro procesado por Stripe. Puedes cancelar cuando quieras.
              </div>
            </div>

            {/* Botón de regreso */}
            <button
              onClick={back}
              style={{
                marginTop: '16px',
                fontFamily: H, fontWeight: 700, fontSize: '14px',
                padding: '12px 24px', borderRadius: '999px',
                border: '1px solid #3A362C', background: 'transparent',
                color: '#8A8C8B', cursor: 'pointer',
              }}
            >
              ← Cambiar paquete
            </button>
          </>
        )}

        {/* ═══ PASO 3: Confirmación de alta ═══ */}
        {step === 3 && (
          <div style={{ textAlign: 'center', paddingTop: '24px' }}>
            {/* Círculo de éxito */}
            <div style={{
              width: '72px', height: '72px', borderRadius: '50%',
              background: 'rgba(47,174,102,0.1)', border: '1.5px solid rgba(47,174,102,0.35)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 28px',
            }}>
              <CheckIcon color="#2FAE66" size={32} />
            </div>

            <div style={{
              fontFamily: H, fontWeight: 700, fontSize: '12px',
              color: '#FF6B1A', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '10px',
            }}>
              ¡Suscripción activa!
            </div>
            <h2 style={{ fontFamily: H, fontWeight: 800, fontSize: 'clamp(24px,3vw,32px)', color: '#FFFFFF', margin: '0 0 20px', letterSpacing: '-0.5px' }}>
              Bienvenido a {selected.name}
            </h2>

            {/* Tarjeta de confirmación */}
            <div style={{
              background: '#1C1A15', border: '1px solid #2A2820',
              borderRadius: '20px', padding: '28px',
              maxWidth: '440px', margin: '0 auto 28px', textAlign: 'left',
            }}>
              {[
                { label: 'Plan',             val: selected.name },
                { label: 'Datos por mes',    val: selected.gb },
                { label: 'Correo',           val: email },
              ].map(({ label, val }) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '13px 0', borderBottom: '1px solid #2A2820' }}>
                  <span style={{ fontSize: '14px', color: '#8A8C8B' }}>{label}</span>
                  <span style={{ fontFamily: H, fontWeight: 700, fontSize: '14px', color: '#EDEBE4', textAlign: 'right', maxWidth: '220px', wordBreak: 'break-word' }}>{val}</span>
                </div>
              ))}

              {/* Cobro recurrente — destacado claramente */}
              <div style={{
                background: 'rgba(255,107,26,0.07)', border: '1px solid rgba(255,107,26,0.2)',
                borderRadius: '12px', padding: '14px 16px', marginTop: '16px',
                display: 'flex', flexDirection: 'column', gap: '4px',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <span style={{ fontFamily: H, fontWeight: 700, fontSize: '13px', color: '#EDEBE4' }}>Cobro mensual automático</span>
                  <span style={{ fontFamily: H, fontWeight: 800, fontSize: '20px', color: '#E9004C' }}>{selected.price}</span>
                </div>
                <p style={{ fontSize: '12px', color: '#8A8C8B', margin: 0, lineHeight: 1.5 }}>
                  Se cobrará <strong style={{ color: '#EDEBE4' }}>{selected.price}</strong> a tu tarjeta cada mes de forma automática. Puedes cancelar en cualquier momento desde <strong style={{ color: '#EDEBE4' }}>Mi másG</strong> sin penalizaciones.
                </p>
              </div>
            </div>

            {/* Reminder de cobro recurrente */}
            <div style={{
              background: 'rgba(233,0,76,0.06)', border: '1px solid rgba(233,0,76,0.15)',
              borderRadius: '14px', padding: '16px 20px', maxWidth: '440px', margin: '0 auto 32px',
            }}>
              <p style={{ fontSize: '13px', color: '#B7B5AE', margin: 0, lineHeight: 1.6 }}>
                <strong style={{ color: '#EDEBE4' }}>Importante:</strong> Esta es una suscripción mensual con renovación automática. No es un pago único. Recibirás un correo de confirmación antes de cada cobro a <strong style={{ color: '#EDEBE4' }}>{email}</strong>.
              </p>
            </div>

            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link
                href="/"
                style={{
                  fontFamily: H, fontWeight: 700, fontSize: '14px',
                  padding: '14px 26px', borderRadius: '999px',
                  border: '1px solid #3A362C', color: '#B7B5AE',
                  textDecoration: 'none', display: 'inline-block',
                }}
              >
                Volver al inicio
              </Link>
              <Link
                href="/mi-masg"
                style={{
                  fontFamily: H, fontWeight: 700, fontSize: '15px',
                  padding: '14px 28px', borderRadius: '999px',
                  background: '#E9004C', color: '#FFFFFF',
                  textDecoration: 'none', display: 'inline-block',
                }}
              >
                Ver mi suscripción en Mi másG →
              </Link>
            </div>
          </div>
        )}

      </section>

      <Footer />
      <WhatsAppButton />

      {/* Responsive */}
      <style>{`
        @media (max-width:880px) {
          .sub-plan-grid  { grid-template-columns: 1fr 1fr !important; }
          .sub-card-row   { grid-template-columns: 1fr !important; }
        }
        @media (max-width:520px) {
          .sub-plan-grid  { grid-template-columns: 1fr !important; }
        }
        input::placeholder { color: #4A4840; }
        input:focus        { border-color: #3A362C !important; }
      `}</style>
    </div>
  )
}
