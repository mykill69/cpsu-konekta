// lib/sso-token.ts

export function generateSSOToken(email: string): { token: string; timestamp: number } {
  const timestamp = Math.floor(Date.now() / 1000)
  const payload = JSON.stringify({ email, timestamp, issuer: 'cpsu-konekta' })
  const token = btoa(payload)
  return { token, timestamp }
}

// Signed link for apps that verify an HMAC (DocTrack). Signing happens in /api/sso/sign.
export async function getSignedSSORedirectUrl(systemUrl: string, email: string): Promise<string> {
  const res = await fetch('/api/sso/sign', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email }),
  })
  const data = await res.json()
  if (!res.ok || !data.success) throw new Error(data.message || 'Could not sign SSO link.')

  const separator = systemUrl.includes('?') ? '&' : '?'
  return `${systemUrl}${separator}sso_token=${data.token}&email=${encodeURIComponent(data.email)}&timestamp=${data.timestamp}`
}

export function getSSORedirectUrl(systemUrl: string, email: string): string {
  const { token, timestamp } = generateSSOToken(email)
  const separator = systemUrl.includes('?') ? '&' : '?'
  return `${systemUrl}${separator}sso_token=${encodeURIComponent(token)}&email=${encodeURIComponent(email)}&timestamp=${timestamp}`
}