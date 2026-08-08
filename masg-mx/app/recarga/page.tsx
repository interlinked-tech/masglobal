'use client'

import { useState } from 'react'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'
import { RECARGA_FEATURED, RECARGA_GROUPS } from '@/lib/mock-data'
import type { RecargaPackage } from '@/lib/mock-data'

const H = "var(--font-heading, 'Plus Jakarta Sans', sans-serif)"

type Step = 1 | 2 | 3 | 4   // 4 = pantalla de confirmación

// ── Helpers ──────────────────────────────────────────────────────────────────

const ALL_PKGS: RecargaPackage[] = [
  ...RECARGA_FEATURED,
  ...RECARGA_GROUPS.flatMap(g => g.items),
]

function findPkg(id: string): RecargaPackage {
  return ALL_PKGS.find(p => p.id === id) ?? RECARGA_FEATURED[1]
}

const isValidPhone = (v: string) => /^\d{10}$/.test(v.replace(/\D/g, ''))
const isValidEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)

// ── Sub-componentes ───────────────────────────────────────────────────────────

function CheckIcon({ color = '#2FAE66', size = 13 }: { color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M4 12.5 9 17.5 20 6.5" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function StepCircle({ n, done, active }: { n: number; done: boolean; active: boolean }) {
  const filled = done || active
  return (
    <div style={{
      width: '30px', height: '30px', borderRadius: '50%', flexShrink: 0,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: H, fontWeight: 700, fontSize: '12px',
      background: filled ? '#E9004C' : '#FFFFFF',
      border: filled ? 'none' : '1.5px solid #F0D8DF',
      color: filled ? '#FFFFFF' : '#B7B5AE',
    }}>
      {done
        ? <CheckIcon color="#FFFFFF" size={13} />
        : n}
    </div>
  )
}

// ── Página principal ──────────────────────────────────────────────────────────

export default function RecargaPage() {
  const [step, setStep]               = useState<Step>(1)
  const [phone, setPhone]             = useState('')
  const [email, setEmail]             = useState('')
  const [acceptTerms, setAcceptTerms] = useState(false)
  const [saveInfo, setSaveInfo]       = useState(false)
  const [selectedId, setSelectedId]   = useState('plus12')
  const [showMore, setShowMore]       = useState(false)
  const [confirmPay, setConfirmPay]   = useState(false)
  const [paying, setPaying]           = useState(false)
  const [phoneErr, setPhoneErr]       = useState('')
  const [emailErr, setEmailErr]       = useState('')

  const selectedPkg = findPkg(selectedId)
  const phoneClear  = phone.replace(/\D/g, '')
  const phoneOk     = isValidPhone(phoneClear)
  const emailOk     = isValidEmail(email)
  const step1Ok     = phoneOk && emailOk && acceptTerms

  // ── Navegación entre pasos ────────────────────────────────────────────────

  function goToStep2() {
    let ok = true
    if (!phoneOk) { setPhoneErr('Número inválido — debe ser 10 dígitos.'); ok = false }
    if (!emailOk) { setEmailErr('Correo inválido.'); ok = false }
    if (!ok) return
    setStep(2)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function goToStep3() {
    setConfirmPay(false)
    setStep(3)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handlePay() {
    if (!confirmPay || paying) return
    setPaying(true)

    // ─────────────────────────────────────────────────────────────────────────
    // TODO: integrar Stripe Checkout real
    // Reemplazar este setTimeout por:
    //   const res = await fetch('/api/recarga/checkout', {
    //     method: 'POST',
    //     body: JSON.stringify({ pkgId: selectedPkg.id, phone: phoneClear, email }),
    //   })
    //   const { url } = await res.json()
    //   router.push(url)   // redirige a Stripe Hosted Checkout
    // ─────────────────────────────────────────────────────────────────────────
    setTimeout(() => {
      setPaying(false)
      setStep(4)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }, 1400)
  }

  function back(to: Step) {
    setStep(to)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // ── Sidebar ───────────────────────────────────────────────────────────────

  const STEPS_DEF = [
    { n: 1 as const, label: 'Tus datos',  desc: 'Teléfono y correo' },
    { n: 2 as const, label: 'Paquete',    desc: 'Elige tus megas' },
    { n: 3 as const, label: 'Pago',       desc: 'Confirma y paga' },
  ]

  const summaryPhone = step >= 1 && phoneClear.length === 10 ? `+52 ${phoneClear.slice(0,2)} ${phoneClear.slice(2,6)} ${phoneClear.slice(6)}` : '—'
  const summaryEmail = step >= 1 && emailOk ? email : '—'
  const summaryPkg   = step >= 2 ? `${selectedPkg.name} · ${selectedPkg.gb}` : '—'
  const summaryTotal = step >= 2 ? `${selectedPkg.price} MXN` : '—'

  // ── Render ────────────────────────────────────────────────────────────────

  return (
    <div style={{ fontFamily: `var(--font-body, Inter, sans-serif)`, background: '#FFFFFF', color: '#141310', minHeight: '100vh' }}>

      <Header />

      <section style={{ padding: '40px 24px 80px', maxWidth: '1180px', margin: '0 auto' }}>

        {/* Encabezado + bullets informativos */}
        <div style={{ marginBottom: '36px' }}>
          <div style={{
            fontFamily: H, fontWeight: 700, fontSize: '12px',
            color: '#FF6B1A', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '6px',
          }}>
            Recargas másG+
          </div>
          <h1 style={{
            fontFamily: H, fontWeight: 800, fontSize: 'clamp(22px, 3vw, 30px)',
            color: '#141310', margin: '0 0 20px', letterSpacing: '-0.5px',
          }}>
            másGigas, mejor servicio, así de simple
          </h1>
          <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
            {[
              { label: 'Activación inmediata', svg: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden><path d="M13 2 4 14h6l-1 8 9-12h-6z" fill="#E9004C" /></svg> },
              { label: 'Pago 100% seguro',     svg: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden><rect x="4" y="10" width="16" height="10" rx="2" stroke="#E9004C" strokeWidth="1.6" /><path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="#E9004C" strokeWidth="1.6" /></svg> },
              { label: 'Recibo directo a tu correo', svg: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden><rect x="3" y="5" width="18" height="14" rx="2" stroke="#E9004C" strokeWidth="1.6" /><path d="m4 6 8 7 8-7" stroke="#E9004C" strokeWidth="1.6" /></svg> },
            ].map(({ label, svg }) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '7px', fontSize: '13.5px', color: '#6F7271' }}>
                {svg} {label}
              </div>
            ))}
          </div>
        </div>

        {/* Layout de 2 columnas */}
        <div
          className="recarga-layout"
          style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '40px', alignItems: 'start' }}
        >

          {/* ── SIDEBAR ──────────────────────────────────────────────── */}
          <div
            className="recarga-side"
            style={{ position: 'sticky', top: '88px', display: 'flex', flexDirection: 'column', gap: '28px' }}
          >
            {/* Step tracker */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              {STEPS_DEF.map((s, i) => {
                const done   = step > s.n || step === 4
                const active = step === s.n
                const hasLine = i < STEPS_DEF.length - 1
                const labelColor = (done || active) ? '#141310' : '#B7B5AE'
                const lineColor  = done ? '#E9004C' : '#F0D8DF'

                return (
                  <div key={s.n} style={{ display: 'flex', gap: '14px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      <StepCircle n={s.n} done={done} active={active} />
                      {hasLine && (
                        <div style={{ width: '2px', flex: 1, minHeight: '28px', background: lineColor }} />
                      )}
                    </div>
                    <div style={{ paddingBottom: hasLine ? '26px' : 0 }}>
                      <div style={{ fontFamily: H, fontWeight: 700, fontSize: '14px', color: labelColor }}>{s.label}</div>
                      <div style={{ fontSize: '12.5px', color: '#B7B5AE', marginTop: '2px' }}>{s.desc}</div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Summary card */}
            <div style={{ background: '#F4F4F4', borderRadius: '18px', padding: '22px' }}>
              <div style={{
                fontFamily: H, fontWeight: 700, fontSize: '12px',
                color: '#6F7271', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '14px',
              }}>
                Resumen
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13.5px' }}>
                {[
                  { label: 'Número',  val: summaryPhone },
                  { label: 'Correo',  val: summaryEmail },
                  { label: 'Paquete', val: summaryPkg   },
                ].map(({ label, val }) => (
                  <div key={label} style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                    <span style={{ color: '#6F7271' }}>{label}</span>
                    <span style={{ fontWeight: 700, color: '#141310', textAlign: 'right', maxWidth: '160px', wordBreak: 'break-word' }}>{val}</span>
                  </div>
                ))}
                <div style={{ height: '1px', background: '#E4E4E4', margin: '2px 0' }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                  <span style={{ fontWeight: 700, color: '#141310' }}>Total</span>
                  <span style={{ fontFamily: H, fontWeight: 800, color: '#E9004C', fontSize: '16px' }}>{summaryTotal}</span>
                </div>
              </div>
            </div>
          </div>

          {/* ── CONTENT ──────────────────────────────────────────────── */}
          <div>

            {/* ═══ PASO 1: Tus datos ═══ */}
            {step === 1 && (
              <>
                <h2 style={{ fontFamily: H, fontWeight: 800, fontSize: '24px', color: '#141310', margin: '0 0 4px' }}>Tus datos</h2>
                <p style={{ fontSize: '14px', color: '#6F7271', margin: '0 0 22px' }}>Solo necesitamos dos datos para tu recarga.</p>

                <div className="datos-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>

                  {/* Teléfono */}
                  <div>
                    <label style={{ fontFamily: H, fontWeight: 700, fontSize: '13px', color: '#141310', marginBottom: '8px', display: 'block' }}>
                      Número telefónico
                    </label>
                    <div style={{
                      display: 'flex', alignItems: 'center', gap: '10px',
                      border: `1.5px solid ${phoneOk ? '#2FAE66' : phoneErr ? '#E9004C' : '#E0E0E0'}`,
                      borderRadius: '14px', padding: '14px 16px', marginBottom: '8px',
                      background: '#FFFFFF',
                    }}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                        <path d="M6.6 10.8c1.4 2.7 3.6 4.9 6.3 6.3l2.1-2.1c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.5.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.7 21 3 13.3 3 4c0-.6.4-1 1-1h3.6c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.5.1.3 0 .7-.2 1z" stroke="#6F7271" strokeWidth="1.6" />
                      </svg>
                      <span style={{ fontFamily: H, fontWeight: 700, fontSize: '15px', color: '#141310' }}>+52</span>
                      <span style={{ width: '1px', height: '18px', background: '#E0E0E0', flexShrink: 0 }} />
                      <input
                        type="tel"
                        placeholder="55 0000 0000"
                        value={phone}
                        onChange={e => {
                          setPhone(e.target.value)
                          setPhoneErr('')
                        }}
                        inputMode="tel"
                        maxLength={14}
                        style={{ border: 'none', outline: 'none', fontSize: '15px', color: '#141310', flex: 1, background: 'transparent' }}
                      />
                      {phoneOk && <CheckIcon />}
                    </div>
                    {phoneOk
                      ? <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#2FAE66', fontSize: '12.5px', fontWeight: 600 }}><CheckIcon size={13} /> Número de 10 dígitos listo</div>
                      : phoneErr && <span style={{ fontSize: '12px', color: '#E9004C' }}>{phoneErr}</span>}
                  </div>

                  {/* Email */}
                  <div>
                    <label style={{ fontFamily: H, fontWeight: 700, fontSize: '13px', color: '#141310', marginBottom: '8px', display: 'block' }}>
                      Correo electrónico
                    </label>
                    <div style={{
                      display: 'flex', alignItems: 'center', gap: '10px',
                      border: `1.5px solid ${emailOk ? '#2FAE66' : emailErr ? '#E9004C' : '#E0E0E0'}`,
                      borderRadius: '14px', padding: '14px 16px', marginBottom: '8px',
                      background: '#FFFFFF',
                    }}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                        <rect x="3" y="5" width="18" height="14" rx="2" stroke="#6F7271" strokeWidth="1.6" />
                        <path d="m4 6 8 7 8-7" stroke="#6F7271" strokeWidth="1.6" />
                      </svg>
                      <input
                        type="email"
                        placeholder="tucorreo@email.com"
                        value={email}
                        onChange={e => {
                          setEmail(e.target.value)
                          setEmailErr('')
                        }}
                        style={{ border: 'none', outline: 'none', fontSize: '15px', color: '#141310', flex: 1, background: 'transparent' }}
                      />
                      {emailOk && <CheckIcon />}
                    </div>
                    {emailOk
                      ? <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#2FAE66', fontSize: '12.5px', fontWeight: 600 }}><CheckIcon size={13} /> Aquí te enviaremos tu recibo</div>
                      : emailErr && <span style={{ fontSize: '12px', color: '#E9004C' }}>{emailErr}</span>}
                  </div>
                </div>

                {/* Checkboxes */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '28px' }}>
                  <label style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '13.5px', color: '#141310', lineHeight: 1.5, cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={acceptTerms}
                      onChange={e => setAcceptTerms(e.target.checked)}
                      style={{ width: '18px', height: '18px', accentColor: '#E9004C', marginTop: '1px', flexShrink: 0, cursor: 'pointer' }}
                    />
                    Acepto los{' '}
                    <Link href="/legal/terminos" style={{ fontWeight: 700, textDecoration: 'underline', color: '#141310' }}>Términos de Servicio</Link>{' '}
                    y el{' '}
                    <Link href="/legal/privacidad" style={{ fontWeight: 700, textDecoration: 'underline', color: '#141310' }}>Aviso de Privacidad</Link>.
                  </label>
                  <label style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '13.5px', color: '#141310', lineHeight: 1.5, cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={saveInfo}
                      onChange={e => setSaveInfo(e.target.checked)}
                      style={{ width: '18px', height: '18px', accentColor: '#E9004C', marginTop: '1px', flexShrink: 0, cursor: 'pointer' }}
                    />
                    Guardar mi número y correo en este dispositivo para futuras recargas.
                  </label>
                </div>

                <button
                  onClick={goToStep2}
                  disabled={!step1Ok}
                  style={{
                    fontFamily: H, fontWeight: 700, fontSize: '16px',
                    padding: '16px 40px', borderRadius: '999px', border: 'none',
                    background: step1Ok ? '#E9004C' : '#F0A9C0',
                    color: '#FFFFFF', cursor: step1Ok ? 'pointer' : 'not-allowed',
                    transition: 'background 0.2s',
                  }}
                >
                  Continuar
                </button>
              </>
            )}

            {/* ═══ PASO 2: Elige tu paquete ═══ */}
            {step === 2 && (
              <>
                <h2 style={{ fontFamily: H, fontWeight: 800, fontSize: '24px', color: '#141310', margin: '0 0 4px' }}>Elige tu paquete</h2>
                <p style={{ fontSize: '14px', color: '#6F7271', margin: '0 0 20px' }}>Estos son los favoritos de nuestros usuarios ahora mismo.</p>

                {/* 3 paquetes destacados */}
                <div className="pkg-row" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '24px' }}>
                  {RECARGA_FEATURED.map(pkg => {
                    const sel = selectedId === pkg.id
                    return (
                      <div
                        key={pkg.id}
                        role="button"
                        tabIndex={0}
                        onClick={() => setSelectedId(pkg.id)}
                        onKeyDown={e => e.key === 'Enter' && setSelectedId(pkg.id)}
                        style={{
                          position: 'relative', cursor: 'pointer',
                          borderRadius: '20px', padding: '24px 20px 20px',
                          border: `2px solid ${sel ? '#E9004C' : pkg.badge ? '#FFD9C4' : '#EDEDED'}`,
                          background: sel ? '#FDF1F5' : '#FFFFFF',
                          boxShadow: pkg.badge ? '0 10px 30px rgba(255,107,26,0.12)' : 'none',
                        }}
                      >
                        {pkg.badge && (
                          <div style={{
                            position: 'absolute', top: '-11px', left: '50%', transform: 'translateX(-50%)',
                            background: '#FF6B1A', color: '#FFFFFF',
                            fontFamily: H, fontWeight: 700, fontSize: '10px',
                            padding: '5px 14px', borderRadius: '999px',
                            whiteSpace: 'nowrap', letterSpacing: '0.3px',
                          }}>
                            {pkg.badge}
                          </div>
                        )}
                        {sel && (
                          <div style={{
                            position: 'absolute', top: '14px', right: '14px',
                            width: '24px', height: '24px', borderRadius: '50%',
                            background: '#E9004C',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                          }}>
                            <CheckIcon color="#FFFFFF" size={13} />
                          </div>
                        )}
                        <div style={{ fontFamily: H, fontWeight: 700, fontSize: '11px', color: '#E9004C', letterSpacing: '0.5px', marginBottom: '10px' }}>{pkg.name}</div>
                        <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '4px' }}>
                          <span style={{ fontFamily: H, fontWeight: 800, fontSize: '34px', color: '#141310', lineHeight: 1 }}>{pkg.gbNum}</span>
                          <span style={{ fontFamily: H, fontWeight: 700, fontSize: '14px', color: '#141310' }}>GB</span>
                        </div>
                        <div style={{ fontSize: '12px', color: '#6F7271', marginBottom: '14px' }}>{pkg.tagline}</div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', marginBottom: '14px' }}>
                          {pkg.features.map(f => (
                            <div key={f} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#141310' }}>
                              <span style={{ color: '#FF6B1A', fontWeight: 700 }}>✓</span>{f}
                            </div>
                          ))}
                        </div>
                        <div style={{ height: '1px', background: '#F0E4E8', marginBottom: '12px' }} />
                        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: '14px' }}>
                          <span>
                            <span style={{ fontFamily: H, fontWeight: 800, fontSize: '22px', color: '#141310' }}>{pkg.price}</span>{' '}
                            <span style={{ fontSize: '12px', color: '#6F7271' }}>MXN</span>
                          </span>
                          <span style={{ fontSize: '11.5px', color: '#6F7271' }}>{pkg.days}</span>
                        </div>
                        <div style={{
                          textAlign: 'center', fontFamily: H, fontWeight: 700, fontSize: '13px',
                          padding: '11px', borderRadius: '999px',
                          background: sel ? '#E9004C' : '#F4F4F4',
                          color: sel ? '#FFFFFF' : '#141310',
                        }}>
                          {sel ? 'Seleccionado' : 'Elegir este paquete'}
                        </div>
                      </div>
                    )
                  })}
                </div>

                {/* Toggle "Ver más paquetes" */}
                <div style={{ marginBottom: '16px' }}>
                  <button
                    onClick={() => setShowMore(v => !v)}
                    style={{
                      fontFamily: H, fontWeight: 700, fontSize: '14px',
                      color: '#E9004C', background: 'none', border: 'none', cursor: 'pointer',
                      display: 'inline-flex', alignItems: 'center', gap: '6px', padding: 0,
                    }}
                  >
                    {showMore ? 'Ver menos opciones' : 'Ver más paquetes'}
                    <span style={{ display: 'inline-block', transition: 'transform .2s ease', transform: showMore ? 'rotate(180deg)' : 'rotate(0deg)' }}>▾</span>
                  </button>
                </div>

                {/* Grupos de paquetes adicionales */}
                {showMore && RECARGA_GROUPS.map(group => (
                  <div key={group.label} style={{ marginBottom: '24px' }}>
                    <div style={{
                      fontFamily: H, fontWeight: 700, fontSize: '12.5px',
                      color: '#6F7271', textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: '12px',
                    }}>
                      {group.label}
                    </div>
                    <div className="pkg-row" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
                      {group.items.map(pkg => {
                        const sel = selectedId === pkg.id
                        return (
                          <div
                            key={pkg.id}
                            role="button"
                            tabIndex={0}
                            onClick={() => setSelectedId(pkg.id)}
                            onKeyDown={e => e.key === 'Enter' && setSelectedId(pkg.id)}
                            style={{
                              position: 'relative', cursor: 'pointer',
                              borderRadius: '14px', padding: '14px',
                              border: `1.5px solid ${sel ? '#E9004C' : '#EDEDED'}`,
                              background: sel ? '#FDF1F5' : '#FFFFFF',
                            }}
                          >
                            {sel && (
                              <div style={{
                                position: 'absolute', top: '10px', right: '10px',
                                width: '20px', height: '20px', borderRadius: '50%',
                                background: '#E9004C',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                              }}>
                                <CheckIcon color="#FFFFFF" size={11} />
                              </div>
                            )}
                            <div style={{ fontFamily: H, fontWeight: 700, fontSize: '10px', color: '#E9004C', letterSpacing: '0.4px', marginBottom: '6px' }}>{pkg.name}</div>
                            <div style={{ fontFamily: H, fontWeight: 800, fontSize: '22px', color: '#141310', lineHeight: 1 }}>{pkg.gb}</div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '3px', margin: '8px 0', fontSize: '10.5px', color: '#141310' }}>
                              {pkg.features.slice(0, 2).map(f => (
                                <div key={f} style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                                  <span style={{ color: '#E9004C', fontWeight: 700 }}>✓</span>{f}
                                </div>
                              ))}
                            </div>
                            <div style={{ height: '1px', background: '#F0E4E8', marginBottom: '8px' }} />
                            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
                              <span>
                                <span style={{ fontFamily: H, fontWeight: 800, fontSize: '15px', color: '#141310' }}>{pkg.price}</span>{' '}
                                <span style={{ fontSize: '10px', color: '#6F7271' }}>MXN</span>
                              </span>
                              <span style={{ fontSize: '10px', color: '#6F7271' }}>{pkg.days}</span>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                ))}

                <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                  <button
                    onClick={() => back(1)}
                    style={{
                      fontFamily: H, fontWeight: 700, fontSize: '15px',
                      padding: '16px 28px', borderRadius: '999px',
                      border: '1.5px solid #141310', background: 'transparent', color: '#141310', cursor: 'pointer',
                    }}
                  >
                    Atrás
                  </button>
                  <button
                    onClick={goToStep3}
                    style={{
                      fontFamily: H, fontWeight: 700, fontSize: '16px',
                      padding: '16px 40px', borderRadius: '999px',
                      border: 'none', background: '#E9004C', color: '#FFFFFF', cursor: 'pointer',
                    }}
                  >
                    Continuar
                  </button>
                </div>
              </>
            )}

            {/* ═══ PASO 3: Confirma y paga ═══ */}
            {step === 3 && (
              <>
                <h2 style={{ fontFamily: H, fontWeight: 800, fontSize: '24px', color: '#141310', margin: '0 0 4px' }}>Confirma y paga</h2>
                <p style={{ fontSize: '14px', color: '#6F7271', margin: '0 0 22px' }}>Revisa tu recarga antes de pagar.</p>

                <div className="pay-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '28px' }}>

                  {/* Columna izquierda: resumen + checkbox de conformidad */}
                  <div style={{ background: '#FDF1F5', borderRadius: '18px', padding: '8px 20px', height: 'fit-content' }}>
                    {[
                      { label: 'Número',   val: `+52 ${phoneClear.slice(0,2)} ${phoneClear.slice(2,6)} ${phoneClear.slice(6)}` },
                      { label: 'Correo',   val: email },
                      { label: 'Paquete',  val: `${selectedPkg.name} · ${selectedPkg.gb}` },
                      { label: 'Vigencia', val: selectedPkg.days },
                    ].map(({ label, val }) => (
                      <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 0', borderBottom: '1px solid #F5D9E3' }}>
                        <span style={{ fontSize: '14px', color: '#6F7271' }}>{label}</span>
                        <span style={{ fontFamily: H, fontWeight: 700, fontSize: '14px', color: '#141310', textAlign: 'right', maxWidth: '160px', wordBreak: 'break-word' }}>{val}</span>
                      </div>
                    ))}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0', borderBottom: '1px solid #F5D9E3' }}>
                      <span style={{ fontFamily: H, fontWeight: 800, fontSize: '15px', color: '#141310' }}>Total</span>
                      <span style={{ fontFamily: H, fontWeight: 800, fontSize: '24px', color: '#E9004C' }}>{selectedPkg.price} MXN</span>
                    </div>

                    {/* Checkbox de conformidad — el botón de pago está deshabilitado hasta marcarlo */}
                    <label style={{
                      display: 'flex', alignItems: 'flex-start', gap: '10px',
                      fontSize: '13.5px', color: '#141310', lineHeight: 1.5,
                      padding: '16px 0', cursor: 'pointer',
                    }}>
                      <input
                        type="checkbox"
                        checked={confirmPay}
                        onChange={e => setConfirmPay(e.target.checked)}
                        style={{ width: '18px', height: '18px', accentColor: '#E9004C', marginTop: '1px', flexShrink: 0, cursor: 'pointer' }}
                      />
                      Estoy conforme con realizar el siguiente pago de{' '}
                      <strong>{selectedPkg.price} MXN</strong> al número +52 {phoneClear.slice(0,2)} {phoneClear.slice(2,6)} {phoneClear.slice(6)}.
                    </label>
                  </div>

                  {/* Columna derecha: datos de tarjeta + botón de pago */}
                  <div>
                    <label style={{ fontFamily: H, fontWeight: 700, fontSize: '13px', color: '#141310', marginBottom: '8px', display: 'block' }}>
                      Datos de tu tarjeta
                    </label>

                    {/* ─────────────────────────────────────────────────────────────
                        TODO: integrar Stripe Elements aquí
                        Reemplazar este placeholder por <CardElement> de @stripe/react-stripe-js.
                        El elemento monta un iframe seguro con los campos de número,
                        fecha de expiración y CVC directamente desde Stripe.
                        Documentación: https://stripe.com/docs/stripe-js/react
                        ───────────────────────────────────────────────────────── */}
                    <div style={{
                      display: 'flex', alignItems: 'center', gap: '10px',
                      border: '1px solid #F0D8DF', borderRadius: '14px',
                      padding: '14px 16px', marginBottom: '20px',
                      background: '#FFFFFF',
                    }}>
                      <svg width="22" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                        <rect x="2" y="5" width="20" height="14" rx="2" stroke="#B7B5AE" strokeWidth="1.6" />
                        <path d="M2 9.5h20" stroke="#B7B5AE" strokeWidth="1.6" />
                      </svg>
                      <span style={{ fontSize: '14px', color: '#B7B5AE', flex: 1 }}>Número de tarjeta</span>
                      <span style={{ fontSize: '14px', color: '#B7B5AE' }}>MM/AA</span>
                      <span style={{ fontSize: '14px', color: '#B7B5AE', marginLeft: '8px' }}>CVC</span>
                    </div>

                    {/* Botón de pago — deshabilitado hasta que confirmPay sea true */}
                    <button
                      onClick={handlePay}
                      disabled={!confirmPay || paying}
                      style={{
                        width: '100%',
                        fontFamily: H, fontWeight: 700, fontSize: '16px',
                        padding: '16px', borderRadius: '999px', border: 'none',
                        background: confirmPay && !paying ? '#E9004C' : '#F0A9C0',
                        color: '#FFFFFF',
                        cursor: confirmPay && !paying ? 'pointer' : 'not-allowed',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                        transition: 'background 0.2s',
                      }}
                    >
                      {paying ? 'Procesando…' : (
                        <>
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                            <rect x="5" y="10" width="14" height="9" rx="2" stroke="#FFFFFF" strokeWidth="1.6" />
                            <path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="#FFFFFF" strokeWidth="1.6" />
                          </svg>
                          Pagar {selectedPkg.price} MXN
                        </>
                      )}
                    </button>

                    <button
                      onClick={() => back(2)}
                      style={{
                        width: '100%', marginTop: '12px',
                        fontFamily: H, fontWeight: 700, fontSize: '15px',
                        padding: '14px', borderRadius: '999px',
                        border: '1.5px solid #141310', background: 'transparent', color: '#141310', cursor: 'pointer',
                      }}
                    >
                      Atrás
                    </button>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '16px' }}>
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden>
                        <rect x="4" y="10" width="16" height="10" rx="2" stroke="#2FAE66" strokeWidth="1.6" />
                        <path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="#2FAE66" strokeWidth="1.6" />
                      </svg>
                      <span style={{ fontSize: '12.5px', color: '#6F7271' }}>Pago procesado de forma segura por Stripe</span>
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* ═══ PASO 4: Confirmación ═══ */}
            {step === 4 && (
              <div style={{
                background: '#F4F4F4', borderRadius: '24px', padding: '48px 40px', textAlign: 'center',
              }}>
                <div style={{
                  width: '64px', height: '64px', borderRadius: '50%',
                  background: 'rgba(47,174,102,0.12)', border: '1.5px solid rgba(47,174,102,0.4)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px',
                }}>
                  <CheckIcon color="#2FAE66" size={28} />
                </div>
                <div style={{ fontFamily: H, fontWeight: 700, fontSize: '12px', color: '#FF6B1A', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px' }}>
                  ¡Recarga exitosa!
                </div>
                <h2 style={{ fontFamily: H, fontWeight: 800, fontSize: '28px', color: '#141310', margin: '0 0 16px' }}>
                  Tu recarga está activa
                </h2>
                <p style={{ fontSize: '15px', color: '#6F7271', lineHeight: 1.6, margin: '0 auto 28px', maxWidth: '380px' }}>
                  <strong style={{ color: '#141310' }}>{selectedPkg.gb}</strong> activados en el número{' '}
                  <strong style={{ color: '#141310' }}>+52 {phoneClear.slice(0,2)} {phoneClear.slice(2,6)} {phoneClear.slice(6)}</strong>.
                  Te enviamos el recibo a <strong style={{ color: '#141310' }}>{email}</strong>.
                </p>
                <div style={{
                  background: '#FFFFFF', borderRadius: '16px', padding: '20px 24px',
                  display: 'inline-flex', flexDirection: 'column', gap: '10px',
                  fontSize: '14px', textAlign: 'left', margin: '0 auto 28px', minWidth: '260px',
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '24px' }}>
                    <span style={{ color: '#6F7271' }}>Paquete</span>
                    <span style={{ fontWeight: 700 }}>{selectedPkg.name}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '24px' }}>
                    <span style={{ color: '#6F7271' }}>Vigencia</span>
                    <span style={{ fontWeight: 700 }}>{selectedPkg.days}</span>
                  </div>
                  <div style={{ height: '1px', background: '#EDEDED' }} />
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '24px' }}>
                    <span style={{ fontWeight: 700 }}>Total pagado</span>
                    <span style={{ fontFamily: H, fontWeight: 800, color: '#E9004C', fontSize: '16px' }}>{selectedPkg.price} MXN</span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
                  <Link
                    href="/"
                    style={{
                      fontFamily: H, fontWeight: 700, fontSize: '15px',
                      padding: '14px 28px', borderRadius: '999px',
                      border: '1.5px solid #141310', color: '#141310',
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
                    Ver en Mi másG
                  </Link>
                </div>
              </div>
            )}

          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />

      {/* Responsive */}
      <style>{`
        @media (max-width: 900px) {
          .recarga-layout { grid-template-columns: 1fr !important; }
          .recarga-side   { position: relative !important; top: 0 !important; }
          .datos-grid     { grid-template-columns: 1fr !important; }
          .pay-grid       { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 880px) {
          .pkg-row { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 560px) {
          .pkg-row { grid-template-columns: 1fr !important; }
        }
        input[type=checkbox] { cursor: pointer; }
        input::placeholder   { color: #B7B5AE; }
      `}</style>

    </div>
  )
}
