import { NextRequest, NextResponse } from 'next/server'

export function GET(req: NextRequest) {
  const country = req.headers.get('x-vercel-ip-country') ?? null
  return NextResponse.json({ country })
}
