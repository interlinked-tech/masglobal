import { createServiceClient } from '@/lib/supabase'
import { LiveDashboard } from './live-dashboard'

export async function LiveDashboardLoader() {
  const service = createServiceClient()
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const [
    { data: paidOrders },
    { data: recentOrders },
    { count: customerCount },
  ] = await Promise.all([
    service
      .from('orders')
      .select('total_usd, created_at')
      .in('status', ['paid', 'fulfilled']),
    service
      .from('orders')
      .select('id, status, total_usd, created_at, users(email, full_name)')
      .order('created_at', { ascending: false })
      .limit(50),
    service
      .from('users')
      .select('*', { count: 'exact', head: true }),
  ])

  const paid = paidOrders ?? []
  const totalRevenue = paid.reduce((s, o) => s + Number(o.total_usd), 0)
  const todayRevenue = paid
    .filter(o => new Date(o.created_at) >= today)
    .reduce((s, o) => s + Number(o.total_usd), 0)

  return (
    <LiveDashboard
      initialStats={{
        totalRevenue,
        todayRevenue,
        totalOrders: paid.length,
        totalCustomers: customerCount ?? 0,
      }}
      initialOrders={(recentOrders ?? []) as unknown as Parameters<typeof LiveDashboard>[0]['initialOrders']}
    />
  )
}
