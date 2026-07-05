'use client'
import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { TrendingUp, ShoppingCart, Users, DollarSign } from 'lucide-react'

type AdminOrder = {
  id: string
  status: string
  total_usd: number | string
  created_at: string
  users: { email: string; full_name: string | null } | null
}

type Stats = {
  totalRevenue: number
  todayRevenue: number
  totalOrders: number
  totalCustomers: number
}

const STATUS_COLOR: Record<string, string> = {
  pending:   'bg-yellow-100 text-yellow-800',
  paid:      'bg-blue-100   text-blue-800',
  fulfilled: 'bg-green-100  text-green-800',
  failed:    'bg-red-100    text-red-800',
}

const STATUS_LABEL: Record<string, string> = {
  pending:   'Pendiente',
  paid:      'Pagado',
  fulfilled: 'Entregado',
  failed:    'Fallido',
}

function ago(iso: string) {
  const s = Math.floor((Date.now() - new Date(iso).getTime()) / 1000)
  if (s < 60)  return `hace ${s}s`
  if (s < 3600) return `hace ${Math.floor(s / 60)}m`
  if (s < 86400) return `hace ${Math.floor(s / 3600)}h`
  return new Date(iso).toLocaleDateString('es-MX', { month: 'short', day: 'numeric' })
}

export function LiveDashboard({
  initialStats,
  initialOrders,
}: {
  initialStats: Stats
  initialOrders: AdminOrder[]
}) {
  const [stats, setStats]   = useState(initialStats)
  const [orders, setOrders] = useState(initialOrders)
  const [flashId, setFlashId] = useState<string | null>(null)

  useEffect(() => {
    const supabase = createClient()
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let channel: any = null

    // setTimeout(0) prevents React Strict Mode's mount→unmount→mount cycle from
    // aborting the Phoenix socket upgrade mid-flight (which surfaces as Failed-to-fetch).
    const timer = setTimeout(() => {
      channel = supabase
        .channel('admin-live')
        .on(
          'postgres_changes',
          { event: '*', schema: 'public', table: 'orders' },
          async (payload) => {
            if (payload.eventType === 'INSERT') {
              const res = await fetch(`/api/admin/orders?id=${payload.new.id}`)
              if (!res.ok) return
              const { order } = await res.json()
              if (!order) return
              setOrders(prev => [order, ...prev.slice(0, 49)])
              setFlashId(order.id)
              setTimeout(() => setFlashId(null), 2500)
            } else if (payload.eventType === 'UPDATE') {
              const { old: prev_row, new: new_row } = payload
              setOrders(prev =>
                prev.map(o => o.id === new_row.id ? { ...o, status: new_row.status } : o)
              )
              if (prev_row.status === 'pending' && new_row.status === 'paid') {
                setStats(s => ({
                  ...s,
                  totalOrders: s.totalOrders + 1,
                  totalRevenue: s.totalRevenue + Number(new_row.total_usd),
                }))
              }
            }
          }
        )
        .subscribe((status, err) => {
          if (err) console.warn('[Admin Realtime]', status, err)
        })
    }, 0)

    return () => {
      clearTimeout(timer)
      if (channel) supabase.removeChannel(channel).catch(() => {})
    }
  }, [])

  const kpis = [
    {
      label: 'Ingresos totales',
      value: `$${stats.totalRevenue.toFixed(2)}`,
      sub: `$${stats.todayRevenue.toFixed(2)} hoy`,
      icon: TrendingUp,
    },
    {
      label: 'Pedidos pagados',
      value: stats.totalOrders.toLocaleString(),
      sub: 'histórico',
      icon: ShoppingCart,
    },
    {
      label: 'Ticket promedio',
      value: stats.totalOrders > 0
        ? `$${(stats.totalRevenue / stats.totalOrders).toFixed(2)}`
        : '—',
      sub: 'por pedido',
      icon: DollarSign,
    },
    {
      label: 'Clientes',
      value: stats.totalCustomers.toLocaleString(),
      sub: 'registrados',
      icon: Users,
    },
  ]

  return (
    <div className="space-y-6">
      {/* KPI cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map(({ label, value, sub, icon: Icon }) => (
          <Card key={label}>
            <CardHeader className="flex flex-row items-center justify-between pb-2 pt-4 px-4">
              <CardTitle className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                {label}
              </CardTitle>
              <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent className="px-4 pb-4">
              <p className="text-2xl font-bold tabular-nums">{value}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{sub}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Live orders table */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <h2 className="font-semibold">Pedidos recientes</h2>
          <span className="relative flex h-2 w-2 ml-1">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
          </span>
          <span className="text-xs text-muted-foreground">En vivo</span>
        </div>
        <div className="rounded-xl border overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 border-b">
              <tr>
                <th className="text-left px-4 py-2.5 font-medium text-muted-foreground text-xs">Pedido</th>
                <th className="text-left px-4 py-2.5 font-medium text-muted-foreground text-xs">Cliente</th>
                <th className="text-left px-4 py-2.5 font-medium text-muted-foreground text-xs">Estado</th>
                <th className="text-right px-4 py-2.5 font-medium text-muted-foreground text-xs">Monto</th>
                <th className="text-right px-4 py-2.5 font-medium text-muted-foreground text-xs">Hora</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {orders.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-10 text-center text-muted-foreground text-sm">
                    Aún no hay pedidos
                  </td>
                </tr>
              ) : (
                orders.map(order => (
                  <tr
                    key={order.id}
                    className={cn(
                      'transition-colors duration-700',
                      flashId === order.id
                        ? 'bg-green-50'
                        : 'hover:bg-muted/30'
                    )}
                  >
                    <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                      {order.id.slice(0, 8).toUpperCase()}
                    </td>
                    <td className="px-4 py-3 max-w-[180px]">
                      <p className="truncate font-medium text-xs">
                        {order.users?.email ?? '—'}
                      </p>
                      {order.users?.full_name && (
                        <p className="truncate text-xs text-muted-foreground">
                          {order.users.full_name}
                        </p>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <span className={cn(
                        'inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium',
                        STATUS_COLOR[order.status] ?? 'bg-gray-100 text-gray-700'
                      )}>
                        {STATUS_LABEL[order.status] ?? order.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right font-semibold text-xs tabular-nums">
                      ${Number(order.total_usd).toFixed(2)}
                    </td>
                    <td className="px-4 py-3 text-right text-xs text-muted-foreground tabular-nums" suppressHydrationWarning>
                      {ago(order.created_at)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
