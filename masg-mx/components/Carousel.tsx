'use client'

import { useState } from 'react'
import type { Slide } from '@/lib/mock-data'

const H = "var(--font-heading, 'Plus Jakarta Sans', sans-serif)"

export default function Carousel({ slides }: { slides: Slide[] }) {
  const [current, setCurrent] = useState(0)
  const total = slides.length

  const prev = () => setCurrent(i => (i - 1 + total) % total)
  const next = () => setCurrent(i => (i + 1) % total)

  return (
    <section style={{ padding: '32px 24px 0', maxWidth: '1320px', margin: '0 auto' }}>
      <div style={{
        position: 'relative',
        borderRadius: '24px',
        overflow: 'hidden',
        background: '#141310',
        height: '340px',
      }}>

        {/* Slides */}
        {slides.map((slide, i) => (
          <div
            key={i}
            aria-hidden={i !== current}
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-start',
              paddingLeft: 'clamp(24px, 5vw, 56px)',
              opacity: i === current ? 1 : 0,
              transition: 'opacity 0.4s ease',
              pointerEvents: i === current ? 'auto' : 'none',
            }}
          >
            <div style={{ maxWidth: '520px', paddingRight: '80px' }}>
              <div style={{
                fontFamily: H,
                fontWeight: 700,
                fontSize: '12px',
                color: '#FF6B1A',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                marginBottom: '12px',
              }}>
                {slide.tag}
              </div>
              <h2 style={{
                fontFamily: H,
                fontWeight: 800,
                fontSize: 'clamp(22px, 3vw, 30px)',
                color: '#FFFFFF',
                margin: '0 0 12px',
                letterSpacing: '-0.5px',
                lineHeight: 1.1,
              }}>
                {slide.title}
              </h2>
              <p style={{ fontSize: '15px', color: '#B7B5AE', lineHeight: 1.6, margin: 0 }}>
                {slide.desc}
              </p>
            </div>
          </div>
        ))}

        {/* Prev arrow */}
        <button
          onClick={prev}
          aria-label="Slide anterior"
          style={{
            position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)',
            width: '44px', height: '44px', borderRadius: '50%', border: 'none',
            background: 'rgba(255,255,255,0.12)', color: '#FFFFFF', fontSize: '18px',
            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          ←
        </button>

        {/* Next arrow */}
        <button
          onClick={next}
          aria-label="Siguiente slide"
          style={{
            position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)',
            width: '44px', height: '44px', borderRadius: '50%', border: 'none',
            background: 'rgba(255,255,255,0.12)', color: '#FFFFFF', fontSize: '18px',
            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          →
        </button>

        {/* Dot indicators */}
        <div style={{
          position: 'absolute', bottom: '20px', left: 0, right: 0,
          display: 'flex', justifyContent: 'center', gap: '8px',
        }}>
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              aria-label={`Ir al slide ${i + 1}`}
              style={{
                width: i === current ? '22px' : '8px',
                height: '8px',
                borderRadius: '999px',
                border: 'none',
                background: i === current ? '#FF6B1A' : 'rgba(255,255,255,0.35)',
                cursor: 'pointer',
                transition: 'width 0.3s ease',
                padding: 0,
              }}
            />
          ))}
        </div>

      </div>
    </section>
  )
}
