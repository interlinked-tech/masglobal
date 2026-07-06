import { Suspense } from 'react'
import { ForgotPasswordForm } from '@/components/auth/forgot-password-form'

export const metadata = { title: 'Recuperar contraseña' }

export default function ForgotPasswordPage() {
  return (
    <div style={{
      background: '#F4F4F4',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
    }}>
      <div style={{ width: '100%', maxWidth: 400 }}>
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <h1 style={{
            fontFamily: 'var(--font-bricolage)',
            fontWeight: 800,
            fontSize: 'clamp(24px,3vw,32px)',
            letterSpacing: '-.03em',
            color: '#1B1F3B',
            margin: '0 0 6px',
          }}>
            ¿Olvidaste tu contraseña?
          </h1>
          <p style={{ fontSize: 14, color: '#6F7271', margin: 0 }}>
            Te enviaremos un enlace para restablecerla.
          </p>
        </div>
        <div style={{ background: '#fff', border: '1.5px solid #E0E0E0', borderRadius: 22, padding: 'clamp(24px,4vw,36px)' }}>
          <Suspense>
            <ForgotPasswordForm />
          </Suspense>
        </div>
      </div>
    </div>
  )
}
