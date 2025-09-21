
'use client'

import { motion } from 'framer-motion'
import { Eye, Users, Shield, Lock } from 'lucide-react'

interface Guideline {
  principle: string
  description: string
  implementation: string[]
}

interface EthicalFrameworkProps {
  guidelines: Guideline[]
}

export function EthicalFramework({ guidelines }: EthicalFrameworkProps) {
  const getIcon = (principle: string) => {
    const icons = {
      'Transparency': <Eye className="h-6 w-6" />,
      'Accountability': <Users className="h-6 w-6" />,
      'Fairness': <Shield className="h-6 w-6" />,
      'Privacy': <Lock className="h-6 w-6" />
    }
    return icons[principle as keyof typeof icons] || <Shield className="h-6 w-6" />
  }

  const getColor = (index: number) => {
    const colors = [
      'text-blue-600 bg-blue-50 border-blue-200',
      'text-green-600 bg-green-50 border-green-200', 
      'text-purple-600 bg-purple-50 border-purple-200',
      'text-orange-600 bg-orange-50 border-orange-200'
    ]
    return colors[index % colors.length]
  }

  return (
    <div className="grid md:grid-cols-2 gap-8">
      {guidelines?.map((guideline, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1, duration: 0.6 }}
          className={`bg-white rounded-xl p-6 shadow-lg border-2 ${getColor(index)}`}
        >
          <div className="flex items-center space-x-4 mb-4">
            <div className={`p-3 rounded-lg ${getColor(index)}`}>
              {getIcon(guideline.principle)}
            </div>
            <h3 className="text-xl font-bold text-gray-900">{guideline.principle}</h3>
          </div>

          <p className="text-gray-700 text-sm mb-4 leading-relaxed">{guideline.description}</p>

          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-2">Implementation</h4>
            <ul className="space-y-2">
              {guideline.implementation?.map((item, idx) => (
                <li key={idx} className="text-xs text-gray-600 flex items-start">
                  <span className="w-1 h-1 bg-gray-400 rounded-full mt-2 mr-3 flex-shrink-0" />
                  {item}
                </li>
              )) ?? []}
            </ul>
          </div>
        </motion.div>
      )) ?? []}
    </div>
  )
}
