'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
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

export function ResetPasswordForm() {
  const [password, setPassword] = useState('')
  const [confirm,  setConfirm ] = useState('')
  const [loading,  setLoading ] = useState(false)
  const router = useRouter()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (password !== confirm) {
      toast.error('Las contraseñas no coinciden')
      return
    }
    setLoading(true)
    const supabase = createClient()
    const { error } = await supabase.auth.updateUser({ password })
    setLoading(false)
    if (error) {
      toast.error(error.message)
    } else {
      toast.success('Contraseña actualizada')
      router.push('/cuenta')
      router.refresh()
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <style>{`.auth-input:focus { outline: none; border-color: #0d3b54; }`}</style>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
        <label htmlFor="password" style={{ fontSize: 13, fontWeight: 600, color: '#3f5560' }}>Nueva contraseña</label>
        <input
          id="password"
          type="password"
          autoComplete="new-password"
          className="auth-input"
          value={password}
          onChange={e => setPassword(e.target.value)}
          minLength={8}
          required
          style={inputStyle}
        />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
        <label htmlFor="confirm" style={{ fontSize: 13, fontWeight: 600, color: '#3f5560' }}>Confirmar contraseña</label>
        <input
          id="confirm"
          type="password"
          autoComplete="new-password"
          className="auth-input"
          value={confirm}
          onChange={e => setConfirm(e.target.value)}
          minLength={8}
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
        {loading ? 'Guardando…' : 'Guardar contraseña'}
      </button>
    </form>
  )
}
