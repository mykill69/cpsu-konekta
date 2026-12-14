// app/systems/page.tsx
'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'
import { ArrowLeft, Search } from 'lucide-react'

export default function SystemsPage() {
  const router = useRouter()
  const { isAuthenticated, systems } = useAuthStore()

  // ✅ FIX: Use useEffect for redirect
  useEffect(() => {
    if (!isAuthenticated) {
      router.replace('/auth/login')
    }
  }, [isAuthenticated, router])

  if (!isAuthenticated) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#800000',
        color: 'white',
      }}>
        <p>Checking authentication...</p>
      </div>
    )
  }

  return (
    <div style={{ minHeight: '100vh', background: '#F9FAFB' }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #800000, #660000)',
        padding: '3rem 1.5rem 1.5rem',
        color: 'white',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
          <button
            onClick={() => router.back()}
            style={{
              background: 'rgba(255,255,255,0.1)',
              border: 'none',
              borderRadius: 12,
              width: 40,
              height: 40,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <ArrowLeft size={20} color="white" />
          </button>
          <h1 style={{ fontSize: 22, fontWeight: 700 }}>All Systems</h1>
        </div>
        
        <div style={{ position: 'relative' }}>
          <Search size={18} color="rgba(255,255,255,0.5)" style={{
            position: 'absolute',
            left: 14,
            top: '50%',
            transform: 'translateY(-50%)',
          }} />
          <input
            type="text"
            placeholder="Search systems..."
            style={{
              width: '100%',
              padding: '12px 16px 12px 44px',
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: 12,
              color: 'white',
              fontSize: 14,
              outline: 'none',
            }}
          />
        </div>
      </div>

      <div style={{ padding: '1.5rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {systems.map((system) => (
            <div
              key={system.id}
              onClick={() => system.hasAccess && router.push(`/systems/${system.id}`)}
              style={{
                background: 'white',
                borderRadius: 16,
                padding: '1rem',
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                cursor: system.hasAccess ? 'pointer' : 'default',
                opacity: system.hasAccess ? 1 : 0.5,
                boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                border: '1px solid #F3F4F6',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div style={{
                position: 'absolute',
                left: 0,
                top: 0,
                bottom: 0,
                width: 4,
                background: system.color,
              }} />
              
              <div style={{
                width: 48,
                height: 48,
                borderRadius: 14,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 22,
                background: `${system.color}15`,
                flexShrink: 0,
              }}>
                {system.icon}
              </div>

              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: 15, fontWeight: 600, color: '#111827', marginBottom: 2 }}>
                  {system.name}
                </h3>
                <p style={{ fontSize: 13, color: '#6B7280' }}>
                  {system.description}
                </p>
              </div>

              <div style={{
                padding: '4px 10px',
                borderRadius: 8,
                fontSize: 11,
                fontWeight: 600,
                background: system.hasAccess ? '#D1FAE5' : '#F3F4F6',
                color: system.hasAccess ? '#059669' : '#9CA3AF',
              }}>
                {system.hasAccess ? '● Connected' : '○ No Access'}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}