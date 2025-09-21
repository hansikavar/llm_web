
'use client'

import { motion } from 'framer-motion'
import { Calendar, AlertCircle, TrendingUp, Zap } from 'lucide-react'

interface NewsCardProps {
  date: string
  title: string
  description: string
  category: string
  impact: string
  source: string
}

export function NewsCard({ date, title, description, category, impact, source }: NewsCardProps) {
  const getCategoryIcon = (category: string) => {
    const icons = {
      'Breakthrough': <Zap className="h-4 w-4" />,
      'Open Source': <TrendingUp className="h-4 w-4" />,
      'Technology': <AlertCircle className="h-4 w-4" />,
      'Applications': <TrendingUp className="h-4 w-4" />
    }
    return icons[category as keyof typeof icons] || <AlertCircle className="h-4 w-4" />
  }

  const getCategoryColor = (category: string) => {
    const colors = {
      'Breakthrough': 'bg-purple-100 text-purple-800',
      'Open Source': 'bg-green-100 text-green-800',
      'Technology': 'bg-blue-100 text-blue-800',
      'Applications': 'bg-orange-100 text-orange-800'
    }
    return colors[category as keyof typeof colors] || colors.Technology
  }

  const getImpactColor = (impact: string) => {
    const colors = {
      'High': 'text-red-600',
      'Medium': 'text-orange-600',
      'Low': 'text-green-600'
    }
    return colors[impact as keyof typeof colors] || colors.Medium
  }

  return (
    <motion.div
      whileHover={{ y: -3, scale: 1.01 }}
      className="bg-white rounded-xl p-6 shadow-lg border border-gray-200"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(category)}`}>
          {getCategoryIcon(category)}
          <span>{category}</span>
        </div>
        <div className="flex items-center text-xs text-gray-500">
          <Calendar className="h-3 w-3 mr-1" />
          {date}
        </div>
      </div>

      {/* Content */}
      <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 text-sm mb-4 leading-relaxed">{description}</p>

      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-gray-200">
        <span className="text-xs text-gray-500">Source: {source}</span>
        <div className="flex items-center space-x-2">
          <span className="text-xs text-gray-600">Impact:</span>
          <span className={`text-xs font-semibold ${getImpactColor(impact)}`}>{impact}</span>
        </div>
      </div>
    </motion.div>
  )
}
