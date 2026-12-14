// components/ui/BottomNav.tsx
'use client'

import { Home, Grid, Clock, User } from 'lucide-react'
import { usePathname, useRouter } from 'next/navigation'
import { motion } from 'framer-motion'

const navItems = [
  { path: '/dashboard', icon: Home, label: 'Home' },
  { path: '/systems', icon: Grid, label: 'Systems' },
  { path: '/activity', icon: Clock, label: 'Activity' },
  { path: '/profile', icon: User, label: 'Profile' },
]

export default function BottomNav() {
  const pathname = usePathname()
  const router = useRouter()

  return (
    <nav className="bottom-nav">
      {navItems.map((item) => {
        const isActive = pathname === item.path
        const Icon = item.icon

        return (
          <motion.button
            key={item.path}
            onClick={() => router.push(item.path)}
            className={`nav-item ${isActive ? 'nav-item-active' : 'nav-item-inactive'}`}
            whileTap={{ scale: 0.9 }}
          >
            <div className="relative">
              <Icon className="w-6 h-6" />
              {isActive && (
                <motion.div
                  className="absolute -top-1 -right-1 w-2 h-2 bg-cpsu-gold rounded-full"
                  layoutId="navIndicator"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
            </div>
            <span className="text-xs font-medium">{item.label}</span>
          </motion.button>
        )
      })}
    </nav>
  )
}