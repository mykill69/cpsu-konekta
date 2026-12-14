// components/ui/SystemCard.tsx
'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Lock } from 'lucide-react'
import { useRouter } from 'next/navigation'

interface SystemCardProps {
  id: string
  name: string
  description: string
  icon: string
  color: string
  hasAccess: boolean
  status: 'connected' | 'disconnected'
}

export default function SystemCard({ 
  id, name, description, icon, color, hasAccess, status 
}: SystemCardProps) {
  const router = useRouter()

  const handleClick = () => {
    if (hasAccess) {
      router.push(`/systems/${id}`)
    }
  }

  return (
    <motion.div
      className={`system-card ${!hasAccess ? 'opacity-60' : ''}`}
      style={{ '--card-color': color } as any}
      whileHover={hasAccess ? { scale: 1.02 } : {}}
      whileTap={hasAccess ? { scale: 0.98 } : {}}
      onClick={handleClick}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      {/* Color bar at top */}
      <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl" style={{ backgroundColor: color }} />
      
      <div className="flex items-start gap-4 mt-1">
        {/* Icon */}
        <div 
          className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: `${color}15` }}
        >
          <span className="text-2xl">{icon}</span>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold text-gray-900 truncate">{name}</h3>
            {!hasAccess && (
              <Lock className="w-4 h-4 text-gray-400 flex-shrink-0" />
            )}
          </div>
          <p className="text-sm text-gray-500 mb-2">{description}</p>
          
          {/* Status Badge */}
          <div className="flex items-center gap-2">
            <span 
              className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium
                ${status === 'connected' ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-600'}`}
            >
              <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
                status === 'connected' ? 'bg-green-500' : 'bg-gray-400'
              }`} />
              {status === 'connected' ? 'Connected' : 'No Access'}
            </span>
          </div>
        </div>

        {/* Arrow */}
        {hasAccess && (
          <ArrowRight className="w-5 h-5 text-gray-400 flex-shrink-0 mt-3" />
        )}
      </div>
    </motion.div>
  )
}