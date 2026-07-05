import { createServiceClient } from '@/lib/supabase'
import { Badge } from '@/components/ui/badge'

type Row = {
  email: string
  full_name: string | null
  slug: string
  conversions: number
  total_commission: number
}

export async function TopReferrers() {
  const service = createServiceClient()
  const { data: rows } = await service.rpc('get_top_referrers', { p_limit: 10 })
  const referrers = (rows ?? []) as Row[]
  const max = Number(referrers[0]?.total_commission ?? 1) || 1

  return (
    <div className="rounded-xl border overflow-hidden">
      <div className="px-4 py-3 border-b bg-muted/30">
        <h2 className="font-semibold text-sm">Referidores más productivos</h2>
        <p className="text-xs text-muted-foreground mt-0.5">por comisión generada</p>
      </div>
      {referrers.length === 0 ? (
        <p className="px-4 py-8 text-sm text-muted-foreground text-center">
          Aún no hay conversiones por referido
        </p>
      ) : (
        <table className="w-full text-sm">
          <thead className="bg-muted/50 border-b">
            <tr>
              <th className="text-left px-4 py-2.5 text-xs font-medium text-muted-foreground">#</th>
              <th className="text-left px-4 py-2.5 text-xs font-medium text-muted-foreground">Afiliado</th>
              <th className="text-left px-4 py-2.5 text-xs font-medium text-muted-foreground">Slug</th>
              <th className="text-right px-4 py-2.5 text-xs font-medium text-muted-foreground">Conv.</th>
              <th className="text-right px-4 py-2.5 text-xs font-medium text-muted-foreground">Comisión</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {referrers.map((r, i) => (
              <tr key={r.slug} className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-2.5 text-xs text-muted-foreground">{i + 1}</td>
                <td className="px-4 py-2.5">
                  <p className="text-xs font-medium truncate max-w-[160px]">{r.email}</p>
                  {r.full_name && (
                    <p className="text-xs text-muted-foreground">{r.full_name}</p>
                  )}
                </td>
                <td className="px-4 py-2.5">
                  <Badge variant="secondary" className="text-xs font-mono">
                    {r.slug}
                  </Badge>
                </td>
                <td className="px-4 py-2.5 text-right text-xs tabular-nums font-medium">
                  {r.conversions}
                </td>
                <td className="px-4 py-2.5 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full"
                        style={{ width: `${(Number(r.total_commission) / max) * 100}%` }}
                      />
                    </div>
                    <span className="text-xs font-semibold tabular-nums w-12 text-right">
                      ${Number(r.total_commission).toFixed(2)}
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
