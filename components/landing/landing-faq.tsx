'use client'
import { useState } from 'react'

const FAQS = [
  {
    q: '¿Cómo activo mi eSIM?',
    a: 'Te llega un QR a tu correo en segundos. Lo escaneas desde los ajustes de tu teléfono y listo, sin cambiar tu SIM física ni tu número.',
  },
  {
    q: '¿Mi teléfono es compatible?',
    a: 'La mayoría de los equipos desde 2018 soportan eSIM (iPhone XS+, Pixel 3+, Galaxy S20+ y más). Puedes verificarlo en Ajustes → General → Información y buscar el campo "EID" o "Número de eSIM".',
  },
  {
    q: '¿Qué es Raíz del Lugar exactamente?',
    a: 'Es nuestro programa de impacto: el 5% de cada compra financia comunidades locales y conservación ambiental. Ya incluido en el precio que pagas, no es una donación aparte ni un botón al final.',
  },
  {
    q: '¿Puedo seguir usando WhatsApp y mi número?',
    a: 'Sí. Tu línea principal sigue activa para llamadas y mensajes; UAIRA te da los datos. Usas WhatsApp, mapas y todo con normalidad, sin cambiar tarjeta.',
  },
]

export function LandingFaq() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <div
      className="grid gap-3"
      style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))' }}
    >
      {FAQS.map((f, i) => {
        const isOpen = open === i
        return (
          <div
            key={i}
            className="overflow-hidden"
            style={{
              background: '#fff',
              border: '1.5px solid #ecdcc2',
              borderRadius: 18,
            }}
          >
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="w-full flex items-center justify-between gap-3 text-left cursor-pointer px-[17px] py-[17px]"
              style={{ background: 'none', border: 'none', fontFamily: 'var(--font-sans)' }}
              aria-expanded={isOpen}
            >
              <span className="text-[15px] font-bold" style={{ color: '#0d3b54' }}>
                {f.q}
              </span>
              <span
                className="flex-none flex items-center justify-center w-[26px] h-[26px] rounded-full transition-transform duration-200"
                style={{
                  background: '#fbf3e4',
                  transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M6 9l6 6 6-6" stroke="#0d3b54" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </button>
            <div
              className="overflow-hidden transition-all duration-250 ease-in-out"
              style={{
                maxHeight: isOpen ? 240 : 0,
                opacity: isOpen ? 1 : 0,
              }}
            >
              <p
                className="m-0 px-[17px] pb-[17px] text-[13.5px] leading-relaxed"
                style={{ color: '#5a6a72' }}
              >
                {f.a}
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
