
'use client'

import { motion } from 'framer-motion'
import { TrendingUp, Clock, Zap } from 'lucide-react'

interface FuturePredictionProps {
  timeframe: string
  prediction: string
  description: string
  probability: number
  impact: string
}

export function FuturePrediction({ timeframe, prediction, description, probability, impact }: FuturePredictionProps) {
  const getImpactColor = (impact: string) => {
    const colors = {
      'Revolutionary': 'text-purple-600 bg-purple-50 border-purple-200',
      'Transformative': 'text-blue-600 bg-blue-50 border-blue-200',
      'Significant': 'text-green-600 bg-green-50 border-green-200'
    }
    return colors[impact as keyof typeof colors] || colors.Significant
  }

  const getImpactIcon = (impact: string) => {
    return impact === 'Revolutionary' ? <Zap className="h-4 w-4" /> : <TrendingUp className="h-4 w-4" />
  }

  return (
    <motion.div
      whileHover={{ scale: 1.01, y: -2 }}
      className="bg-white rounded-xl p-6 shadow-lg border border-gray-200"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <Clock className="h-5 w-5 text-slate-600" />
          <span className="text-sm font-semibold text-slate-600">{timeframe}</span>
        </div>
        <div className="flex items-center space-x-4">
          <div className={`flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-medium border ${getImpactColor(impact)}`}>
            {getImpactIcon(impact)}
            <span>{impact}</span>
          </div>
        </div>
      </div>

      <h3 className="text-xl font-bold text-gray-900 mb-3">{prediction}</h3>
      <p className="text-gray-700 text-sm leading-relaxed mb-4">{description}</p>

      {/* Probability bar */}
      <div className="mb-2">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-700">Probability</span>
          <span className="text-sm font-bold text-gray-900">{probability}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${probability}%` }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className={`h-2 rounded-full ${probability >= 80 ? 'bg-green-500' : probability >= 60 ? 'bg-yellow-500' : 'bg-red-500'}`}
          />
        </div>
      </div>
    </motion.div>
  )
}
