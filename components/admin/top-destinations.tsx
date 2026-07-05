import { createServiceClient } from '@/lib/supabase'

function flag(code: string) {
  return code.toUpperCase().replace(/./g, c =>
    String.fromCodePoint(c.charCodeAt(0) + 127397)
  )
}

export async function TopDestinations() {
  const service = createServiceClient()
  const { data: rows } = await service.rpc('get_top_destinations', { p_limit: 10 })
  const destinations = (rows ?? []) as { country: string; units_sold: number }[]
  const max = destinations[0]?.units_sold ?? 1

  return (
    <div className="rounded-xl border overflow-hidden">
      <div className="px-4 py-3 border-b bg-muted/30">
        <h2 className="font-semibold text-sm">Destinos más vendidos</h2>
        <p className="text-xs text-muted-foreground mt-0.5">por unidades vendidas</p>
      </div>
      {destinations.length === 0 ? (
        <p className="px-4 py-8 text-sm text-muted-foreground text-center">
          Aún no hay datos de ventas
        </p>
      ) : (
        <ul className="divide-y">
          {destinations.map((d, i) => (
            <li key={d.country} className="px-4 py-2.5 flex items-center gap-3">
              <span className="text-xs text-muted-foreground w-4 text-right shrink-0">
                {i + 1}
              </span>
              <span className="text-lg leading-none">{flag(d.country)}</span>
              <span className="text-xs font-medium w-8 shrink-0">{d.country}</span>
              <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all"
                  style={{ width: `${(Number(d.units_sold) / Number(max)) * 100}%` }}
                />
              </div>
              <span className="text-xs font-semibold tabular-nums shrink-0 w-6 text-right">
                {d.units_sold}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
