'use client'
import { useEffect } from 'react'
import { useSearchParams } from 'next/navigation'

export function ReferralTracker() {
  const searchParams = useSearchParams()

  useEffect(() => {
    const ref = searchParams.get('ref')
    if (!ref) return
    document.cookie = `ref_slug=${ref}; path=/; max-age=${90 * 24 * 60 * 60}; SameSite=Lax`
    fetch('/api/partner/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ slug: ref }),
    }).catch(() => {})
  }, [searchParams])

  return null
}
