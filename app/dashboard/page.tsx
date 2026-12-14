'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'
import { getSSORedirectUrl, getSignedSSORedirectUrl } from '@/lib/sso-token'
import { motion, AnimatePresence } from 'framer-motion'

// Helper: Get base URL depending on environment
const getBaseUrl = () => {
  if (typeof window === 'undefined') return 'http://localhost'
  
  // ✅ Check if running inside Capacitor native app
  const isNativeApp = typeof (window as any)?.Capacitor !== 'undefined'
  
  if (isNativeApp) {
    return 'http://10.0.2.2'  // Android emulator
  }
  
  // Browser on laptop
  return 'http://localhost'
}

const systems = [
  { id: 'hris', name: 'HRIS', desc: 'Human Resource Info', role: 'Faculty', icon: '👥', color: '#3a8040', 
    url: process.env.NEXT_PUBLIC_HRIS_URL || '#' },
  { id: 'pr-system', name: 'PR System', desc: 'Purchase Request', role: 'Staff', icon: '📄', color: '#65A30D', 
    url: process.env.NEXT_PUBLIC_PR_SYSTEM_URL || '#' },
  { id: 'ciss', name: 'CISS', desc: 'Integrated Systems', role: 'Admin', icon: '🔗', color: '#15803D', 
    url: process.env.NEXT_PUBLIC_CISS_URL || '#' },
  { id: 'lms', name: 'LMS', desc: 'Learning Management', role: 'Instructor', icon: '📚', color: '#EAB308', 
    url: process.env.NEXT_PUBLIC_LMS_URL || '#' },
  { id: 'snow', name: 'SNow', desc: 'MIS Helpdesk', role: 'Staff', icon: '🎧', color: '#CA8A04', 
    url: process.env.NEXT_PUBLIC_SNOW_URL || '/snow/public/login' },
  { id: 'ppei', name: 'PPEI', desc: 'Property & Equipment', role: 'Staff', icon: '🏗️', color: '#166534', 
    url: process.env.NEXT_PUBLIC_PPEI_URL || '#' },
  { id: 'psis', name: 'PSIS', desc: 'Production & Sales', role: 'Staff', icon: '📊', color: '#4D7C0F', 
    url: process.env.NEXT_PUBLIC_PSIS_URL || '#' },
  { id: 'doctrack', name: 'DocTrack', desc: 'Document Tracking', role: 'Admin', icon: '📄', color: '#854D0E', 
    url: process.env.NEXT_PUBLIC_DOCTRACK_URL || '/doctrack/public/login' },
  { id: 'cpsu-listen', name: 'CPSU Listen', desc: 'Feedback System', role: 'All', icon: '👂', color: '#A16207', 
    url: process.env.NEXT_PUBLIC_CPSU_LISTEN_URL || '#' },
  { id: 'mdhu', name: 'MDHU Clinic', desc: 'Medical & Dental', role: 'All', icon: '🏥', color: '#B45309', 
    url: process.env.NEXT_PUBLIC_MDHU_URL || '#' },
]

const announcements = [
  { title: 'System Maintenance', date: 'May 20, 2026', body: 'HRIS and LMS will be down from 10PM-2AM for scheduled updates.', tag: 'Maintenance', tagColor: '#c0392b', tagBg: '#fef2f0' },
  { title: 'New Feature: SSO Login', date: 'May 15, 2026', body: 'All systems now accessible with one-click SSO. No more separate logins.', tag: 'New Feature', tagColor: '#3a8040', tagBg: '#eef6e8' },
  { title: 'Faculty Meeting', date: 'May 18, 2026', body: 'Monthly faculty meeting at the AVR. Attendance via HRIS portal.', tag: 'Faculty Meeting', tagColor: '#2c6e9e', tagBg: '#e8f0f8' },
]

const activities = [
  { icon: '📖', title: 'LMS · Logged in via SSO', sub: 'IT 3101 Web Systems', time: '9:38 AM', color: '#245226' },
  { icon: '📝', title: 'Grading · Sheet opened', sub: 'CS 2105 Finals', time: 'Yesterday', color: '#7a6420' },
  { icon: '👤', title: 'HRIS · Profile updated', sub: 'Contact info changed', time: 'May 14', color: '#8a9020' },
]

