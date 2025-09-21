
'use client'

import { motion } from 'framer-motion'
import { TrendingUp } from 'lucide-react'

interface ApplicationCardProps {
  category: string
  title: string
  description: string
  companies: string[]
  impact: string
  icon: string
  color: string
}

export function ApplicationCard({ category, title, description, companies, impact, icon, color }: ApplicationCardProps) {
  const getColorClasses = (color: string) => {
    const colors = {
      red: 'border-red-200 bg-red-50',
      blue: 'border-blue-200 bg-blue-50',
      green: 'border-green-200 bg-green-50',
      yellow: 'border-yellow-200 bg-yellow-50',
      purple: 'border-purple-200 bg-purple-50',
      pink: 'border-pink-200 bg-pink-50'
    }
    return colors[color as keyof typeof colors] || colors.blue
  }

  const getBadgeColor = (color: string) => {
    const colors = {
      red: 'bg-red-100 text-red-800',
      blue: 'bg-blue-100 text-blue-800',
      green: 'bg-green-100 text-green-800',
      yellow: 'bg-yellow-100 text-yellow-800',
      purple: 'bg-purple-100 text-purple-800',
      pink: 'bg-pink-100 text-pink-800'
    }
    return colors[color as keyof typeof colors] || colors.blue
  }

  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      className={`bg-white rounded-xl p-6 shadow-lg border-2 ${getColorClasses(color)}`}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="text-3xl">{icon}</div>
          <div>
            <div className={`px-2 py-1 rounded-full text-xs font-medium mb-2 ${getBadgeColor(color)}`}>
              {category}
            </div>
            <h3 className="text-lg font-bold text-gray-900">{title}</h3>
          </div>
        </div>
      </div>

      {/* Description */}
      <p className="text-gray-700 text-sm mb-4 leading-relaxed">{description}</p>

      {/* Companies */}
      <div className="mb-4">
        <h4 className="text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide">Key Players</h4>
        <div className="flex flex-wrap gap-1">
          {companies?.slice(0, 3)?.map((company, index) => (
            <span 
              key={index} 
              className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs"
            >
              {company}
            </span>
          )) ?? []}
        </div>
      </div>

      {/* Impact */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-200">
        <span className="text-xs text-gray-600 flex items-center">
          <TrendingUp className="h-3 w-3 mr-1" />
          Impact
        </span>
        <span className={`text-sm font-bold ${color === 'red' ? 'text-red-600' : color === 'blue' ? 'text-blue-600' : color === 'green' ? 'text-green-600' : color === 'yellow' ? 'text-yellow-600' : color === 'purple' ? 'text-purple-600' : 'text-pink-600'}`}>
          {impact}
        </span>
      </div>
    </motion.div>
  )
}
