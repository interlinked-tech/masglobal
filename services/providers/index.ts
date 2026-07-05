import type { ProviderPackage, ProviderOrderResult } from '@/types'
import * as roamify from './roamify'
import * as airalo from './airalo'

export type ProviderName = 'roamify' | 'airalo'

const providers: Record<ProviderName, {
  listPackages(): Promise<ProviderPackage[]>
  placeOrder(packageId: string, quantity?: number, referenceId?: string): Promise<ProviderOrderResult[]>
  getOrder(providerOrderId: string): Promise<ProviderOrderResult>
}> = {
  roamify,
  airalo,
}

export function getProvider(name: ProviderName) {
  return providers[name]
}

export async function listAllPackages(): Promise<Array<ProviderPackage & { provider: ProviderName }>> {
  const results = await Promise.allSettled(
    (Object.entries(providers) as [ProviderName, typeof providers[ProviderName]][]).map(
      async ([name, p]) => {
        const pkgs = await p.listPackages()
        return pkgs.map(pkg => ({ ...pkg, provider: name }))
      }
    )
  )
  return results
    .filter((r): r is PromiseFulfilledResult<Array<ProviderPackage & { provider: ProviderName }>> =>
      r.status === 'fulfilled'
    )
    .flatMap(r => r.value)
}
