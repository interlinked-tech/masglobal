import { Suspense } from 'react'
import { SignupForm } from '@/components/auth/signup-form'

export const metadata = { title: 'Crear cuenta' }

export default function SignupPage() {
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
            color: '#141310',
            margin: '0 0 6px',
          }}>
            Crea tu cuenta
          </h1>
          <p style={{ fontSize: 14, color: '#6F7271', margin: 0 }}>
            Recibe tu eSIM al instante
          </p>
        </div>
        <div style={{ background: '#fff', border: '1.5px solid #E0E0E0', borderRadius: 22, padding: 'clamp(24px,4vw,36px)' }}>
          <Suspense>
            <SignupForm />
          </Suspense>
        </div>
      </div>
    </div>
  )
}
