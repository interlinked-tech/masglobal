import { NextRequest, NextResponse } from 'next/server'
import { getReferralLinkBySlug, recordClick } from '@/services/referral'

export async function POST(req: NextRequest) {
  try {
    const { slug } = await req.json()
    if (!slug || typeof slug !== 'string') {
      return NextResponse.json({ ok: false }, { status: 400 })
    }
    const link = await getReferralLinkBySlug(slug)
    if (link) await recordClick(link.id)
    return NextResponse.json({ ok: true })
  } catch {
    // Best-effort — never block the caller
    return NextResponse.json({ ok: false })
  }
}