export default function DashboardPage() {
  const router = useRouter()
  const { user, isAuthenticated } = useAuthStore()
  const [greeting, setGreeting] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [baseUrl, setBaseUrl] = useState('http://localhost')

  useEffect(() => {
    if (!isAuthenticated) { router.replace('/auth/login'); return }
    
    setBaseUrl(getBaseUrl())
    
    const h = new Date().getHours()
    if (h < 12) setGreeting('Good morning')
    else if (h < 17) setGreeting('Good afternoon')
    else setGreeting('Good evening')
  }, [isAuthenticated, router])

  const handleSystemAccess = (systemId: string, systemPath: string) => {
  if (!user?.email) {
    router.push('/auth/login')
    return
  }

  if (!systemPath || systemPath === '#') {
    router.push(`/systems/${systemId}`)
    return
  }

  // ✅ Full URLs work directly (https://...)
  // ✅ Relative paths get base URL prepended
  const currentBaseUrl = getBaseUrl()
  const fullUrl = systemPath.startsWith('http') 
    ? systemPath 
    : `${currentBaseUrl}${systemPath}`

  if (systemId === 'doctrack') {
    // Open the tab now (inside the click) so popup blockers allow it, then send it to the signed link
    const tab = window.open('', '_blank')
    getSignedSSORedirectUrl(fullUrl, user.email)
      .then((url) => { if (tab) tab.location.href = url; else window.location.href = url })
      .catch((err: Error) => {
        // No valid KonekTa session (e.g. logged in before SSO cookies existed): sign in again
        tab?.close()
        alert(err.message || 'Please sign in to KonekTa again to open DocTrack.')
        useAuthStore.getState().logout()
        router.replace('/auth/login')
      })
    return
  }

  if (systemId === 'snow') {
    const ssoUrl = getSSORedirectUrl(fullUrl, user.email)
    window.open(ssoUrl, '_blank')
    return
  }

  window.open(fullUrl, '_blank')
}

  const handleProfileClick = () => {
    router.push('/profile')
  }

  if (!isAuthenticated) return null

  const filteredSystems = systems.filter(s =>
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.desc.toLowerCase().includes(searchQuery.toLowerCase())
  )

  // Get name parts - first name and last name
  const fullName = user?.name || 'User User'
  const nameParts = fullName.split(' ')
  const firstName = nameParts[0] || 'User'
  const lastName = nameParts.slice(1).join(' ') || ''
  const displayName = lastName ? `${firstName} ${lastName}` : firstName
  
  // Get user initials for avatar (first letter of first name + first letter of last name)
  const userInitials = lastName 
    ? (firstName[0] + lastName[0]).toUpperCase()
    : (firstName[0] + (firstName[1] || 'U')).toUpperCase()
  
  const userEmail = user?.email || 'michaelbalivia@cpsu.edu.ph'

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100vh',
      background: 'linear-gradient(180deg, #f5f7f2 0%, #ffffff 100%)',
      maxWidth: '100%',
      overflowX: 'hidden',
    }}>
      {/* ===== HEADER with Glassmorphism & Grid Pattern ===== */}
      <div style={{
  position: 'relative',
  background: 'linear-gradient(135deg, #0a2f1f 0%, #1a4a2a 50%, #0d3520 100%)',
  padding: '20px 20px 32px',
  borderBottomLeftRadius: 0,
  borderBottomRightRadius: 0,
  overflow: 'hidden',
}}>
  {/* Technology Circuit Board Background */}
  <svg
    style={{
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      opacity: 0.12,
      pointerEvents: 'none',
    }}
    viewBox="0 0 400 400"
    preserveAspectRatio="none"
  >
    {/* Circuit Board Traces - Main horizontal data highway */}
    <g stroke="#e9c46a" strokeWidth="0.8" fill="none">
      {/* Main Bus Lines */}
      <line x1="0" y1="200" x2="400" y2="200" strokeWidth="1.2" />
      <line x1="0" y1="185" x2="400" y2="185" strokeWidth="0.4" strokeDasharray="4 4" />
      <line x1="0" y1="215" x2="400" y2="215" strokeWidth="0.4" strokeDasharray="4 4" />
      <line x1="0" y1="170" x2="400" y2="170" strokeWidth="0.3" strokeDasharray="2 6" />
      <line x1="0" y1="230" x2="400" y2="230" strokeWidth="0.3" strokeDasharray="2 6" />
      
      {/* Additional circuit traces */}
      <path d="M 0 140 L 80 140 L 80 160" strokeWidth="0.4" />
      <path d="M 0 260 L 120 260 L 120 240" strokeWidth="0.4" />
      <path d="M 400 120 L 320 120 L 320 150" strokeWidth="0.4" />
      <path d="M 400 280 L 280 280 L 280 250" strokeWidth="0.4" />
      
      {/* Vertical connector lines (like USB/vias) */}
      <line x1="60" y1="170" x2="60" y2="230" strokeWidth="0.5" />
      <line x1="140" y1="170" x2="140" y2="230" strokeWidth="0.5" />
      <line x1="220" y1="170" x2="220" y2="230" strokeWidth="0.5" />
      <line x1="300" y1="170" x2="300" y2="230" strokeWidth="0.5" />
      <line x1="360" y1="170" x2="360" y2="230" strokeWidth="0.5" />
      
      {/* Diagonal technology traces */}
      <line x1="80" y1="100" x2="140" y2="170" strokeWidth="0.3" strokeDasharray="3 3" />
      <line x1="320" y1="300" x2="280" y2="230" strokeWidth="0.3" strokeDasharray="3 3" />
      <line x1="100" y1="300" x2="140" y2="230" strokeWidth="0.3" strokeDasharray="3 3" />
      <line x1="300" y1="100" x2="260" y2="170" strokeWidth="0.3" strokeDasharray="3 3" />
      
      {/* USB/Connector pads */}
      <rect x="8" y="188" width="16" height="24" rx="3" strokeWidth="0.6" fill="rgba(233,196,106,0.05)" />
      <rect x="376" y="188" width="16" height="24" rx="3" strokeWidth="0.6" fill="rgba(233,196,106,0.05)" />
      
      {/* Solder pads (circles at junctions) */}
      <circle cx="60" cy="170" r="2.5" fill="#e9c46a" />
      <circle cx="60" cy="230" r="2.5" fill="#e9c46a" />
      <circle cx="140" cy="170" r="2.5" fill="#e9c46a" />
      <circle cx="140" cy="230" r="2.5" fill="#e9c46a" />
      <circle cx="220" cy="170" r="3" fill="#e9c46a" fillOpacity="0.8" />
      <circle cx="220" cy="230" r="3" fill="#e9c46a" fillOpacity="0.8" />
      <circle cx="300" cy="170" r="2.5" fill="#e9c46a" />
      <circle cx="300" cy="230" r="2.5" fill="#e9c46a" />
      <circle cx="360" cy="170" r="2" fill="#e9c46a" />
      <circle cx="360" cy="230" r="2" fill="#e9c46a" />
      
      {/* IC Chip outline at center */}
      <rect x="190" y="185" width="60" height="30" rx="2" strokeWidth="0.6" fill="rgba(233,196,106,0.03)" />
      <line x1="195" y1="185" x2="195" y2="180" strokeWidth="0.4" />
      <line x1="205" y1="185" x2="205" y2="180" strokeWidth="0.4" />
      <line x1="215" y1="185" x2="215" y2="180" strokeWidth="0.4" />
      <line x1="225" y1="185" x2="225" y2="180" strokeWidth="0.4" />
      <line x1="235" y1="185" x2="235" y2="180" strokeWidth="0.4" />
      <line x1="245" y1="185" x2="245" y2="180" strokeWidth="0.4" />
      <line x1="195" y1="215" x2="195" y2="220" strokeWidth="0.4" />
      <line x1="205" y1="215" x2="205" y2="220" strokeWidth="0.4" />
      <line x1="215" y1="215" x2="215" y2="220" strokeWidth="0.4" />
      <line x1="225" y1="215" x2="225" y2="220" strokeWidth="0.4" />
      <line x1="235" y1="215" x2="235" y2="220" strokeWidth="0.4" />
      <line x1="245" y1="215" x2="245" y2="220" strokeWidth="0.4" />
      <circle cx="220" cy="200" r="4" fill="none" strokeWidth="0.5" />
      <circle cx="220" cy="200" r="1.5" fill="#e9c46a" fillOpacity="0.6" />
      
      {/* Data packets moving (pulsing dots on bus) */}
      <circle cx="0" cy="200" r="1.5" fill="#e9c46a" fillOpacity="0.8">
        <animate attributeName="cx" values="20;380" dur="4s" repeatCount="indefinite" />
        <animate attributeName="fillOpacity" values="0.8;0.2;0.8" dur="4s" repeatCount="indefinite" />
      </circle>
      <circle cx="0" cy="200" r="1.5" fill="#e9c46a" fillOpacity="0.8">
        <animate attributeName="cx" values="380;20" dur="3.5s" repeatCount="indefinite" />
        <animate attributeName="fillOpacity" values="0.8;0.2;0.8" dur="3.5s" repeatCount="indefinite" />
      </circle>
      <circle cx="0" cy="185" r="1" fill="#e9c46a" fillOpacity="0.6">
        <animate attributeName="cx" values="50;350" dur="5s" repeatCount="indefinite" />
      </circle>
      <circle cx="0" cy="215" r="1" fill="#e9c46a" fillOpacity="0.6">
        <animate attributeName="cx" values="350;50" dur="4.5s" repeatCount="indefinite" />
      </circle>
      
      {/* LED indicators */}
      <circle cx="15" cy="25" r="2" fill="#e9c46a" fillOpacity="0.6">
        <animate attributeName="fillOpacity" values="0.6;0.1;0.6" dur="1.5s" repeatCount="indefinite" />
      </circle>
      <circle cx="30" cy="25" r="2" fill="#e9c46a" fillOpacity="0.3">
        <animate attributeName="fillOpacity" values="0.3;0.6;0.3" dur="2s" repeatCount="indefinite" />
      </circle>
      <circle cx="370" cy="25" r="2" fill="#e9c46a" fillOpacity="0.5">
        <animate attributeName="fillOpacity" values="0.5;0.1;0.5" dur="1.8s" repeatCount="indefinite" />
      </circle>
      
      {/* Resistor/SMD component symbols */}
      <rect x="80" y="130" width="12" height="6" rx="1" strokeWidth="0.4" fill="rgba(233,196,106,0.05)" />
      <rect x="280" y="260" width="12" height="6" rx="1" strokeWidth="0.4" fill="rgba(233,196,106,0.05)" />
      <rect x="100" y="260" width="12" height="6" rx="1" strokeWidth="0.4" fill="rgba(233,196,106,0.05)" />
      <rect x="300" y="130" width="12" height="6" rx="1" strokeWidth="0.4" fill="rgba(233,196,106,0.05)" />
      
      {/* Capacitor symbols */}
      <line x1="160" y1="100" x2="160" y2="110" strokeWidth="0.5" />
      <line x1="165" y1="100" x2="165" y2="110" strokeWidth="0.5" />
      <line x1="240" y1="290" x2="240" y2="300" strokeWidth="0.5" />
      <line x1="245" y1="290" x2="245" y2="300" strokeWidth="0.5" />
    </g>

    {/* Technology Nodes - Plain Vector Icons integrated into circuit */}
    <g fill="#e9c46a" stroke="#e9c46a" strokeWidth="0.4">
      {/* Microchip icon */}
      <g transform="translate(50, 290)">
        <rect x="0" y="0" width="16" height="16" rx="1.5" />
        <circle cx="8" cy="8" r="2" />
        <line x1="4" y1="0" x2="4" y2="-3" strokeWidth="0.4" />
        <line x1="12" y1="0" x2="12" y2="-3" strokeWidth="0.4" />
        <line x1="4" y1="16" x2="4" y2="19" strokeWidth="0.4" />
        <line x1="12" y1="16" x2="12" y2="19" strokeWidth="0.4" />
        <line x1="0" y1="4" x2="-3" y2="4" strokeWidth="0.4" />
        <line x1="0" y1="12" x2="-3" y2="12" strokeWidth="0.4" />
        <line x1="16" y1="4" x2="19" y2="4" strokeWidth="0.4" />
        <line x1="16" y1="12" x2="19" y2="12" strokeWidth="0.4" />
      </g>
      
      {/* Database/Storage icon */}
      <g transform="translate(330, 290)">
        <ellipse cx="8" cy="3" rx="8" ry="3" />
        <path d="M 0 3 L 0 13 A 8 3 0 0 0 16 13 L 16 3" />
        <path d="M 0 8 A 8 3 0 0 0 16 8" />
      </g>
      
      {/* Cloud computing icon */}
      <g transform="translate(320, 100)">
        <path d="M 3 12 A 5 5 0 0 1 8 7 A 6 6 0 0 1 18 7 A 5 5 0 0 1 21 12 Z" />
      </g>
      
      {/* Antenna/WiFi icon */}
      <g transform="translate(60, 100)">
        <path d="M 4 8 A 6 6 0 0 1 12 8" strokeWidth="0.5" />
        <path d="M 1 5 A 9 9 0 0 1 15 5" strokeWidth="0.5" />
        <circle cx="8" cy="11" r="1.5" />
      </g>
    </g>
  </svg>

  {/* Floating Plain Vector Icons - Technology & Education Theme */}
  <div style={{
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    pointerEvents: 'none',
  }}>
    <style>{`
      @keyframes floatIcon1 {
        0%, 100% { transform: translate(0, 0) rotate(0deg); opacity: 0.3; }
        25% { transform: translate(10px, -15px) rotate(5deg); opacity: 0.6; }
        50% { transform: translate(-5px, -25px) rotate(-3deg); opacity: 0.4; }
        75% { transform: translate(8px, -10px) rotate(2deg); opacity: 0.5; }
      }
      @keyframes floatIcon2 {
        0%, 100% { transform: translate(0, 0) rotate(0deg); opacity: 0.25; }
        25% { transform: translate(-12px, -18px) rotate(-4deg); opacity: 0.55; }
        50% { transform: translate(8px, -28px) rotate(3deg); opacity: 0.4; }
        75% { transform: translate(-6px, -12px) rotate(-2deg); opacity: 0.5; }
      }
      @keyframes floatIcon3 {
        0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.3; }
        25% { transform: translate(15px, -12px) scale(1.1); opacity: 0.6; }
        50% { transform: translate(-8px, -22px) scale(0.95); opacity: 0.45; }
        75% { transform: translate(10px, -14px) scale(1.05); opacity: 0.55; }
      }
      @keyframes pulseGlow {
        0%, 100% { opacity: 0.15; transform: scale(1); }
        50% { opacity: 0.4; transform: scale(1.3); }
      }
      @keyframes blink {
        0%, 100% { opacity: 0.2; }
        50% { opacity: 0.8; }
      }
    `}</style>

    {/* Graduation Cap */}
    <div style={{
      position: 'absolute',
      top: '8%',
      left: '12%',
      animation: 'floatIcon1 5s ease-in-out infinite',
      opacity: 0.4,
    }}>
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#e9c46a" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    </div>

    {/* Books */}
    <div style={{
      position: 'absolute',
      bottom: '15%',
      left: '8%',
      animation: 'floatIcon2 6s ease-in-out infinite 1s',
      opacity: 0.35,
    }}>
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#e9c46a" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        <path d="M8 7h8" />
        <path d="M8 11h6" />
      </svg>
    </div>

    {/* Pen */}
    <div style={{
      position: 'absolute',
      top: '25%',
      right: '10%',
      animation: 'floatIcon3 4.5s ease-in-out infinite 0.5s',
      opacity: 0.45,
    }}>
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#e9c46a" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
      </svg>
    </div>

    {/* Laptop/Computer */}
    <div style={{
      position: 'absolute',
      bottom: '20%',
      right: '12%',
      animation: 'floatIcon1 5.5s ease-in-out infinite 2s',
      opacity: 0.3,
    }}>
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#e9c46a" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="4" width="16" height="12" rx="2" ry="2" />
        <path d="M2 20h20" />
        <path d="M10 16v4" />
        <path d="M14 16v4" />
      </svg>
    </div>

    {/* Light Bulb - Innovation */}
    <div style={{
      position: 'absolute',
      top: '50%',
      right: '18%',
      animation: 'floatIcon2 4s ease-in-out infinite 1.2s',
      opacity: 0.5,
    }}>
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#e9c46a" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9.5 2.5A5.5 5.5 0 0 1 15 8c0 1.5-.6 2.8-1.5 3.8A4 4 0 0 0 12 15v1" />
        <path d="M8 18h8" />
        <path d="M12 22v-3" />
        <path d="M10 8h4" />
      </svg>
    </div>

    {/* Database/Server Icon */}
    <div style={{
      position: 'absolute',
      bottom: '40%',
      right: '25%',
      animation: 'floatIcon3 6.5s ease-in-out infinite 0.3s',
      opacity: 0.35,
    }}>
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#e9c46a" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
        <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
      </svg>
    </div>

    {/* WiFi/Network Icon */}
    <div style={{
      position: 'absolute',
      top: '35%',
      left: '20%',
      animation: 'floatIcon1 4.8s ease-in-out infinite 1.8s',
      opacity: 0.4,
    }}>
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#e9c46a" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12.55a11 11 0 0 1 14.08 0" />
        <path d="M1.42 9a16 16 0 0 1 21.16 0" />
        <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
        <line x1="12" y1="20" x2="12.01" y2="20" />
      </svg>
    </div>

    {/* ID Card */}
    <div style={{
      position: 'absolute',
      top: '65%',
      left: '6%',
      animation: 'floatIcon2 5.8s ease-in-out infinite 0.8s',
      opacity: 0.4,
    }}>
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#e9c46a" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <circle cx="8" cy="11" r="2" />
        <path d="M12 15c0-2 1.5-3 4-3s4 1 4 3" />
      </svg>
    </div>

    {/* Central Pulse Node */}
    <div style={{
      position: 'absolute',
      top: '50%',
      left: '50%',
      width: '100px',
      height: '100px',
      marginLeft: '-50px',
      marginTop: '-50px',
      borderRadius: '50%',
      background: 'radial-gradient(circle, rgba(233,196,106,0.08) 0%, rgba(233,196,106,0.02) 70%)',
      animation: 'pulseGlow 2.5s ease-in-out infinite',
      pointerEvents: 'none',
    }} />

    {/* Blinking LED indicators */}
    <div style={{
      position: 'absolute',
      top: '15%',
      right: '8%',
      width: '6px',
      height: '6px',
      borderRadius: '50%',
      background: '#4ade80',
      animation: 'blink 1.5s ease-in-out infinite',
    }} />
    <div style={{
      position: 'absolute',
      bottom: '12%',
      left: '15%',
      width: '5px',
      height: '5px',
      borderRadius: '50%',
      background: '#e9c46a',
      animation: 'blink 2s ease-in-out infinite 0.5s',
    }} />
    <div style={{
      position: 'absolute',
      top: '30%',
      left: '30%',
      width: '4px',
      height: '4px',
      borderRadius: '50%',
      background: '#e9c46a',
      animation: 'blink 1.8s ease-in-out infinite 1s',
    }} />
  </div>
        {/* Top Row: Logo + Avatar */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 24,
          position: 'relative',
          zIndex: 2,
        }}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div style={{ 
              fontFamily: "'Syne', 'Sora', sans-serif", 
              fontSize: 22, 
              fontWeight: 700, 
              color: '#fff', 
              letterSpacing: -0.5,
              background: 'linear-gradient(135deg, #ffffff, #e9c46a)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              CPSU KonekTa
            </div>
            <div style={{
              fontSize: 10,
              color: 'rgba(233,196,106,0.7)',
              marginTop: 2,
              fontWeight: 500,
            }}>
              Smart Campus Ecosystem
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            onClick={handleProfileClick}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              cursor: 'pointer',
              background: 'rgba(255,255,255,0.1)',
              backdropFilter: 'blur(10px)',
              padding: '6px 12px 6px 16px',
              borderRadius: 60,
              border: '1px solid rgba(233,196,106,0.3)',
            }}
          >
            <div style={{ textAlign: 'right' }}>
              <div style={{
                fontSize: 13,
                fontWeight: 600,
                color: '#fff',
                lineHeight: 1.3,
              }}>
                {greeting},
              </div>
              <div style={{
                fontSize: 11,
                color: 'rgba(233,196,106,0.8)',
                fontWeight: 500,
              }}>
                {displayName}
              </div>
            </div>
            <div style={{
              width: 42,
              height: 42,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #e9c46a, #d4a837)',
              border: '2px solid rgba(255,255,255,0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
            }}>
              <span style={{ fontFamily: "'Syne', sans-serif", fontSize: 15, fontWeight: 700, color: '#1a3a1a' }}>
                {userInitials}
              </span>
            </div>
          </motion.div>
        </div>

        {/* Welcome Message - Simple centered tagline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{ 
            textAlign: 'center',
            marginBottom: 20, 
            position: 'relative', 
            zIndex: 2 
          }}
        >
          <div style={{
            fontSize: 24,
            fontWeight: 700,
            color: '#fff',
            fontFamily: "'Syne', sans-serif",
            letterSpacing: -0.5,
            lineHeight: 1.3,
          }}>
            Welcome to <span style={{ color: '#e9c46a' }}>KonekTa</span>
          </div>
          <div style={{
            fontSize: 13,
            fontWeight: 500,
            color: 'rgba(233,196,106,0.8)',
            marginTop: 6,
            letterSpacing: 0.3,
          }}>
            One Login. All Systems.
          </div>
        </motion.div>
      </div>

      {/* ===== Search Bar Only ===== */}
      <div style={{ padding: '0 16px', marginTop: -20, position: 'relative', zIndex: 10 }}>
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.4 }}
          style={{
            background: 'rgba(255,255,255,0.96)',
            backdropFilter: 'blur(20px)',
            borderRadius: 28,
            padding: '6px 18px',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            boxShadow: '0 8px 24px rgba(0,0,0,0.08), 0 0 0 1px rgba(233,196,106,0.1)',
          }}
        >
          <span style={{ fontSize: 18, color: '#8a8f78' }}>🔍</span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search systems here..."
            style={{
              flex: 1,
              border: 'none',
              outline: 'none',
              fontFamily: "'Inter', sans-serif",
              fontSize: 15,
              fontWeight: 500,
              color: '#1a2010',
              background: 'transparent',
              padding: '14px 0',
            }}
          />
          {searchQuery && (
            <span
              onClick={() => setSearchQuery('')}
              style={{
                fontSize: 16,
                color: '#8a8f78',
                cursor: 'pointer',
                padding: '8px',
              }}
            >
              ✕
            </span>
          )}
        </motion.div>
      </div>

      {/* ===== SCROLLABLE BODY ===== */}
      <div style={{
        flex: 1,
        padding: '24px 16px 90px',
        overflowY: 'auto',
        WebkitOverflowScrolling: 'touch',
      }}>
        {/* Section: My Systems */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 20 }}></span>
            <span style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: 16,
              fontWeight: 700,
              color: '#1a2e1a',
              letterSpacing: -0.3,
            }}>Smart Systems</span>
          </div>
          <motion.span
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => router.push('/systems')}
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: '#e9c46a',
              background: '#fef8e7',
              padding: '6px 14px',
              borderRadius: 40,
              cursor: 'pointer',
            }}
          >
            See all →
          </motion.span>
        </div>

        {/* 2-Column System Grid with Glassmorphism Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: 14,
          marginBottom: 32,
        }}>
          <AnimatePresence>
            {filteredSystems.slice(0, 6).map((sys, idx) => (
              <motion.div
                key={sys.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleSystemAccess(sys.id, sys.url || '')}
                style={{
                  background: 'rgba(255,255,255,0.9)',
                  backdropFilter: 'blur(12px)',
                  borderRadius: 24,
                  padding: '16px 14px',
                  cursor: 'pointer',
                  position: 'relative',
                  boxShadow: '0 4px 16px rgba(0,0,0,0.04), 0 2px 2px rgba(0,0,0,0.02)',
                  border: '1px solid rgba(233,196,106,0.15)',
                  transition: 'all 0.2s ease',
                }}
              >
               

                {/* Icon + Toggle Switch */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                  <div style={{
                    width: 44,
                    height: 44,
                    borderRadius: 18,
                    background: `${sys.color}12`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 22,
                  }}>
                    {sys.icon}
                  </div>
                  {/* Toggle Switch Indicator */}
                  <div style={{
                    width: 44,
                    height: 24,
                    background: 'linear-gradient(135deg, #e9c46a, #d4a837)',
                    borderRadius: 30,
                    display: 'flex',
                    alignItems: 'center',
                    padding: '2px',
                    boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.1), 0 1px 2px rgba(255,255,255,0.5)',
                  }}>
                    <div style={{
                      width: 20,
                      height: 20,
                      background: '#fff',
                      borderRadius: '50%',
                      transform: 'translateX(20px)',
                      boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
                    }} />
                  </div>
                </div>

                {/* Title + Description */}
                <div style={{ marginBottom: 10 }}>
                  <div style={{
                    fontSize: 15,
                    fontWeight: 700,
                    color: '#1a2e1a',
                    fontFamily: "'Syne', sans-serif",
                    marginBottom: 3,
                  }}>
                    {sys.name}
                  </div>
                  <div style={{
                    fontSize: 11,
                    color: '#8a8f78',
                    lineHeight: 1.3,
                  }}>
                    {sys.desc}
                  </div>
                </div>

                {/* Role Badge + Live Indicator */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{
                    fontSize: 10,
                    fontWeight: 600,
                    padding: '4px 10px',
                    borderRadius: 20,
                    background: `${sys.color}10`,
                    color: sys.color,
                  }}>
                    {sys.role}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    <div style={{
                      width: 6,
                      height: 6,
                      borderRadius: '50%',
                      background: '#4ade80',
                      boxShadow: '0 0 6px #4ade80',
                    }} />
                    <span style={{ fontSize: 9, color: '#9aa693' }}>Active</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Section: Announcements */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
          <span style={{ fontSize: 20 }}></span>
          <span style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: 16,
            fontWeight: 700,
            color: '#1a2e1a',
            letterSpacing: -0.3,
          }}>Announcements</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 32 }}>
          {announcements.map((ann, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              whileHover={{ y: -2 }}
              style={{
                background: 'rgba(255,255,255,0.85)',
                backdropFilter: 'blur(12px)',
                borderRadius: 24,
                padding: 16,
                boxShadow: '0 4px 16px rgba(0,0,0,0.04)',
                border: '1px solid rgba(233,196,106,0.12)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 14 }}>📅</span>
                  <span style={{ fontSize: 11, fontWeight: 500, color: '#6c7570' }}>{ann.date}</span>
                </div>
                <span style={{
                  fontSize: 10,
                  fontWeight: 700,
                  padding: '4px 12px',
                  borderRadius: 30,
                  background: ann.tagBg,
                  color: ann.tagColor,
                }}>
                  {ann.tag}
                </span>
              </div>
              <div style={{
                fontSize: 15,
                fontWeight: 700,
                color: '#1a2e1a',
                marginBottom: 6,
              }}>
                {ann.title}
              </div>
              <p style={{
                fontSize: 12,
                color: '#8a8f78',
                lineHeight: 1.4,
              }}>
                {ann.body}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Section: Recent Activity */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
          <span style={{ fontSize: 20 }}></span>
          <span style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: 16,
            fontWeight: 700,
            color: '#1a2e1a',
            letterSpacing: -0.3,
          }}>Recent Activity</span>
        </div>

        <div style={{
          background: 'rgba(255,255,255,0.85)',
          backdropFilter: 'blur(12px)',
          borderRadius: 24,
          overflow: 'hidden',
          border: '1px solid rgba(233,196,106,0.12)',
          boxShadow: '0 4px 16px rgba(0,0,0,0.04)',
        }}>
          {activities.map((act, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 + i * 0.1 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                padding: '14px 16px',
                borderBottom: i < activities.length - 1 ? '1px solid rgba(0,0,0,0.05)' : 'none',
              }}
            >
              <div style={{
                width: 40,
                height: 40,
                borderRadius: 16,
                background: `${act.color}12`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 18,
              }}>
                {act.icon}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#1a2e1a', marginBottom: 2 }}>
                  {act.title}
                </div>
                <div style={{ fontSize: 11, color: '#9aa693' }}>
                  {act.sub}
                </div>
              </div>
              <div style={{ fontSize: 10, fontWeight: 500, color: '#b8b9a8' }}>
                {act.time}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ===== BOTTOM NAVIGATION BAR with Simple Vector Style Icons ===== */}
      <div style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        background: 'rgba(255,255,255,0.96)',
        backdropFilter: 'blur(20px)',
        borderTop: '0.5px solid rgba(0,0,0,0.05)',
        display: 'flex',
        justifyContent: 'space-around',
        padding: '10px 20px 24px',
        zIndex: 100,
      }}>
        {[
          { icon: '⌂', label: 'Home', path: '/dashboard', active: true },
          { icon: '⊞', label: 'Systems', path: '/systems', active: false },
          { icon: '◎', label: 'Notif', path: '/activity', active: false },
          { icon: '▯', label: 'Docs', path: '/documents', active: false },
          { icon: '◒', label: 'Account', path: '/profile', active: false },
        ].map((tab, i) => (
          <motion.div
            key={i}
            whileTap={{ scale: 0.9 }}
            onClick={() => router.push(tab.path)}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 4,
              cursor: 'pointer',
            }}
          >
            <span style={{ 
              fontSize: 22, 
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              color: '#6c7570',
            }}>
              {tab.icon}
            </span>
            <span style={{
              fontSize: 10,
              fontWeight: 600,
              color: '#6c7570',
              letterSpacing: 0.3,
            }}>
              {tab.label}
            </span>
            {tab.active && (
              <motion.div
                layoutId="activeTab"
                style={{
                  width: 4,
                  height: 4,
                  borderRadius: 2,
                  background: '#6c7570',
                  marginTop: 2,
                }}
              />
            )}
          </motion.div>
        ))}
      </div>
    </div>
  )
}