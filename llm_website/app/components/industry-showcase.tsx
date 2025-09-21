
'use client'

import { motion } from 'framer-motion'
import { DollarSign, TrendingUp, Users } from 'lucide-react'

interface Industry {
  name: string
  description: string
  examples: string[]
  growth: string
  investment: string
}

interface IndustryShowcaseProps {
  industries: Industry[]
}

export function IndustryShowcase({ industries }: IndustryShowcaseProps) {
  return (
    <div className="grid md:grid-cols-2 gap-8">
      {industries?.map((industry, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1, duration: 0.6 }}
          className="bg-white rounded-xl p-6 shadow-lg border border-gray-200"
        >
          <div className="flex items-start justify-between mb-4">
            <h3 className="text-xl font-bold text-gray-900">{industry.name}</h3>
            <div className="flex space-x-4 text-sm">
              <div className="text-center">
                <TrendingUp className="h-4 w-4 text-green-600 mx-auto mb-1" />
                <div className="text-green-600 font-semibold">{industry.growth}</div>
              </div>
              <div className="text-center">
                <DollarSign className="h-4 w-4 text-blue-600 mx-auto mb-1" />
                <div className="text-blue-600 font-semibold">{industry.investment}</div>
              </div>
            </div>
          </div>
          
          <p className="text-gray-600 text-sm mb-4">{industry.description}</p>
          
          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-2">Use Cases</h4>
            <div className="grid grid-cols-2 gap-2">
              {industry.examples?.map((example, idx) => (
                <div key={idx} className="bg-gray-50 rounded-lg px-3 py-2">
                  <span className="text-xs text-gray-700">{example}</span>
                </div>
              )) ?? []}
            </div>
          </div>
        </motion.div>
      )) ?? []}
    </div>
  )
}
