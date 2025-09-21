
'use client'

import { motion } from 'framer-motion'
import { CheckCircle, Clock, Zap } from 'lucide-react'

interface ModelCardProps {
  name: string
  company: string
  description: string
  parameters: string
  strengths: string[]
  pricing: string
  status: string
  color: string
}

export function ModelCard({ name, company, description, parameters, strengths, pricing, status, color }: ModelCardProps) {
  const getColorClasses = (color: string) => {
    const colors = {
      green: 'border-green-200 bg-green-50',
      orange: 'border-orange-200 bg-orange-50', 
      blue: 'border-blue-200 bg-blue-50',
      purple: 'border-purple-200 bg-purple-50'
    }
    return colors[color as keyof typeof colors] || colors.blue
  }

  const getBadgeColor = (color: string) => {
    const colors = {
      green: 'bg-green-100 text-green-800',
      orange: 'bg-orange-100 text-orange-800',
      blue: 'bg-blue-100 text-blue-800', 
      purple: 'bg-purple-100 text-purple-800'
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
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-1">{name}</h3>
          <p className="text-sm text-gray-600">{company}</p>
        </div>
        <div className={`px-2 py-1 rounded-full text-xs font-medium ${getBadgeColor(color)}`}>
          {status}
        </div>
      </div>

      {/* Description */}
      <p className="text-gray-700 text-sm mb-4 leading-relaxed">{description}</p>

      {/* Parameters */}
      <div className="bg-gray-50 rounded-lg p-3 mb-4">
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-600">Parameters</span>
          <span className="text-sm font-semibold text-gray-900">{parameters}</span>
        </div>
      </div>

      {/* Strengths */}
      <div className="mb-4">
        <h4 className="text-sm font-semibold text-gray-900 mb-2">Key Strengths</h4>
        <div className="flex flex-wrap gap-1">
          {strengths?.map((strength, index) => (
            <span 
              key={index} 
              className={`px-2 py-1 rounded-full text-xs font-medium ${getBadgeColor(color)}`}
            >
              {strength}
            </span>
          )) ?? []}
        </div>
      </div>

      {/* Pricing */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-200">
        <span className="text-sm text-gray-600">Pricing</span>
        <span className="text-lg font-bold text-gray-900">{pricing}</span>
      </div>
    </motion.div>
  )
}
