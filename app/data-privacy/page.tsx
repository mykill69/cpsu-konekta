'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Shield, FileText, Lock, UserCheck, Eye, X } from 'lucide-react'

export default function DataPrivacyPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    // Get email from localStorage
    const stored = localStorage.getItem('cpsu-konekta-auth')
    if (stored) {
      const parsed = JSON.parse(stored)
      setEmail(parsed.state?.user?.email || '')
    }
  }, [])

  const handleAccept = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/privacy/accept', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, action: 'accepted' }),
      })
      const data = await res.json()
      
      if (data.success) {
        router.replace('/profile-setup')
      }
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleDecline = async () => {
    setLoading(true)
    try {
      await fetch('/api/privacy/accept', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, action: 'declined' }),
      })
      localStorage.removeItem('cpsu-konekta-auth')
      router.replace('/auth/login')
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#f3f4e8',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
    }}>
      <div style={{
        background: 'white',
        borderRadius: 20,
        maxWidth: 500,
        width: '100%',
        boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
        overflow: 'hidden',
      }}>
        {/* Header */}
        <div style={{
          background: 'linear-gradient(135deg, #166534, #1a3a1a)',
          padding: '24px',
          textAlign: 'center',
          color: 'white',
        }}>
          <Shield size={40} color="#BBC433" style={{ marginBottom: 8 }} />
          <h2 style={{ fontFamily: 'var(--fh)', fontSize: 18, fontWeight: 700, margin: 0 }}>
            Data Privacy Consent
          </h2>
          <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)', marginTop: 4 }}>
            Republic Act No. 10173
          </p>
        </div>

        {/* Content */}
        <div style={{ padding: '24px', maxHeight: '60vh', overflowY: 'auto' }}>
          <div style={{ marginBottom: 20 }}>
            <h3 style={{ fontFamily: 'var(--fh)', fontSize: 14, fontWeight: 700, color: '#1a3a1a', marginBottom: 12 }}>
              Data Privacy Notice
            </h3>
            
            <p style={{ fontSize: 13, color: '#5a6048', lineHeight: 1.6, marginBottom: 12 }}>
              In compliance with the <strong>Data Privacy Act of 2012 (RA 10173)</strong>, Central Philippines State University 
              (CPSU) through the <strong>CPSU KonekTa</strong> system is committed to protecting and respecting your personal data.
            </p>

            <div style={{
              background: '#f3f4e8',
              borderRadius: 12,
              padding: '16px',
              marginBottom: 16,
            }}>
              <h4 style={{ fontFamily: 'var(--fh)', fontSize: 13, fontWeight: 700, color: '#1a3a1a', marginBottom: 10 }}>
                Information We Collect:
              </h4>
              <ul style={{ fontSize: 12, color: '#5a6048', lineHeight: 1.8, paddingLeft: 20 }}>
                <li>Name (First, Middle, Last)</li>
                <li>Institutional Email (@cpsu.edu.ph)</li>
                <li>Department & Position</li>
                <li>Employee ID</li>
                <li>Phone Number</li>
                <li>Login activity & system access logs</li>
              </ul>
            </div>

            <div style={{
              background: '#f3f4e8',
              borderRadius: 12,
              padding: '16px',
              marginBottom: 16,
            }}>
              <h4 style={{ fontFamily: 'var(--fh)', fontSize: 13, fontWeight: 700, color: '#1a3a1a', marginBottom: 10 }}>
                How We Use Your Data:
              </h4>
              <ul style={{ fontSize: 12, color: '#5a6048', lineHeight: 1.8, paddingLeft: 20 }}>
                <li>Single Sign-On (SSO) authentication across CPSU systems</li>
                <li>System access logging for security & audit purposes</li>
                <li>Service improvement & user experience optimization</li>
                <li>Compliance with university policies & government regulations</li>
              </ul>
            </div>

            <div style={{
              background: '#f3f4e8',
              borderRadius: 12,
              padding: '16px',
              marginBottom: 16,
            }}>
              <h4 style={{ fontFamily: 'var(--fh)', fontSize: 13, fontWeight: 700, color: '#1a3a1a', marginBottom: 10 }}>
                Your Rights Under RA 10173:
              </h4>
              <ul style={{ fontSize: 12, color: '#5a6048', lineHeight: 1.8, paddingLeft: 20 }}>
                <li>Right to be informed</li>
                <li>Right to access your data</li>
                <li>Right to correct inaccurate data</li>
                <li>Right to data portability</li>
                <li>Right to file a complaint with the NPC</li>
              </ul>
            </div>

            <p style={{ fontSize: 12, color: '#8a8f78', lineHeight: 1.5, marginBottom: 8 }}>
              By clicking <strong>"I Accept"</strong>, you acknowledge that you have read and understood this Data Privacy 
              Notice and consent to the collection, processing, and storage of your personal data as described above.
            </p>

            <p style={{ fontSize: 11, color: '#8a8f78', lineHeight: 1.5 }}>
              For concerns, contact our Data Protection Officer at <strong>dpo@cpsu.edu.ph</strong> or visit 
              <strong> https://www.privacy.gov.ph</strong> for more information on RA 10173.
            </p>
          </div>
        </div>

        {/* Buttons */}
        <div style={{
          padding: '16px 24px',
          borderTop: '1px solid #e4e6d8',
          display: 'flex',
          gap: 12,
        }}>
          <button
            onClick={handleDecline}
            disabled={loading}
            style={{
              flex: 1,
              padding: '14px',
              background: '#fdecea',
              color: '#c0392b',
              border: '1px solid #fca5a5',
              borderRadius: 14,
              fontFamily: 'var(--fh)',
              fontSize: 14,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Decline & Exit
          </button>
          <button
            onClick={handleAccept}
            disabled={loading}
            style={{
              flex: 2,
              padding: '14px',
              background: '#166534',
              color: 'white',
              border: 'none',
              borderRadius: 14,
              fontFamily: 'var(--fh)',
              fontSize: 14,
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
            }}
          >
            {loading ? 'Processing...' : 'I Accept'}
          </button>
        </div>
      </div>
    </div>
  )
}