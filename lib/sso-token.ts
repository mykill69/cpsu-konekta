// lib/sso-token.ts

export function generateSSOToken(email: string): { token: string; timestamp: number } {
  const timestamp = Math.floor(Date.now() / 1000)
  const payload = JSON.stringify({ email, timestamp, issuer: 'cpsu-konekta' })
  const token = btoa(payload)
  return { token, timestamp }
}

export function getSSORedirectUrl(systemUrl: string, email: string): string {
  const { token, timestamp } = generateSSOToken(email)
  const separator = systemUrl.includes('?') ? '&' : '?'
  return `${systemUrl}${separator}sso_token=${encodeURIComponent(token)}&email=${encodeURIComponent(email)}&timestamp=${timestamp}`
}