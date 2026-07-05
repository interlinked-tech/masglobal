'use client'
import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { toast } from 'sonner'
import { createClient } from '@/lib/supabase/client'

const inputStyle: React.CSSProperties = {
  width: '100%',
  boxSizing: 'border-box',
  border: '1.5px solid #ecdcc2',
  borderRadius: 10,
  padding: '10px 12px',
  fontSize: 14,
  color: '#0d3b54',
  fontFamily: 'var(--font-sans)',
  background: '#fff',
}

export function SignupForm() {
  const [fullName, setFullName] = useState('')
  const [email,    setEmail   ] = useState('')
  const [password, setPassword] = useState('')
  const [loading,  setLoading ] = useState(false)
  const router       = useRouter()
  const searchParams = useSearchParams()
  const next         = searchParams.get('next') ?? '/'

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (password.length < 6) {
      toast.error('La contraseña debe tener al menos 6 caracteres')
      return
    }
    setLoading(true)
    const supabase = createClient()
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName } },
    })
    if (error) {
      toast.error(error.message)
      setLoading(false)
    } else {
      toast.success('¡Cuenta creada! Revisa tu correo para confirmar.')
      router.push(next)
      router.refresh()
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <style>{`.auth-input:focus { outline: none; border-color: #0d3b54; }`}</style>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
        <label htmlFor="name" style={{ fontSize: 13, fontWeight: 600, color: '#3f5560' }}>Nombre completo</label>
        <input
          id="name"
          type="text"
          autoComplete="name"
          className="auth-input"
          value={fullName}
          onChange={e => setFullName(e.target.value)}
          required
          style={inputStyle}
        />
      </div>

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
          style={inputStyle}
        />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
        <label htmlFor="password" style={{ fontSize: 13, fontWeight: 600, color: '#3f5560' }}>Contraseña</label>
        <input
          id="password"
          type="password"
          autoComplete="new-password"
          className="auth-input"
          value={password}
          onChange={e => setPassword(e.target.value)}
          minLength={6}
          required
          style={inputStyle}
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
        {loading ? 'Creando cuenta…' : 'Crear cuenta'}
      </button>

      <p style={{ textAlign: 'center', fontSize: 13.5, color: '#6a7a82', margin: 0 }}>
        ¿Ya tienes cuenta?{' '}
        <Link
          href={`/login${next !== '/' ? `?next=${encodeURIComponent(next)}` : ''}`}
          style={{ color: '#0d3b54', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: 3 }}
        >
          Inicia sesión
        </Link>
      </p>
    </form>
  )
}
