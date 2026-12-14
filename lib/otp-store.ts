// lib/otp-store.ts

interface OTPRecord {
  email: string
  code: string
  expiresAt: number
  attempts: number
}

// Keep one Map for the whole server process. Without globalThis, each route
// (send-otp, verify-otp) can get its own module copy in dev and its own empty Map.
const globalForOtp = globalThis as unknown as { otpStore?: Map<string, OTPRecord> }
const otpStore = globalForOtp.otpStore ?? (globalForOtp.otpStore = new Map<string, OTPRecord>())

export function generateOTP(): string {
  return Math.floor(100000 + Math.random() * 900000).toString()
}

export function storeOTP(email: string, code: string): void {
  console.log('💾 Storing OTP:', code, 'for', email)
  otpStore.set(email.toLowerCase(), {
    email: email.toLowerCase(),
    code,
    expiresAt: Date.now() + 5 * 60 * 1000, // 5 minutes
    attempts: 0,
  })
}

export function verifyOTP(email: string, code: string): { valid: boolean; message: string } {
  const key = email.toLowerCase()
  const record = otpStore.get(key)

  console.log('🔍 Looking for OTP:', key)
  console.log('   Found:', record ? 'YES' : 'NO')
  
  if (record) {
    console.log('   Stored code:', record.code)
    console.log('   Provided code:', code)
    console.log('   Expired:', Date.now() > record.expiresAt)
  }

  if (!record) {
    return { valid: false, message: 'No OTP found. Please request a new code.' }
  }

  if (Date.now() > record.expiresAt) {
    otpStore.delete(key)
    return { valid: false, message: 'OTP has expired. Please request a new code.' }
  }

  if (record.attempts >= 3) {
    otpStore.delete(key)
    return { valid: false, message: 'Too many attempts. Please request a new code.' }
  }

  record.attempts++

  if (record.code !== code) {
    return { valid: false, message: 'Invalid OTP code. Please try again.' }
  }

  // Valid - remove after successful use
  otpStore.delete(key)
  console.log('✅ OTP verified and removed')
  
  return { valid: true, message: 'OTP verified successfully.' }
}

export function canRequestOTP(email: string): boolean {
  const record = otpStore.get(email.toLowerCase())
  if (!record) return true
  return record.attempts < 3
}