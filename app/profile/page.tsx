'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'

export default function ProfilePage() {
  const router = useRouter()
  const { user, isAuthenticated, logout } = useAuthStore()
  const [loading, setLoading] = useState(false)
  const [editing, setEditing] = useState(false)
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
    if (!isAuthenticated) {
      router.replace('/auth/login')
      return
    }

    // Load user data from database
    if (user?.email) {
      loadUserData(user.email)
    }
  }, [isAuthenticated, user, router])

  const loadUserData = async (userEmail: string) => {
    try {
      const res = await fetch('/api/user/check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: userEmail }),
      })
      const data = await res.json()

      if (data.exists && data.user) {
        setForm({
          firstName: data.user.firstName || data.user.first_name || '',
          lastName: data.user.lastName || data.user.last_name || '',
          middleName: data.user.middleName || data.user.middle_name || '',
          department: data.user.department || '',
          position: data.user.position || '',
          employeeId: data.user.employeeId || data.user.employee_id || '',
          phoneNumber: data.user.phoneNumber || data.user.phone_number || '',
        })
      }
    } catch (err) {
      console.error('Could not load user data')
    }
  }

  const handleChange = (field: string, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  const handleSave = async () => {
    setLoading(true)
    setError('')
    setSuccess('')

    try {
      const res = await fetch('/api/user/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: user?.email, ...form }),
      })
      const data = await res.json()

      if (data.success) {
        setSuccess('Profile updated successfully!')
        setEditing(false)
        
        // Update localStorage
        const stored = localStorage.getItem('cpsu-konekta-auth')
        if (stored) {
          const parsed = JSON.parse(stored)
          parsed.state.user.name = `${form.firstName} ${form.lastName}`
          parsed.state.user.avatar = `${form.firstName[0]}${form.lastName[0]}`.toUpperCase()
          parsed.state.user.department = form.department
          localStorage.setItem('cpsu-konekta-auth', JSON.stringify(parsed))
        }
      } else {
        setError(data.message || 'Failed to update profile')
      }
    } catch (err) {
      setError('Server error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('cpsu-konekta-auth')
    logout()
    router.replace('/auth/login')
  }

  if (!isAuthenticated) return null

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100vh',
      background: '#f3f4e8',
      paddingBottom: 80,
    }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #166534, #1a3a1a)',
        padding: '20px 18px 26px',
        textAlign: 'center',
        color: 'white',
      }}>
        {/* Back Button */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
          <button
            onClick={() => router.push('/dashboard')}
            style={{
              background: 'rgba(255,255,255,0.15)',
              border: '1px solid rgba(255,255,255,0.2)',
              color: 'white',
              padding: '6px 14px',
              borderRadius: 8,
              fontFamily: 'Plus Jakarta Sans, sans-serif',
              fontSize: 12,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            ← Back
          </button>
          <button
            onClick={handleLogout}
            style={{
              background: 'rgba(239,68,68,0.2)',
              border: '1px solid rgba(239,68,68,0.3)',
              color: '#fca5a5',
              padding: '6px 14px',
              borderRadius: 8,
              fontFamily: 'Plus Jakarta Sans, sans-serif',
              fontSize: 12,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Logout
          </button>
        </div>

        {/* Avatar */}
        <div style={{
          width: 68,
          height: 68,
          borderRadius: '50%',
          background: '#BBC433',
          border: '3px solid rgba(255,255,255,0.2)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 8px',
          fontFamily: 'Sora, sans-serif',
          fontSize: 24,
          fontWeight: 700,
          color: '#1a3a1a',
        }}>
          {user?.avatar || 'MB'}
        </div>
        <h2 style={{ fontFamily: 'Sora, sans-serif', fontSize: 17, fontWeight: 700, margin: '0 0 4px' }}>
          {user?.name || 'User'}
        </h2>
        <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>
          {user?.email || ''}
        </p>
      </div>

      {/* Content */}
      <div style={{ padding: '20px', flex: 1 }}>
        <div style={{
          background: 'white',
          borderRadius: 16,
          padding: '20px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
          border: '1px solid #e4e6d8',
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 16,
          }}>
            <h3 style={{
              fontFamily: 'Sora, sans-serif',
              fontSize: 14,
              fontWeight: 700,
              color: '#1a2010',
              textTransform: 'uppercase',
              letterSpacing: 0.5,
              margin: 0,
            }}>
              Profile Information
            </h3>
            {!editing ? (
              <button
                onClick={() => setEditing(true)}
                style={{
                  background: '#166534',
                  color: 'white',
                  border: 'none',
                  padding: '6px 14px',
                  borderRadius: 8,
                  fontFamily: 'Plus Jakarta Sans, sans-serif',
                  fontSize: 11,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Edit
              </button>
            ) : (
              <button
                onClick={() => setEditing(false)}
                style={{
                  background: '#e4e6d8',
                  color: '#5a6048',
                  border: 'none',
                  padding: '6px 14px',
                  borderRadius: 8,
                  fontFamily: 'Plus Jakarta Sans, sans-serif',
                  fontSize: 11,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Cancel
              </button>
            )}
          </div>

          {/* Email */}
          <div style={{ marginBottom: 14 }}>
            <label style={labelStyle}>Email</label>
            <input type="email" value={user?.email || ''} disabled style={{ ...inputStyle, background: '#f3f4e8', color: '#8a8f78' }} />
          </div>

          {/* Names */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 14 }}>
            <div>
              <label style={labelStyle}>First Name</label>
              <input
                type="text"
                value={form.firstName}
                onChange={e => handleChange('firstName', e.target.value)}
                disabled={!editing}
                style={{ ...inputStyle, background: editing ? '#fff' : '#f9fafb', color: editing ? '#1a2010' : '#5a6048' }}
              />
            </div>
            <div>
              <label style={labelStyle}>Last Name</label>
              <input
                type="text"
                value={form.lastName}
                onChange={e => handleChange('lastName', e.target.value)}
                disabled={!editing}
                style={{ ...inputStyle, background: editing ? '#fff' : '#f9fafb', color: editing ? '#1a2010' : '#5a6048' }}
              />
            </div>
          </div>

          <div style={{ marginBottom: 14 }}>
            <label style={labelStyle}>Middle Name</label>
            <input
              type="text"
              value={form.middleName}
              onChange={e => handleChange('middleName', e.target.value)}
              disabled={!editing}
              style={{ ...inputStyle, background: editing ? '#fff' : '#f9fafb', color: editing ? '#1a2010' : '#5a6048' }}
              placeholder="Optional"
            />
          </div>

          <div style={{ marginBottom: 14 }}>
            <label style={labelStyle}>Department</label>
            {editing ? (
              <select value={form.department} onChange={e => handleChange('department', e.target.value)} style={{ ...inputStyle, cursor: 'pointer', background: '#fff' }}>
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
            ) : (
              <input type="text" value={form.department} disabled style={{ ...inputStyle, background: '#f9fafb', color: '#5a6048' }} />
            )}
          </div>

          <div style={{ marginBottom: 14 }}>
            <label style={labelStyle}>Position</label>
            <input
              type="text"
              value={form.position}
              onChange={e => handleChange('position', e.target.value)}
              disabled={!editing}
              style={{ ...inputStyle, background: editing ? '#fff' : '#f9fafb', color: editing ? '#1a2010' : '#5a6048' }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 14 }}>
            <div>
              <label style={labelStyle}>Employee ID</label>
              <input
                type="text"
                value={form.employeeId}
                onChange={e => handleChange('employeeId', e.target.value)}
                disabled={!editing}
                style={{ ...inputStyle, background: editing ? '#fff' : '#f9fafb', color: editing ? '#1a2010' : '#5a6048' }}
              />
            </div>
            <div>
              <label style={labelStyle}>Phone Number</label>
              <input
                type="tel"
                value={form.phoneNumber}
                onChange={e => handleChange('phoneNumber', e.target.value)}
                disabled={!editing}
                style={{ ...inputStyle, background: editing ? '#fff' : '#f9fafb', color: editing ? '#1a2010' : '#5a6048' }}
              />
            </div>
          </div>

          {error && (
            <p style={{ color: '#c0392b', fontSize: 12, marginBottom: 12, background: '#fdecea', padding: '10px', borderRadius: 8 }}>
              {error}
            </p>
          )}
          {success && (
            <p style={{ color: '#166534', fontSize: 12, marginBottom: 12, background: '#d1fae5', padding: '10px', borderRadius: 8 }}>
              {success}
            </p>
          )}

          {editing && (
            <button
              onClick={handleSave}
              disabled={loading}
              style={{
                width: '100%',
                padding: '14px',
                background: loading ? '#c8cbb8' : '#166534',
                color: 'white',
                border: 'none',
                borderRadius: 14,
                fontFamily: 'Sora, sans-serif',
                fontSize: 14,
                fontWeight: 700,
                cursor: loading ? 'not-allowed' : 'pointer',
              }}
            >
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
          )}
        </div>
      </div>

      {/* Bottom Navigation */}
      <div style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        background: '#fff',
        borderTop: '1px solid #e4e6d8',
        display: 'flex',
        padding: '6px 0',
        paddingBottom: 'max(6px, env(safe-area-inset-bottom))',
        zIndex: 100,
      }}>
        {[
          { icon: '⌂', label: 'Home', path: '/dashboard', active: false },
          { icon: '⊞', label: 'Systems', path: '/systems', active: false },
          { icon: '◎', label: 'Alerts', path: '/activity', active: false },
          { icon: '◉', label: 'Profile', path: '/profile', active: true },
        ].map((tab, i) => (
          <div
            key={i}
            onClick={() => router.push(tab.path)}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 3,
              cursor: 'pointer',
            }}
          >
            <span style={{ fontSize: 18, color: tab.active ? '#166534' : '#c8cbb8' }}>{tab.icon}</span>
            <span style={{ fontSize: 9, fontWeight: 600, color: tab.active ? '#166534' : '#c8cbb8' }}>{tab.label}</span>
            {tab.active && <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#BBC433' }} />}
          </div>
        ))}
      </div>
    </div>
  )
}

const labelStyle: React.CSSProperties = {
  fontFamily: 'Plus Jakarta Sans, sans-serif',
  fontSize: 10,
  fontWeight: 700,
  color: '#8a8f78',
  textTransform: 'uppercase',
  letterSpacing: 0.8,
  display: 'block',
  marginBottom: 4,
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '10px 14px',
  border: '1px solid #e4e6d8',
  borderRadius: 10,
  fontFamily: 'Plus Jakarta Sans, sans-serif',
  fontSize: 13,
  outline: 'none',
}