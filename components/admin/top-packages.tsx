import { createServiceClient } from '@/lib/supabase'

type Row = {
  package_name: string
  data_gb: number
  validity_days: number
  units_sold: number
  revenue: number
}

export async function TopPackages() {
  const service = createServiceClient()
  const { data: rows } = await service.rpc('get_top_packages', { p_limit: 10 })
  const packages = (rows ?? []) as Row[]
  const max = packages[0]?.units_sold ?? 1

  return (
    <div className="rounded-xl border overflow-hidden">
      <div className="px-4 py-3 border-b bg-muted/30">
        <h2 className="font-semibold text-sm">Planes más vendidos</h2>
        <p className="text-xs text-muted-foreground mt-0.5">por unidades vendidas</p>
      </div>
      {packages.length === 0 ? (
        <p className="px-4 py-8 text-sm text-muted-foreground text-center">
          Aún no hay datos de ventas
        </p>
      ) : (
        <ul className="divide-y">
          {packages.map((p, i) => (
            <li key={p.package_name} className="px-4 py-2.5 flex items-center gap-3">
              <span className="text-xs text-muted-foreground w-4 text-right shrink-0">
                {i + 1}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium truncate">{p.package_name}</p>
                <p className="text-xs text-muted-foreground">
                  {p.data_gb}GB · {p.validity_days}d
                </p>
              </div>
              <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden shrink-0">
                <div
                  className="h-full bg-primary rounded-full"
                  style={{ width: `${(Number(p.units_sold) / Number(max)) * 100}%` }}
                />
              </div>
              <div className="text-right shrink-0">
                <p className="text-xs font-semibold tabular-nums">{p.units_sold} vendidos</p>
                <p className="text-xs text-muted-foreground tabular-nums">
                  ${Number(p.revenue).toFixed(2)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
