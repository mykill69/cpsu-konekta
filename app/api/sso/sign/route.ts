// app/api/sso/sign/route.ts
// Signs a DocTrack SSO link on the server so KONEKTA_SSO_SECRET never reaches the browser.
// Must match doctrack/app/Http/Controllers/SSOController.php:
//   sso_token = hash_hmac('sha256', strtolower(email) . '|' . timestamp, KONEKTA_SSO_SECRET)
import { createHmac } from 'crypto'
import { NextRequest, NextResponse } from 'next/server'
import { getSessionEmail } from '@/lib/session'

export async function POST(req: NextRequest) {
  const secret = process.env.KONEKTA_SSO_SECRET
  if (!secret) {
    return NextResponse.json({ success: false, message: 'SSO is not configured.' }, { status: 500 })
  }

  // The email comes from the signed session cookie, never from the request body.
  const email = getSessionEmail(req)
  if (!email) {
    return NextResponse.json(
      { success: false, message: 'Your KonekTa session has expired. Please sign in again.' },
      { status: 401 }
    )
  }

  const timestamp = Math.floor(Date.now() / 1000).toString()
  const token = createHmac('sha256', secret).update(`${email}|${timestamp}`).digest('hex')

  return NextResponse.json({ success: true, email, timestamp, token })
}
