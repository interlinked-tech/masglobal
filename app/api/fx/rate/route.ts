import { NextResponse } from 'next/server'
import { getMxnRate } from '@/lib/fx'

// Display-only rate for the cart UI. The authoritative rate for charging
// is always resolved server-side inside /api/checkout.
export async function GET() {
  const rate = await getMxnRate()
  return NextResponse.json({ rate })
}
