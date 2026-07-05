import { Suspense } from 'react'
import { LiveDashboardLoader } from '@/components/admin/live-dashboard-loader'
import { TopDestinations } from '@/components/admin/top-destinations'
import { TopPackages } from '@/components/admin/top-packages'
import { TopReferrers } from '@/components/admin/top-referrers'
import { LiveDashboardSkeleton, TableSkeleton } from '@/components/admin/skeletons'

export const metadata = { title: 'Admin — Panel' }

export default function AdminPage() {
  return (
    <div className="container mx-auto max-w-7xl px-4 py-8 space-y-8">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Panel</h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Resumen de ventas en tiempo real
        </p>
      </div>

      {/* Live KPIs + orders feed — streams in as one unit */}
      <Suspense fallback={<LiveDashboardSkeleton />}>
        <LiveDashboardLoader />
      </Suspense>

      {/* Rankings — two columns, load in parallel and independently */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Suspense fallback={<TableSkeleton rows={8} />}>
          <TopDestinations />
        </Suspense>
        <Suspense fallback={<TableSkeleton rows={8} />}>
          <TopPackages />
        </Suspense>
      </div>

      {/* Referrers — full width */}
      <Suspense fallback={<TableSkeleton rows={5} />}>
        <TopReferrers />
      </Suspense>

    </div>
  )
}
