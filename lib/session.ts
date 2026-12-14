// lib/session.ts
// Server-only signed session cookie, set after OTP verification.
// Proves to /api/sso/sign which email actually logged in to KonekTa.
import { createHmac, timingSafeEqual } from 'crypto'
import { NextRequest, NextResponse } from 'next/server'

export const SESSION_COOKIE = 'konekta_session'
const MAX_AGE = 60 * 60 * 12 // 12 hours

function sign(data: string): string {
  const secret = process.env.JWT_SECRET
  if (!secret) throw new Error('JWT_SECRET is not set')
  return createHmac('sha256', secret).update('konekta-session|' + data).digest('hex')
}

export function setSession(res: NextResponse, email: string): void {
  const expires = Math.floor(Date.now() / 1000) + MAX_AGE
  const data = `${email.trim().toLowerCase()}|${expires}`
  res.cookies.set(SESSION_COOKIE, `${data}|${sign(data)}`, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: MAX_AGE,
  })
}

export function getSessionEmail(req: NextRequest): string | null {
  const raw = req.cookies.get(SESSION_COOKIE)?.value
  if (!raw) return null
  const parts = raw.split('|')
  if (parts.length !== 3) return null
  const [email, expires, mac] = parts
  const expected = sign(`${email}|${expires}`)
  if (mac.length !== expected.length || !timingSafeEqual(Buffer.from(mac), Buffer.from(expected))) return null
  if (Number(expires) < Math.floor(Date.now() / 1000)) return null
  return email
}
