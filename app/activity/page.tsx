// app/activity/page.tsx
'use client'

import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { Clock, ArrowUpRight, Filter } from 'lucide-react'
import { useAuthStore } from '@/store/authStore'
import BottomNav from '@/components/ui/BottomNav'

export default function ActivityPage() {
  const router = useRouter()
  const { isAuthenticated } = useAuthStore()

  if (!isAuthenticated) {
    router.push('/auth/login')
    return null
  }

  const activities = [
    { 
      action: 'Logged into Student Portal', 
      system: 'Student Portal',
      time: '2 minutes ago', 
      icon: '📚',
      type: 'login'
    },
    { 
      action: 'Downloaded research paper', 
      system: 'Library System',
      time: '1 hour ago', 
      icon: '📖',
      type: 'download'
    },
    { 
      action: 'Submitted assignment', 
      system: 'Learning Management',
      time: '3 hours ago', 
      icon: '💻',
      type: 'submit'
    },
    { 
      action: 'Paid tuition fee', 
      system: 'Payment Hub',
      time: 'Yesterday', 
      icon: '💳',
      type: 'payment'
    },
    { 
      action: 'Updated profile', 
      system: 'CPSU KonekTa',
      time: '2 days ago', 
      icon: '👤',
      type: 'update'
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-br from-cpsu-maroon to-cpsu-maroon-dark pt-12 pb-6 px-6">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={() => router.back()} className="text-white/80 text-xl">
            ←
          </button>
          <h1 className="text-xl font-bold text-white">Activity Log</h1>
        </div>
        <p className="text-cpsu-gold/60 text-sm ml-11">Your recent login activity across systems</p>
      </div>

      {/* Filter */}
      <div className="px-6 mt-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {['All', 'Login', 'Download', 'Submit', 'Payment'].map((filter) => (
            <button
              key={filter}
              className="px-4 py-2 bg-white rounded-full text-sm font-medium text-gray-600 
                       border border-gray-200 whitespace-nowrap hover:bg-gray-50"
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Activity List */}
      <div className="px-6 mt-4 space-y-3">
        {activities.map((activity, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className="bg-white p-4 rounded-2xl shadow-sm flex items-center gap-4"
          >
            {/* Icon */}
            <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
              {activity.icon}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900">{activity.action}</p>
              <p className="text-xs text-gray-500">{activity.system}</p>
              <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
            </div>

            {/* Arrow */}
            <ArrowUpRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
          </motion.div>
        ))}
      </div>

      <BottomNav />
    </div>
  )
}