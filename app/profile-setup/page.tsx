'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

export default function ProfileSetupPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    middleName: '',
    department: '',
    position: '',
    employeeId: '',
    phoneNumber: '',
  })

  useEffect(() => {
    const stored = localStorage.getItem('cpsu-konekta-auth')
    if (stored) {
      const parsed = JSON.parse(stored)
      const userEmail = parsed.state?.user?.email || ''
      setEmail(userEmail)
      
      // Load existing data from database
      loadUserData(userEmail)
    } else {
      router.replace('/auth/login')
    }
  }, [router])

  const loadUserData = async (userEmail: string) => {
    try {
      console.log('📥 Loading data for:', userEmail)
      const res = await fetch('/api/user/check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: userEmail }),
      })
      const data = await res.json()
      
      console.log('📋 Received user data:', data)
      
      if (data.exists && data.user) {
        const u = data.user
        setForm({
          firstName: u.firstName || u.first_name || '',
          lastName: u.lastName || u.last_name || '',
          middleName: u.middleName || u.middle_name || '',
          department: u.department || '',
          position: u.position || '',
          employeeId: u.employeeId || u.employee_id || '',
          phoneNumber: u.phoneNumber || u.phone_number || '',
        })
        console.log('✅ Form populated:', {
          firstName: u.firstName || u.first_name,
          lastName: u.lastName || u.last_name,
          department: u.department,
        })
      } else {
        console.log('⚠️ No existing user data found')
      }
    } catch (err) {
      console.error('❌ Could not load existing data:', err)
    }
  }

  const handleChange = (field: string, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }))
    setError('')
  }

  const handleSubmit = async () => {
    if (!form.firstName || !form.lastName || !form.department) {
      setError('Please fill in all required fields (*)')
      return
    }

    setLoading(true)
    setError('')

    try {
      const res = await fetch('/api/user/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, ...form }),
      })
      const data = await res.json()

      if (data.success) {
        // Update localStorage
        const stored = localStorage.getItem('cpsu-konekta-auth')
        if (stored) {
          const parsed = JSON.parse(stored)
          parsed.state.user.name = `${form.firstName} ${form.lastName}`
          parsed.state.user.avatar = `${form.firstName[0]}${form.lastName[0]}`.toUpperCase()
          parsed.state.user.department = form.department
          parsed.state.user.role = form.position || 'Staff'
          parsed.state.user.profileComplete = true
          localStorage.setItem('cpsu-konekta-auth', JSON.stringify(parsed))
        }
        
        setSuccess('Profile saved! Redirecting...')
        setTimeout(() => {
          router.replace('/dashboard')
        }, 1000)
      } else {
        setError(data.message || 'Failed to save profile')
      }
    } catch (err) {
      setError('Server error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('cpsu-konekta-auth')
    router.replace('/auth/login')
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#f3f4e8',
      padding: '20px',
    }}>
      <div style={{
        background: 'white',
        borderRadius: 20,
        maxWidth: 450,
        margin: '0 auto',
        boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
        overflow: 'hidden',
      }}>
        {/* Header */}
        <div style={{
          background: 'linear-gradient(135deg, #166534, #1a3a1a)',
          padding: '24px',
          textAlign: 'center',
          color: 'white',
          position: 'relative',
        }}>
          {/* Logout Button */}
          <button
            onClick={handleLogout}
            style={{
              position: 'absolute',
              top: 16,
              right: 16,
              background: 'rgba(255,255,255,0.15)',
              border: '1px solid rgba(255,255,255,0.2)',
              color: 'white',
              padding: '6px 14px',
              borderRadius: 8,
              fontFamily: 'Plus Jakarta Sans, sans-serif',
              fontSize: 11,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Logout
          </button>
          
          <span style={{ fontSize: 32 }}>👤</span>
          <h2 style={{ fontFamily: 'Sora, sans-serif', fontSize: 18, fontWeight: 700, margin: '8px 0 4px' }}>
            Complete Your Profile
          </h2>
          <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)' }}>
            Required before accessing CPSU systems
          </p>
        </div>

        {/* Form */}
        <div style={{ padding: '24px' }}>
          {/* Email (read-only) */}
          <div style={{ marginBottom: 16 }}>
            <label style={labelStyle}>Email (Auto-detected)</label>
            <input type="email" value={email} disabled style={{ ...inputStyle, background: '#f3f4e8', color: '#8a8f78' }} />
          </div>

          {/* Name fields */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
            <div>
              <label style={labelStyle}>First Name *</label>
              <input type="text" value={form.firstName} onChange={e => handleChange('firstName', e.target.value)} style={inputStyle} placeholder="Enter first name" />
            </div>
            <div>
              <label style={labelStyle}>Last Name *</label>
              <input type="text" value={form.lastName} onChange={e => handleChange('lastName', e.target.value)} style={inputStyle} placeholder="Enter last name" />
            </div>
          </div>

          <div style={{ marginBottom: 16 }}>
            <label style={labelStyle}>Middle Name</label>
            <input type="text" value={form.middleName} onChange={e => handleChange('middleName', e.target.value)} style={inputStyle} placeholder="Optional" />
          </div>

          <div style={{ marginBottom: 16 }}>
            <label style={labelStyle}>Department *</label>
            <select value={form.department} onChange={e => handleChange('department', e.target.value)} style={{ ...inputStyle, cursor: 'pointer' }}>
              <option value="">Select Department</option>
              <option value="MIS Office">MIS Office</option>
              <option value="College of Agriculture">College of Agriculture</option>
              <option value="College of Engineering">College of Engineering</option>
              <option value="College of Education">College of Education</option>
              <option value="College of Arts & Sciences">College of Arts & Sciences</option>
              <option value="Registrar">Registrar</option>
              <option value="Finance">Finance</option>
              <option value="HRMO">HRMO</option>
              <option value="Administration">Administration</option>
            </select>
          </div>

          <div style={{ marginBottom: 16 }}>
            <label style={labelStyle}>Position</label>
            <input type="text" value={form.position} onChange={e => handleChange('position', e.target.value)} style={inputStyle} placeholder="Enter position" />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
            <div>
              <label style={labelStyle}>Employee ID</label>
              <input type="text" value={form.employeeId} onChange={e => handleChange('employeeId', e.target.value)} style={inputStyle} placeholder="CPSU-XXXX" />
            </div>
            <div>
              <label style={labelStyle}>Phone Number</label>
              <input type="tel" value={form.phoneNumber} onChange={e => handleChange('phoneNumber', e.target.value)} style={inputStyle} placeholder="09XX-XXX-XXXX" />
            </div>
          </div>

          {error && (
            <p style={{
              color: '#c0392b',
              fontFamily: 'Plus Jakarta Sans, sans-serif',
              fontSize: 12,
              marginBottom: 16,
              background: '#fdecea',
              padding: '10px 14px',
              borderRadius: 10,
            }}>
              {error}
            </p>
          )}

          {success && (
            <p style={{
              color: '#166534',
              fontFamily: 'Plus Jakarta Sans, sans-serif',
              fontSize: 12,
              marginBottom: 16,
              background: '#d1fae5',
              padding: '10px 14px',
              borderRadius: 10,
            }}>
              {success}
            </p>
          )}

          <button
            onClick={handleSubmit}
            disabled={loading}
            style={{
              width: '100%',
              padding: '15px',
              background: loading ? '#c8cbb8' : '#166534',
              color: 'white',
              border: 'none',
              borderRadius: 14,
              fontFamily: 'Sora, sans-serif',
              fontSize: 15,
              fontWeight: 700,
              cursor: loading ? 'not-allowed' : 'pointer',
            }}
          >
            {loading ? 'Saving...' : 'Save & Continue to Dashboard'}
          </button>
        </div>
      </div>
    </div>
  )
}

const labelStyle: React.CSSProperties = {
  fontFamily: 'Plus Jakarta Sans, sans-serif',
  fontSize: 11,
  fontWeight: 600,
  color: '#5a6048',
  textTransform: 'uppercase',
  letterSpacing: 0.5,
  display: 'block',
  marginBottom: 6,
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '12px 14px',
  border: '2px solid #e4e6d8',
  borderRadius: 12,
  fontFamily: 'Plus Jakarta Sans, sans-serif',
  fontSize: 13,
  color: '#1a2010',
  outline: 'none',
  background: '#f9fafb',
  transition: 'border-color 0.2s',
}