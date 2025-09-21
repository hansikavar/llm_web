
'use client'

import { motion } from 'framer-motion'

interface ProcessStepProps {
  step: number
  title: string
  description: string
  detail: string
  icon: string
}

export function ProcessStep({ step, title, description, detail, icon }: ProcessStepProps) {
  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      className="relative bg-white rounded-xl p-6 shadow-lg border border-gray-200 text-center"
    >
      {/* Step number */}
      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
        <div className="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
          {step}
        </div>
      </div>
      
      {/* Icon */}
      <div className="text-4xl mb-4 mt-2">{icon}</div>
      
      {/* Content */}
      <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
      <p className="text-purple-600 font-medium mb-3 text-sm">{description}</p>
      <p className="text-gray-600 text-xs leading-relaxed">{detail}</p>
    </motion.div>
  )
}
