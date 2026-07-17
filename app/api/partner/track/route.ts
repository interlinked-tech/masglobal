import { createHash } from 'node:crypto'
import { NextRequest, NextResponse } from 'next/server'
import { getReferralLinkBySlug, recordClick } from '@/services/referral'

// In-memory rate limit: max 5 clicks per IP+slug per 10 minutes
// Resets on cold start — sufficient to block automated abuse
const _rl = new Map<string, { n: number; reset: number }>()
const RL_WINDOW = 10 * 60 * 1000
const RL_MAX    = 5

function allowed(ip: string, slug: string): boolean {
  const key = createHash('sha256').update(ip + ':' + slug).digest('hex').slice(0, 16)
  const now = Date.now()
  const e   = _rl.get(key)
  if (!e || now > e.reset) { _rl.set(key, { n: 1, reset: now + RL_WINDOW }); return true }
  if (e.n >= RL_MAX) return false
  e.n++
  return true
}

export async function POST(req: NextRequest) {
  try {
    const { slug } = await req.json()
    if (!slug || typeof slug !== 'string') {
      return NextResponse.json({ ok: false }, { status: 400 })
    }
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
    if (!allowed(ip, slug)) {
      return NextResponse.json({ ok: true }) // silencioso: no revelar el límite al cliente
    }
    const link = await getReferralLinkBySlug(slug)
    if (link) await recordClick(link.id)
    return NextResponse.json({ ok: true })
  } catch {
    // Best-effort — never block the caller
    return NextResponse.json({ ok: false })
  }
}
