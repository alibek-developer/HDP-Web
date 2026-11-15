import { NextResponse } from 'next/server'
import { sessionCookieFor } from '@/lib/auth'

export async function POST(request: Request) {
  const response = NextResponse.json({ ok: true })
  const cookie = sessionCookieFor(request, 0)
  response.cookies.set(cookie.name, '', cookie.options)
  return response
}
