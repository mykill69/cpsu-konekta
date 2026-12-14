'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [step, setStep] = useState<'request' | 'otp'>('request')
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [successMsg, setSuccessMsg] = useState('')
  const [resendTimer, setResendTimer] = useState(0)

  const startTimer = () => {
    setResendTimer(60)
    const interval = setInterval(() => {
      setResendTimer(prev => {
        if (prev <= 1) {
          clearInterval(interval)
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return
    const newOtp = [...otp]
    newOtp[index] = value.slice(-1)
    setOtp(newOtp)
    setError('')
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`)
      nextInput?.focus()
    }
  }

  const handleOtpPaste = (e: React.ClipboardEvent) => {
    e.preventDefault()
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    if (pasted.length > 0) {
      const newOtp = [...otp]
      pasted.split('').forEach((char, i) => {
        if (i < 6) newOtp[i] = char
      })
      setOtp(newOtp)
    }
  }

  const handleRequestOTP = async () => {
    setError('')
    setSuccessMsg('')

    if (!email.endsWith('@cpsu.edu.ph')) {
      setError('Please use a valid CPSU institutional email (@cpsu.edu.ph)')
      return
    }

    setLoading(true)

    try {
      const res = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })

      const data = await res.json()

      if (data.success) {
        if (data.devOtp) {
          setSuccessMsg(`📧 Your OTP code: ${data.devOtp}`)
        } else {
          setSuccessMsg(data.message)
        }
        setStep('otp')
        startTimer()
      } else {
        setError(data.message)
      }
    } catch {
      setError('Failed to send OTP. Check your connection.')
    } finally {
      setLoading(false)
    }
  }

  // ✅ FIXED: This is now inside the component
  const handleVerify = async () => {
    const otpCode = otp.join('')
    
    if (otpCode.length !== 6) {
      setError('Please enter the complete 6-digit code')
      return
    }

    setLoading(true)
    setError('')

    try {
      const res = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp: otpCode }),
      })

      const data = await res.json()
      console.log('✅ Verify response:', data)

      if (data.success) {
      // Store auth data
      localStorage.setItem('cpsu-konekta-auth', JSON.stringify({
        state: {
          user: {
          id: '1',
          email: email,
          name: email.split('@')[0].split('.').map((w: string) => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
          department: 'CPSU',
          role: 'Staff',
          avatar: email.split('@')[0].split('.').map((w: string) => w.charAt(0).toUpperCase()).join('').substring(0, 2),
        },
        isAuthenticated: true,
        ssoToken: data.token || 'mock-token',
        systems: [
        { id: 'hris', name: 'HRIS', description: 'Human Resource Info', icon: '👥', color: '#BBC433', url: '#', hasAccess: true, status: 'connected' },
        { id: 'lms', name: 'LMS', description: 'Learning Management', icon: '📚', color: '#245226', url: '#', hasAccess: true, status: 'connected' },
        { id: 'snow', name: 'SNow', description: 'MIS Helpdesk', icon: '🎫', color: '#8a9020', url: '#', hasAccess: true, status: 'connected' },
        { id: 'ppei', name: 'PPEI', description: 'Property & Equipment', icon: '🏗️', color: '#3a8040', url: '#', hasAccess: true, status: 'connected' },
        { id: 'doctrack', name: 'DocTrack', description: 'Document Tracking', icon: '📄', color: '#1e4220', url: '#', hasAccess: true, status: 'connected' },
      ],
    },
    version: 0,
  }))

  // ✅ CHECK USER STATUS
  try {
    const checkRes = await fetch('/api/user/check', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    })
    const checkData = await checkRes.json()
    console.log('🔍 User check result:', checkData)

    if (checkData.needsPrivacy) {
      console.log('➡️ Going to Data Privacy')
      window.location.href = '/data-privacy'
    } else if (checkData.needsProfile) {
      console.log('➡️ Going to Profile Setup')
      window.location.href = '/profile-setup'
    } else {
      console.log('➡️ Going to Dashboard')
      window.location.href = '/dashboard'
    }
  } catch (err) {
    console.log('⚠️ Check failed, going to dashboard:', err)
    window.location.href = '/dashboard'
  }
} else {
        setError(data.message || 'Invalid code')
      }
    } catch (err) {
      console.error('❌ Verify error:', err)
      setError('Verification failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(160deg, #166534 0%, #15803D 40%, #1a3a1a 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute',
        top: -100,
        right: -80,
        width: 300,
        height: 300,
        background: 'radial-gradient(circle, rgba(187,196,51,0.08) 0%, transparent 70%)',
        borderRadius: '50%',
      }} />

      <div style={{
        background: 'rgba(255,255,255,0.97)',
        borderRadius: 24,
        padding: '32px 24px',
        width: '100%',
        maxWidth: 380,
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        position: 'relative',
        zIndex: 1,
      }}>
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <img 
            src="/images/ecpsu.png" 
            alt="eCPSU"
            style={{ width: 84, height: 84, borderRadius: 16, objectFit: 'cover', margin: '0 auto 14px', display: 'block' }}
            onError={(e) => {
              e.currentTarget.style.display = 'none'
              const fallback = document.getElementById('logo-fallback')
              if (fallback) fallback.style.display = 'flex'
            }}
          />
          <div id="logo-fallback" style={{ width: 64, height: 64, borderRadius: 16, background: '#BBC433', display: 'none', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
            <span style={{ fontFamily: 'var(--fh)', fontSize: 28, fontWeight: 700, color: '#1a3a1a' }}>K</span>
          </div>
          <h2 style={{ fontFamily: 'var(--fh)', fontSize: 22, fontWeight: 700, color: '#1a3a1a', marginBottom: 4 }}>
            <span style={{ color: '#166534' }}>eCPSU</span>
          </h2>
          <p style={{ fontFamily: 'var(--fb)', fontSize: 12, color: '#8a8f78' }}>Empowering Everyone, Everywhere.</p>
        </div>

        {step === 'request' && (
          <div>
            <div style={{ marginBottom: 20 }}>
              <label style={{ fontFamily: 'var(--fb)', fontSize: 11, fontWeight: 600, color: '#5a6048', textTransform: 'uppercase', letterSpacing: 0.5, display: 'block', marginBottom: 8 }}>
                Institutional Account
              </label>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: '#f3f4e8', borderRadius: 14, padding: '6px 14px', border: error ? '2px solid #c0392b' : '2px solid #e4e6d8' }}>
                <span style={{ fontSize: 18, flexShrink: 0 }}></span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setError(''); setSuccessMsg('') }}
                  placeholder="your.email@cpsu.edu.ph"
                  style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', fontFamily: 'var(--fb)', fontSize: 13, color: '#1a2010', padding: '8px 0' }}
                />
                <span style={{ background: '#BBC433', color: '#1a3a1a', fontFamily: 'var(--fb)', fontSize: 9, fontWeight: 700, padding: '3px 8px', borderRadius: 6, flexShrink: 0 }}>CPSU</span>
              </div>
              {error && <p style={{ color: '#c0392b', fontFamily: 'var(--fb)', fontSize: 11, marginTop: 6 }}>{error}</p>}
              {successMsg && <p style={{ color: '#166534', fontFamily: 'var(--fb)', fontSize: 11, marginTop: 6 }}>{successMsg}</p>}
            </div>

            <button onClick={handleRequestOTP} disabled={loading}
              style={{ width: '100%', padding: '15px', background: loading ? '#c8cbb8' : '#166534', color: 'white', border: 'none', borderRadius: 14, fontFamily: 'var(--fh)', fontSize: 15, fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer', transition: 'all 0.2s', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
              {loading ? 'Sending code...' : <>Request OTP <span style={{ fontSize: 16 }}>→</span></>}
            </button>

            <p style={{ textAlign: 'center', marginTop: 14, fontFamily: 'var(--fb)', fontSize: 11, color: '#8a8f78' }}>
              A 6-digit code will be sent to your CPSU email
            </p>
          </div>
        )}

        {step === 'otp' && (
          <div>
            <button onClick={() => { setStep('request'); setError(''); setSuccessMsg(''); setOtp(['', '', '', '', '', '']) }}
              style={{ background: 'none', border: 'none', fontFamily: 'var(--fb)', fontSize: 13, color: '#5a6048', cursor: 'pointer', padding: 0, marginBottom: 20 }}>
              ← Back
            </button>

            <p style={{ fontFamily: 'var(--fb)', fontSize: 14, fontWeight: 600, color: '#1a2010', textAlign: 'center', marginBottom: 6 }}>Enter Verification Code</p>
            <p style={{ fontFamily: 'var(--fb)', fontSize: 12, color: '#8a8f78', textAlign: 'center', marginBottom: 20 }}>Sent to {email}</p>

            <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginBottom: 12 }} onPaste={handleOtpPaste}>
              {otp.map((digit, i) => (
                <input key={i} id={`otp-${i}`} type="text" inputMode="numeric" maxLength={1} value={digit}
                  onChange={(e) => handleOtpChange(i, e.target.value)}
                  style={{ width: 44, height: 52, textAlign: 'center', fontSize: 20, fontWeight: 700, fontFamily: 'var(--fh)', border: digit ? '2px solid #BBC433' : '2px solid #e4e6d8', borderRadius: 12, outline: 'none', background: digit ? '#f2f4c0' : '#f9fafb', color: '#1a2010', transition: 'all 0.2s' }} />
              ))}
            </div>

            {error && <p style={{ textAlign: 'center', color: '#c0392b', fontFamily: 'var(--fb)', fontSize: 12, marginBottom: 12, background: '#fdecea', padding: '8px 12px', borderRadius: 8 }}>{error}</p>}

            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 6, marginBottom: 20 }}>
              {resendTimer > 0 ? (
                <span style={{ fontFamily: 'var(--fb)', fontSize: 12, color: '#8a8f78' }}>Resend code in {resendTimer}s</span>
              ) : (
                <button onClick={() => { handleRequestOTP(); setOtp(['', '', '', '', '', '']); setError('') }}
                  style={{ background: 'none', border: 'none', fontFamily: 'var(--fb)', fontSize: 12, fontWeight: 600, color: '#166534', cursor: 'pointer' }}>Resend OTP</button>
              )}
            </div>

            <button onClick={handleVerify} disabled={loading || otp.join('').length !== 6}
              style={{ width: '100%', padding: '15px', background: otp.join('').length === 6 ? '#166534' : '#e4e6d8', color: otp.join('').length === 6 ? 'white' : '#c8cbb8', border: 'none', borderRadius: 14, fontFamily: 'var(--fh)', fontSize: 15, fontWeight: 700, cursor: otp.join('').length === 6 ? 'pointer' : 'not-allowed', transition: 'all 0.2s' }}>
              {loading ? 'Verifying...' : 'Verify & Sign In'}
            </button>
          </div>
        )}
      </div>

      <p style={{ marginTop: 20, fontFamily: 'var(--fb)', fontSize: 10, color: 'rgba(255,255,255,0.3)', textAlign: 'center', position: 'relative', zIndex: 1 }}>
        Secured by CPSU UniGate SSO · v1.0.0
      </p>
    </div>
  )
}