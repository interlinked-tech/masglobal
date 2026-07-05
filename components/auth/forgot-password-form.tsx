'use client'
import { useState } from 'react'
import Link from 'next/link'
import { toast } from 'sonner'
import { createClient } from '@/lib/supabase/client'

export function ForgotPasswordForm() {
  const [email,   setEmail  ] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent,    setSent   ] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    const supabase = createClient()
    const redirectTo = `${window.location.origin}/auth/callback?next=/reset-password`
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo })
    setLoading(false)
    if (error) {
      toast.error(error.message)
    } else {
      setSent(true)
    }
  }

  if (sent) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, textAlign: 'center' }}>
        <p style={{ fontSize: 14, color: '#6a7a82', margin: 0, lineHeight: 1.55 }}>
          Si existe una cuenta con ese email, recibirás un enlace para restablecer tu contraseña.
        </p>
        <p style={{ fontSize: 14, color: '#6a7a82', margin: 0 }}>
          Revisa también tu carpeta de spam.
        </p>
        <Link
          href="/login"
          style={{ fontSize: 13.5, color: '#0d3b54', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: 3 }}
        >
          Volver al inicio de sesión
        </Link>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <style>{`.auth-input:focus { outline: none; border-color: #0d3b54; }`}</style>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
        <label htmlFor="email" style={{ fontSize: 13, fontWeight: 600, color: '#3f5560' }}>Email</label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          className="auth-input"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
          style={{
            width: '100%',
            boxSizing: 'border-box',
            border: '1.5px solid #ecdcc2',
            borderRadius: 10,
            padding: '10px 12px',
            fontSize: 14,
            color: '#0d3b54',
            fontFamily: 'var(--font-sans)',
            background: '#fff',
          }}
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        style={{
          width: '100%',
          background: '#f9100c',
          color: '#fff',
          fontFamily: 'var(--font-sans)',
          fontWeight: 700,
          fontSize: 15,
          padding: '13px',
          borderRadius: 100,
          border: 'none',
          cursor: loading ? 'not-allowed' : 'pointer',
          boxShadow: '0 6px 14px -4px rgba(249,16,12,.45)',
          opacity: loading ? 0.75 : 1,
          transition: 'opacity 0.15s',
        }}
      >
        {loading ? 'Enviando…' : 'Enviar enlace'}
      </button>

      <p style={{ textAlign: 'center', fontSize: 13.5, color: '#6a7a82', margin: 0 }}>
        <Link href="/login" style={{ color: '#0d3b54', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: 3 }}>
          Volver al inicio de sesión
        </Link>
      </p>
    </form>
  )
}
