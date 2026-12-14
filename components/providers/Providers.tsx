// components/providers/Providers.tsx
'use client'

import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './AuthProvider'
import { useEffect, useState } from 'react'
import SplashScreen from '@/components/ui/SplashScreen'
import type { ReactNode } from 'react'

export function Providers({ children }: { children: ReactNode }) {
  const [showSplash, setShowSplash] = useState(true)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
    
    // Hide splash after 2.5 seconds
    const timer = setTimeout(() => {
      setShowSplash(false)
    }, 2500)
    
    return () => clearTimeout(timer)
  }, [])

  if (!isMounted) {
    return (
      <div style={{
        position: 'fixed',
        inset: 0,
        background: '#800000',
        zIndex: 9999,
      }} />
    )
  }

  return (
    <AuthProvider>
      {/* Splash Screen - full screen overlay */}
      {showSplash && <SplashScreen />}
      
      {/* Toast Notifications */}
      <Toaster
        position="top-center"
        reverseOrder={false}
        gutter={8}
        toastOptions={{
          duration: 3000,
          style: {
            background: '#800000',
            color: '#fff',
            borderRadius: '12px',
            padding: '12px 24px',
            fontSize: '14px',
            boxShadow: '0 4px 12px rgba(128, 0, 0, 0.3)',
          },
        }}
      />
      
      {/* Main Content - hidden until splash is done */}
      <div style={{ 
        opacity: showSplash ? 0 : 1,
        transition: 'opacity 0.3s ease',
      }}>
        {children}
      </div>
    </AuthProvider>
  )
}

export default Providers