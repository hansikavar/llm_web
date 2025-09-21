
'use client'

import { motion } from 'framer-motion'
import { AlertTriangle, Shield, CheckCircle } from 'lucide-react'

interface EthicsCardProps {
  title: string
  description: string
  examples: string[]
  solutions: string[]
  severity: string
  color: string
}

export function EthicsCard({ title, description, examples, solutions, severity, color }: EthicsCardProps) {
  const getSeverityIcon = (severity: string) => {
    return severity === 'High' ? <AlertTriangle className="h-5 w-5" /> : <Shield className="h-5 w-5" />
  }

  const getSeverityColor = (severity: string) => {
    return severity === 'High' ? 'text-red-600 bg-red-50 border-red-200' : 'text-orange-600 bg-orange-50 border-orange-200'
  }

  return (
    <motion.div
      whileHover={{ y: -3, scale: 1.01 }}
      className="bg-white rounded-xl p-6 shadow-lg border border-gray-200"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-xl font-bold text-gray-900">{title}</h3>
        <div className={`flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-medium border ${getSeverityColor(severity)}`}>
          {getSeverityIcon(severity)}
          <span>{severity}</span>
        </div>
      </div>

      {/* Description */}
      <p className="text-gray-700 text-sm mb-4 leading-relaxed">{description}</p>

      {/* Examples */}
      <div className="mb-4">
        <h4 className="text-sm font-semibold text-gray-900 mb-2 flex items-center">
          <AlertTriangle className="h-4 w-4 text-amber-500 mr-2" />
          Examples
        </h4>
        <ul className="space-y-1">
          {examples?.map((example, index) => (
            <li key={index} className="text-xs text-gray-600 flex items-start">
              <span className="w-1 h-1 bg-amber-500 rounded-full mt-2 mr-2 flex-shrink-0" />
              {example}
            </li>
          )) ?? []}
        </ul>
      </div>

      {/* Solutions */}
      <div>
        <h4 className="text-sm font-semibold text-gray-900 mb-2 flex items-center">
          <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
          Solutions
        </h4>
        <ul className="space-y-1">
          {solutions?.map((solution, index) => (
            <li key={index} className="text-xs text-gray-600 flex items-start">
              <span className="w-1 h-1 bg-green-500 rounded-full mt-2 mr-2 flex-shrink-0" />
              {solution}
            </li>
          )) ?? []}
        </ul>
      </div>
    </motion.div>
  )
}
