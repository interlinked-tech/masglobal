import { ResetPasswordForm } from '@/components/auth/reset-password-form'

export const metadata = { title: 'Nueva contraseña' }

export default function ResetPasswordPage() {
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
            Nueva contraseña
          </h1>
          <p style={{ fontSize: 14, color: '#6F7271', margin: 0 }}>
            Elige una contraseña segura de al menos 8 caracteres.
          </p>
        </div>
        <div style={{ background: '#fff', border: '1.5px solid #E0E0E0', borderRadius: 22, padding: 'clamp(24px,4vw,36px)' }}>
          <ResetPasswordForm />
        </div>
      </div>
    </div>
  )
}
