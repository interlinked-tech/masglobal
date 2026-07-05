import { redirect } from 'next/navigation'
import { Shield } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import { createServiceClient } from '@/lib/supabase'
import Link from 'next/link'

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login?next=/admin')

  const service = createServiceClient()
  const { data: profile } = await service
    .from('users').select('is_admin, email').eq('id', user.id).single()

  if (!profile?.is_admin) redirect('/')

  return (
    <div className="min-h-screen bg-muted/20">
      <header className="border-b bg-background sticky top-0 z-10">
        <div className="container mx-auto max-w-7xl px-4 h-14 flex items-center gap-4">
          <div className="flex items-center gap-1.5 font-semibold text-sm">
            <Shield className="h-4 w-4 text-primary" />
            Admin
          </div>
          <div className="w-px h-4 bg-border" />
          <Link
            href="/"
            className="text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            ← Volver a la tienda
          </Link>
          <div className="ml-auto text-xs text-muted-foreground">{profile.email}</div>
        </div>
      </header>
      <main>{children}</main>
    </div>
  )
}
