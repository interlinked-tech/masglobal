'use client'
import { useState } from 'react'
import Link from 'next/link'

type IconProps = { size?: number; color?: string; strokeWidth?: number; style?: React.CSSProperties }
type IconFn = (props: IconProps) => React.ReactElement

function Smartphone({ size = 16, color = 'currentColor', strokeWidth = 1.8 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="5" y="2" width="14" height="20" rx="2" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <line x1="12" y1="18" x2="12.01" y2="18" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </svg>
  )
}
function Download({ size = 16, color = 'currentColor', strokeWidth = 1.8 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
      <polyline points="7 10 12 15 17 10" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
      <line x1="12" y1="15" x2="12" y2="3" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </svg>
  )
}
function Zap({ size = 16, color = 'currentColor', strokeWidth = 1.8 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
function Wrench({ size = 16, color = 'currentColor', strokeWidth = 1.8 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
function BarChart2({ size = 16, color = 'currentColor', strokeWidth = 1.8 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <line x1="18" y1="20" x2="18" y2="10" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <line x1="12" y1="20" x2="12" y2="4" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <line x1="6" y1="20" x2="6" y2="14" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </svg>
  )
}
function BookOpen({ size = 16, color = 'currentColor', strokeWidth = 1.8 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
function ChevronDown({ size = 16, color = 'currentColor', strokeWidth = 1.8, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" style={style}>
      <path d="M6 9l6 6 6-6" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
function MessageSquare({ size = 16, color = 'currentColor', strokeWidth = 1.8 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

type Section = {
  id:    string
  label: string
  Icon:  IconFn
  items: { q: string; a: () => React.ReactNode }[]
}

const SECTIONS: Section[] = [
  {
    id:    'compatibilidad',
    label: 'Compatibilidad',
    Icon:  Smartphone,
    items: [
      {
        q: '¿Qué necesito para usar una eSIM?',
        a: () => (
          <>
            <p style={{ margin: '0 0 8px' }}>Tres requisitos:</p>
            <ol style={{ paddingLeft: 20, margin: 0, lineHeight: 1.65 }}>
              <li><strong>Teléfono compatible con eSIM</strong>: la mayoría de modelos desde 2018 lo son (iPhone XS en adelante, Samsung Galaxy S20+, Google Pixel 3+).</li>
              <li><strong>Teléfono desbloqueado de red</strong>: si lo compraste con un operador (Telcel, AT&T, etc.) asegúrate de que esté desbloqueado antes de viajar.</li>
              <li><strong>Conexión a internet</strong> para escanear y descargar el perfil eSIM (Wi-Fi o datos móviles).</li>
            </ol>
          </>
        ),
      },
      {
        q: '¿Cómo sé si mi iPhone es compatible?',
        a: () => (
          <p style={{ margin: 0 }}>
            Ve a <strong>Ajustes → General → Información</strong>. Si ves el campo <em>&ldquo;Número de eSIM&rdquo;</em> o <em>&ldquo;EID&rdquo;</em>, tu iPhone soporta eSIM. Son compatibles: iPhone XS, XS Max, XR, 11, 12, 13, 14, 15, 16 y todas sus variantes (Pro, Plus, Pro Max, Mini).
          </p>
        ),
      },
      {
        q: '¿Cómo sé si mi Android es compatible?',
        a: () => (
          <p style={{ margin: 0 }}>
            Ve a <strong>Ajustes → Conexiones → Administrador de SIM</strong> (Samsung) o <strong>Ajustes → Red → SIM y red → Añadir SIM</strong> (Pixel). Si aparece la opción de añadir una eSIM, tu teléfono es compatible.
          </p>
        ),
      },
      {
        q: '¿Funciona con teléfonos bloqueados por operador?',
        a: () => (
          <p style={{ margin: 0 }}>
            No. Si tu teléfono está bloqueado a un operador específico, no aceptará perfiles eSIM de otros operadores. Contacta a tu operador para solicitar el desbloqueo: es gratuito en la mayoría de los casos una vez que el contrato está liquidado.
          </p>
        ),
      },
    ],
  },
  {
    id:    'instalacion',
    label: 'Instalación',
    Icon:  Download,
    items: [
      {
        q: '¿Cómo instalo la eSIM en iPhone?',
        a: () => (
          <>
            <ol style={{ paddingLeft: 20, margin: '0 0 10px', lineHeight: 1.65 }}>
              <li>Abre el email de masGlobal con tu código QR.</li>
              <li>En tu iPhone, ve a <strong>Ajustes → Datos móviles → Añadir plan</strong>.</li>
              <li>Selecciona <strong>&ldquo;Usar código QR&rdquo;</strong>.</li>
              <li>Apunta la cámara al código QR del email.</li>
              <li>Confirma la instalación cuando el teléfono lo solicite.</li>
              <li>Asigna un nombre al plan (ej. &ldquo;Viaje Europa&rdquo;) para identificarlo fácilmente.</li>
            </ol>
            <p style={{ margin: 0, fontSize: 13, color: '#9aa6ac' }}>
              La descarga tarda entre 30 segundos y 2 minutos. Necesitas conexión a internet (usa el Wi-Fi del hotel o aeropuerto antes de salir).
            </p>
          </>
        ),
      },
      {
        q: '¿Cómo instalo la eSIM en Android (Samsung, Pixel)?',
        a: () => (
          <>
            <p style={{ margin: '0 0 6px' }}><strong>Samsung Galaxy:</strong></p>
            <ol style={{ paddingLeft: 20, margin: '0 0 14px', lineHeight: 1.65 }}>
              <li>Ve a <strong>Ajustes → Conexiones → Administrador de SIM</strong>.</li>
              <li>Pulsa <strong>&ldquo;Añadir plan móvil&rdquo;</strong>.</li>
              <li>Selecciona <strong>&ldquo;Escanear código QR&rdquo;</strong> y escanea el código del email.</li>
            </ol>
            <p style={{ margin: '0 0 6px' }}><strong>Google Pixel:</strong></p>
            <ol style={{ paddingLeft: 20, margin: 0, lineHeight: 1.65 }}>
              <li>Ve a <strong>Ajustes → Red e Internet → SIM</strong>.</li>
              <li>Pulsa el icono <strong>&ldquo;+&rdquo;</strong> y selecciona <strong>&ldquo;Descargar SIM&rdquo;</strong>.</li>
              <li>Escanea el código QR del email.</li>
            </ol>
          </>
        ),
      },
      {
        q: '¿Puedo instalar la eSIM manualmente sin escanear el QR?',
        a: () => (
          <>
            <p style={{ margin: '0 0 8px' }}>
              Sí. En el email también encontrarás un <strong>código de activación manual</strong> (formato{' '}
              <code style={{ background: '#F0F0F0', padding: '2px 5px', borderRadius: 4, fontSize: 12 }}>
                LPA:1$servidor$código
              </code>).
            </p>
            <ul style={{ paddingLeft: 20, margin: 0, lineHeight: 1.65 }}>
              <li><strong>iPhone:</strong> Ajustes → Datos móviles → Añadir plan → Introducir datos manualmente.</li>
              <li><strong>Samsung:</strong> Administrador de SIM → Añadir plan móvil → Introducir código de activación.</li>
              <li><strong>Pixel:</strong> Red e Internet → SIM → &ldquo;+&rdquo; → Introducir código.</li>
            </ul>
          </>
        ),
      },
      {
        q: '¿Necesito desactivar mi SIM física para instalar la eSIM?',
        a: () => (
          <p style={{ margin: 0 }}>
            No. La eSIM coexiste con tu SIM física. Puedes tener ambas activas a la vez: tu número local en la SIM física y datos del extranjero en la eSIM. En Ajustes puedes elegir qué SIM usar para llamadas, mensajes y datos.
          </p>
        ),
      },
    ],
  },
  {
    id:    'activacion',
    label: 'Activación',
    Icon:  Zap,
    items: [
      {
        q: '¿Cuándo activo la eSIM?',
        a: () => (
          <p style={{ margin: 0 }}>
            Instala la eSIM antes de salir (en casa o en el aeropuerto con Wi-Fi). <strong>Actívala cuando llegues a tu destino</strong>: enciéndela en Ajustes → Datos móviles → [nombre de tu plan] → activar. El teléfono buscará red automáticamente.
          </p>
        ),
      },
      {
        q: '¿Cómo activo la eSIM como línea de datos principal?',
        a: () => (
          <>
            <p style={{ margin: '0 0 6px' }}><strong>iPhone:</strong> Ajustes → Datos móviles → Datos móviles → selecciona el plan eSIM.</p>
            <p style={{ margin: '0 0 6px' }}><strong>Android:</strong> Ajustes → Conexiones → Administrador de SIM → Datos móviles → selecciona el plan eSIM.</p>
            <p style={{ margin: 0, fontSize: 13, color: '#9aa6ac' }}>
              Mantén el roaming de datos desactivado en tu SIM física para evitar cargos inesperados de tu operador de origen.
            </p>
          </>
        ),
      },
      {
        q: '¿La eSIM funciona desde que aterrizo?',
        a: () => (
          <p style={{ margin: 0 }}>
            Sí, en cuanto el avión aterrice y actives los datos móviles. No necesitas conectarte al Wi-Fi del aeropuerto ni hacer nada especial. El perfil ya está descargado en tu teléfono.
          </p>
        ),
      },
    ],
  },
  {
    id:    'problemas',
    label: 'Problemas',
    Icon:  Wrench,
    items: [
      {
        q: 'El código QR no funciona al escanearlo',
        a: () => (
          <>
            <p style={{ margin: '0 0 8px' }}>Prueba en este orden:</p>
            <ol style={{ paddingLeft: 20, margin: '0 0 10px', lineHeight: 1.65 }}>
              <li>Asegúrate de tener buena iluminación y brillo alto en la pantalla donde ves el QR.</li>
              <li>Usa el código de instalación manual (viene en el mismo email).</li>
              <li>Reinicia el teléfono e intenta de nuevo.</li>
              <li>Verifica que el teléfono esté conectado a internet (Wi-Fi) durante la instalación.</li>
              <li>Usa el email original, no una captura de pantalla del QR.</li>
            </ol>
            <p style={{ margin: 0, fontSize: 13, color: '#9aa6ac' }}>
              Cada código QR es de uso único y solo puede instalarse en un dispositivo. Si ya se instaló en otro teléfono, no podrás usarlo de nuevo.
            </p>
          </>
        ),
      },
      {
        q: 'La eSIM está instalada pero no tengo datos',
        a: () => (
          <>
            <p style={{ margin: '0 0 8px' }}>Revisa estos puntos en orden:</p>
            <ol style={{ paddingLeft: 20, margin: 0, lineHeight: 1.65 }}>
              <li>Confirma que la eSIM está <strong>activada</strong> (el toggle en Ajustes → Datos móviles debe estar encendido).</li>
              <li>Selecciona la eSIM como fuente de datos móviles (no la SIM física).</li>
              <li>Activa el <strong>roaming de datos</strong> en la eSIM; algunos planes lo requieren.</li>
              <li>Reinicia el teléfono.</li>
              <li>Verifica que estés en el país para el que compraste el plan.</li>
            </ol>
          </>
        ),
      },
      {
        q: 'Se me agotaron los datos antes de lo esperado',
        a: () => (
          <p style={{ margin: 0 }}>
            Revisa tu consumo en{' '}
            <Link href="/cuenta" style={{ color: '#E9004C', fontWeight: 700 }}>Mis eSIMs</Link>.
            {' '}Si necesitas más datos, compra un nuevo plan para el mismo destino: los datos se acumularán. Activa el modo Wi-Fi siempre que puedas para alargar el plan.
          </p>
        ),
      },
      {
        q: 'Cambié de teléfono: ¿puedo transferir la eSIM?',
        a: () => (
          <p style={{ margin: 0 }}>
            No directamente. Cada perfil eSIM está ligado al dispositivo donde se instaló. Si cambias de teléfono deberás comprar un plan nuevo. Guarda el código de activación del email por si necesitas reinstalar en el mismo dispositivo (por ejemplo tras un restablecimiento de fábrica).
          </p>
        ),
      },
    ],
  },
  {
    id:    'consumo',
    label: 'Consumo',
    Icon:  BarChart2,
    items: [
      {
        q: '¿Cómo veo cuántos datos me quedan?',
        a: () => (
          <p style={{ margin: 0 }}>
            Entra a{' '}
            <Link href="/cuenta" style={{ color: '#E9004C', fontWeight: 700 }}>Mis eSIMs</Link>
            {': '}ahí verás una barra de progreso con los GB usados y restantes de cada plan activo. También puedes verlo directamente en Ajustes → Datos móviles de tu teléfono.
          </p>
        ),
      },
      {
        q: '¿Cuánto dura la validez del plan?',
        a: () => (
          <p style={{ margin: 0 }}>
            La validez empieza a contar <strong>desde que activas la eSIM</strong>, no desde que la instalas. Los días restantes aparecen en{' '}
            <Link href="/cuenta" style={{ color: '#E9004C', fontWeight: 700 }}>Mis eSIMs</Link>
            {' '}junto al consumo. Planifica la instalación para justo antes de viajar.
          </p>
        ),
      },
      {
        q: '¿Qué pasa si se acaba la validez antes que los datos?',
        a: () => (
          <p style={{ margin: 0 }}>
            El plan deja de funcionar en la fecha de expiración, independientemente de si te quedan datos. Los GB no usados no se acumulan ni se transfieren a un plan nuevo.
          </p>
        ),
      },
    ],
  },
  {
    id:    'glosario',
    label: 'Glosario',
    Icon:  BookOpen,
    items: [
      {
        q: 'eSIM',
        a: () => <p style={{ margin: 0 }}><em>Embedded SIM</em>: SIM integrada físicamente en el chipset del teléfono. Se activa digitalmente mediante un código QR, sin tarjeta física.</p>,
      },
      {
        q: 'ICCID',
        a: () => (
          <p style={{ margin: 0 }}>
            <em>Integrated Circuit Card Identifier</em>: número de 19-20 dígitos que identifica de forma única tu eSIM. Lo verás en tu perfil de{' '}
            <Link href="/cuenta" style={{ color: '#E9004C', fontWeight: 700 }}>Mis eSIMs</Link>.
          </p>
        ),
      },
      {
        q: 'LPA / Código de activación',
        a: () => (
          <p style={{ margin: 0 }}>
            <em>Local Profile Assistant</em>: el protocolo y código (formato{' '}
            <code style={{ background: '#F0F0F0', padding: '2px 5px', borderRadius: 4, fontSize: 12 }}>
              LPA:1$servidor$token
            </code>
            ) que tu teléfono usa para descargar el perfil eSIM. Es la alternativa al QR.
          </p>
        ),
      },
      {
        q: 'APN',
        a: () => <p style={{ margin: 0 }}><em>Access Point Name</em>: punto de acceso que tu teléfono usa para conectarse a internet a través de la red móvil. Normalmente se configura automáticamente con la eSIM.</p>,
      },
      {
        q: 'Roaming',
        a: () => <p style={{ margin: 0 }}>Con una eSIM de viaje de masGlobal, los datos ya incluyen acceso local, no es roaming en el sentido tradicional, y no hay cargos adicionales sorpresa.</p>,
      },
      {
        q: 'Desbloqueo de red',
        a: () => <p style={{ margin: 0 }}>Proceso que permite a un teléfono conectarse a operadores distintos del que lo vendió. Es un requisito para usar eSIMs de viaje. Se solicita al operador, generalmente gratuito al terminar el contrato.</p>,
      },
    ],
  },
]

export default function AyudaPage() {
  const [activeCat, setActiveCat] = useState('compatibilidad')
  const [open, setOpen]           = useState<string | null>(null)

  const section = SECTIONS.find(s => s.id === activeCat) ?? SECTIONS[0]

  function toggleItem(key: string) {
    setOpen(prev => prev === key ? null : key)
  }

  return (
    <div style={{ background: '#F4F4F4', color: '#141310', fontFamily: 'var(--font-sans)', minHeight: '100vh' }}>

      {/* Hero */}
      <div style={{
        background: 'linear-gradient(160deg,#141310,#1e1b17)',
        color: '#fff',
        padding: 'clamp(44px,6vw,72px) clamp(20px,5vw,40px)',
      }}>
        <div style={{ maxWidth: 720, margin: '0 auto' }}>
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '.16em',
            textTransform: 'uppercase', color: 'rgba(255,107,26,.9)', marginBottom: 16,
          }}>
            Soporte
          </div>
          <h1 style={{
            fontFamily: 'var(--font-bricolage)', fontWeight: 800,
            fontSize: 'clamp(30px,4.5vw,50px)', letterSpacing: '-.03em',
            margin: '0 0 14px',
          }}>
            Centro de ayuda
          </h1>
          <p style={{ fontSize: 'clamp(14px,1.3vw,17px)', color: 'rgba(255,255,255,.8)', margin: 0, lineHeight: 1.55, maxWidth: 540 }}>
            Todo lo que necesitas saber para usar tu eSIM sin complicaciones. Desde compatibilidad hasta instalación y solución de problemas.
          </p>

          {/* Category pills — 5 principales + Glosario en línea propia */}
          <div style={{ marginTop: 28, display: 'flex', flexDirection: 'column', gap: 8 }}>
            {/* Primeros 5 tabs con wrap */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {SECTIONS.slice(0, 5).map(s => {
                const isActive = s.id === activeCat
                return (
                  <button
                    key={s.id}
                    onClick={() => { setActiveCat(s.id); setOpen(null) }}
                    style={{
                      cursor: 'pointer',
                      fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 700,
                      padding: '8px 16px', borderRadius: 100,
                      display: 'flex', alignItems: 'center', gap: 7,
                      transition: 'all .15s',
                      ...(isActive
                        ? { background: '#FF6B1A', color: '#141310', border: '1px solid #FF6B1A' }
                        : { background: 'rgba(255,255,255,.12)', color: 'rgba(255,255,255,.9)', border: '1px solid rgba(255,255,255,.25)' }),
                    }}
                  >
                    <s.Icon size={14} strokeWidth={2} color={isActive ? '#141310' : 'rgba(255,255,255,.85)'} />
                    {s.label}
                  </button>
                )
              })}
            </div>
            {/* Glosario en su propia línea */}
            {(() => {
              const s = SECTIONS[5]
              const isActive = s.id === activeCat
              return (
                <div>
                  <button
                    onClick={() => { setActiveCat(s.id); setOpen(null) }}
                    style={{
                      cursor: 'pointer',
                      fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 700,
                      padding: '8px 16px', borderRadius: 100,
                      display: 'inline-flex', alignItems: 'center', gap: 7,
                      transition: 'all .15s',
                      ...(isActive
                        ? { background: '#FF6B1A', color: '#141310', border: '1px solid #FF6B1A' }
                        : { background: 'rgba(255,255,255,.12)', color: 'rgba(255,255,255,.9)', border: '1px solid rgba(255,255,255,.25)' }),
                    }}
                  >
                    <s.Icon size={14} strokeWidth={2} color={isActive ? '#141310' : 'rgba(255,255,255,.85)'} />
                    {s.label}
                  </button>
                </div>
              )
            })()}
          </div>
        </div>
      </div>

      {/* FAQ accordion */}
      <div style={{ maxWidth: 720, margin: '0 auto', padding: 'clamp(28px,3.5vw,44px) clamp(20px,5vw,40px)' }}>

        {section.id === 'glosario' ? (
          <div>
            <div style={{
              fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '.14em',
              textTransform: 'uppercase', color: '#6F7271',
              display: 'flex', alignItems: 'center', gap: 8, marginBottom: 18,
            }}>
              <section.Icon size={14} color="#6F7271" strokeWidth={1.8} />
              {section.label}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
              {section.items.map(item => (
                <div key={item.q} style={{
                  flex: '1 1 260px',
                  background: '#fff', border: '1.5px solid #E0E0E0', borderRadius: 16,
                  padding: '18px 18px',
                }}>
                  <div style={{
                    fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700,
                    color: '#141310', letterSpacing: '.04em',
                    marginBottom: 9, paddingBottom: 9, borderBottom: '1px solid #E0E0E0',
                  }}>
                    {item.q}
                  </div>
                  <div style={{ fontSize: 13.5, color: '#6F7271', lineHeight: 1.55 }}>
                    {item.a()}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div>
            <div style={{
              fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '.14em',
              textTransform: 'uppercase', color: '#6F7271',
              display: 'flex', alignItems: 'center', gap: 8, marginBottom: 18,
            }}>
              <section.Icon size={14} color="#6F7271" strokeWidth={1.8} />
              {section.label}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {section.items.map((item, i) => {
                const key    = `${section.id}:${i}`
                const isOpen = open === key
                return (
                  <div
                    key={key}
                    style={{
                      background: '#fff', border: `1.5px solid ${isOpen ? '#FF6B1A' : '#E0E0E0'}`,
                      borderRadius: 16, overflow: 'hidden',
                      transition: 'border-color .15s',
                    }}
                  >
                    <button
                      onClick={() => toggleItem(key)}
                      style={{
                        width: '100%', cursor: 'pointer', background: 'none', border: 'none',
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12,
                        padding: '16px 18px', textAlign: 'left',
                        fontFamily: 'var(--font-sans)', fontSize: 14.5, fontWeight: 700, color: '#141310',
                      }}
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        size={18}
                        strokeWidth={1.8}
                        color="#6F7271"
                        style={{ flexShrink: 0, transition: 'transform .2s', transform: isOpen ? 'rotate(180deg)' : 'none' }}
                      />
                    </button>
                    <div style={{
                      maxHeight: isOpen ? 900 : 0,
                      overflow: 'hidden',
                      transition: 'max-height .25s ease',
                    }}>
                      <div style={{
                        padding: '14px 18px 18px',
                        borderTop: '1px solid #E0E0E0',
                        fontSize: 14, color: '#6F7271', lineHeight: 1.65,
                      }}>
                        {item.a()}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Help block */}
        <div style={{
          marginTop: 36,
          background: 'linear-gradient(135deg,#E9004C,#141310)',
          borderRadius: 20, padding: 'clamp(20px,2.5vw,30px)',
          display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 18,
          justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
            <div style={{
              width: 38, height: 38, borderRadius: 10, flexShrink: 0,
              background: 'rgba(255,255,255,.12)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <MessageSquare size={18} color="rgba(255,255,255,.9)" strokeWidth={1.8} />
            </div>
            <div>
              <div style={{
                fontFamily: 'var(--font-bricolage)', fontWeight: 800, fontSize: 18, color: '#fff', marginBottom: 6,
              }}>
                ¿No encontraste tu respuesta?
              </div>
              <div style={{ fontSize: 13.5, color: 'rgba(255,255,255,.78)' }}>
                Escríbenos a{' '}
                <a href="mailto:hola@masglobal.mx" style={{ color: '#FF6B1A', fontWeight: 700 }}>
                  hola@masglobal.mx
                </a>
                {'; '}
                respondemos en menos de 24 h.
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <Link
              href="/que-es-esim"
              style={{
                background: 'rgba(255,255,255,.15)', color: '#fff',
                border: '1px solid rgba(255,255,255,.3)',
                fontWeight: 700, fontSize: 13.5, padding: '12px 18px',
                borderRadius: 100, textDecoration: 'none', whiteSpace: 'nowrap',
              }}
            >
              ¿Qué es una eSIM?
            </Link>
            <Link
              href="/planes"
              style={{
                background: '#FF6B1A', color: '#141310',
                fontWeight: 700, fontSize: 13.5, padding: '12px 18px',
                borderRadius: 100, textDecoration: 'none', whiteSpace: 'nowrap',
              }}
            >
              Ver planes
            </Link>
          </div>
        </div>

      </div>
    </div>
  )
}
