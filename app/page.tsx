// app/page.tsx
'use client'

import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { Shield } from 'lucide-react'

export default function HomePage() {
  const router = useRouter()

  useEffect(() => {
    // Redirect to login after 1 second
    const timer = setTimeout(() => {
      router.push('/auth/login')
    }, 1000)
    return () => clearTimeout(timer)
  }, [router])

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(to bottom right, #800000, #660000)',
    }}>
      <div style={{ textAlign: 'center', color: 'white' }}>
        <div style={{
          width: 80,
          height: 80,
          backgroundColor: '#FFD700',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 20px',
          boxShadow: '0 0 30px rgba(255, 215, 0, 0.3)'
        }}>
          <Shield size={40} color="#800000" />
        </div>
        <h1 style={{ fontSize: 32, fontWeight: 'bold', margin: '0 0 8px' }}>
          CPSU <span style={{ color: '#FFD700' }}>KonekTa</span>
        </h1>
        <p style={{ color: 'rgba(255, 215, 0, 0.8)', fontSize: 14 }}>
          One Login. All Systems.
        </p>
        <p style={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: 12, marginTop: 20 }}>
          Loading...
        </p>
      </div>
    </div>
  )
}