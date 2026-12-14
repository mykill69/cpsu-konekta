// components/providers/AuthProvider.tsx
'use client'

import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { useAuthStore } from '@/store/authStore'

interface AuthContextType {
  isAuthenticated: boolean
  isLoading: boolean
  user: any
}

const AuthContext = createContext<AuthContextType>({
  isAuthenticated: false,
  isLoading: true,
  user: null,
})

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isLoading, setIsLoading] = useState(true)
  const { isAuthenticated, user, checkAuth } = useAuthStore()

  useEffect(() => {
    const initAuth = async () => {
      try {
        // Check if user is already authenticated
        const storedAuth = localStorage.getItem('cpsu-konekta-auth')
        if (storedAuth) {
          const parsed = JSON.parse(storedAuth)
          if (parsed.state?.isAuthenticated) {
            // Already authenticated, no need to check
            setIsLoading(false)
            return
          }
        }
        
        // Validate existing session
        await checkAuth()
      } catch (error) {
        console.error('Auth initialization error:', error)
      } finally {
        setIsLoading(false)
      }
    }

    initAuth()
  }, [checkAuth])

  return (
    <AuthContext.Provider value={{ isAuthenticated, isLoading, user }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}