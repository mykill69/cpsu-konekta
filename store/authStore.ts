// store/authStore.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface User {
  id: string
  email: string
  name: string
  department: string
  role: string
  avatar: string
}

interface System {
  id: string
  name: string
  description: string
  icon: string
  color: string
  url: string
  hasAccess: boolean
  status: 'connected' | 'disconnected'
}

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  systems: System[]
  ssoToken: string | null
  
  // Actions
  login: (email: string, otp: string) => Promise<boolean>
  logout: () => void
  sendOTP: (email: string) => Promise<boolean>
  checkAuth: () => Promise<boolean>
  fetchSystems: () => Promise<void>
}

// Mock data for development
const MOCK_USER: User = {
  id: '1',
  email: 'michaelbalivia@cpsu.edu.ph',
  name: 'Michael Balivia',      
  department: 'MIS Office',      
  role: 'Staff',                
  avatar: 'MB',                 
}

const MOCK_SYSTEMS: System[] = [
  {
    id: 'student-portal',
    name: 'Student Portal',
    description: 'Enrollment, Grades, Schedule',
    icon: '📚',
    color: '#059669',
    url: 'https://student.cpsu.edu.ph',
    hasAccess: true,
    status: 'connected',
  },
  {
    id: 'library-system',
    name: 'Library System',
    description: 'Books, Journals, Reservations',
    icon: '📖',
    color: '#2563EB',
    url: 'https://library.cpsu.edu.ph',
    hasAccess: true,
    status: 'connected',
  },
  {
    id: 'lms',
    name: 'Learning Management',
    description: 'Courses, Assignments, Files',
    icon: '💻',
    color: '#7C3AED',
    url: 'https://lms.cpsu.edu.ph',
    hasAccess: true,
    status: 'connected',
  },
  {
    id: 'payment-hub',
    name: 'Payment Hub',
    description: 'Fees, Clearance, Receipts',
    icon: '💳',
    color: '#DC2626',
    url: 'https://payment.cpsu.edu.ph',
    hasAccess: true,
    status: 'connected',
  },
  {
    id: 'hr-portal',
    name: 'HR Portal',
    description: 'Employee Records, Payroll',
    icon: '👥',
    color: '#9CA3AF',
    url: 'https://hr.cpsu.edu.ph',
    hasAccess: false,
    status: 'disconnected',
  },
  {
    id: 'research-portal',
    name: 'Research Portal',
    description: 'Papers, Grants, Publications',
    icon: '🔬',
    color: '#D97706',
    url: 'https://research.cpsu.edu.ph',
    hasAccess: true,
    status: 'connected',
  },
]

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      systems: [],
      ssoToken: null,

      login: async (email: string, otp: string) => {
        set({ isLoading: true })
        
        try {
          // In production, call your API
          // const response = await fetch('/api/auth/login', { ... })
          
          // Mock authentication
          await new Promise(resolve => setTimeout(resolve, 1500))
          
          if (email.endsWith('@cpsu.edu.ph') && otp === '123456') {
            set({
              user: MOCK_USER,
              isAuthenticated: true,
              isLoading: false,
              ssoToken: 'mock-sso-token-123',
              systems: MOCK_SYSTEMS,
            })
            return true
          }
          
          set({ isLoading: false })
          return false
        } catch (error) {
          set({ isLoading: false })
          return false
        }
      },

      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
          ssoToken: null,
          systems: [],
        })
        // Redirect to login
        window.location.href = '/auth/login'
      },

      sendOTP: async (email: string) => {
        try {
          // In production, call your API
          // await fetch('/api/auth/otp/send', { ... })
          
          await new Promise(resolve => setTimeout(resolve, 1000))
          return true
        } catch (error) {
          return false
        }
      },

      checkAuth: async () => {
        const { ssoToken } = get()
        if (!ssoToken) return false
        
        // Validate token with server
        return true
      },

      fetchSystems: async () => {
        set({ systems: MOCK_SYSTEMS })
      },
    }),
    {
      name: 'cpsu-konekta-auth',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        ssoToken: state.ssoToken,
      }),
    }
  )
)