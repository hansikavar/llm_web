
'use client'

import { motion } from 'framer-motion'

interface DefinitionCardProps {
  term: string
  definition: string
  icon: string
}

export function DefinitionCard({ term, definition, icon }: DefinitionCardProps) {
  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      className="bg-white rounded-xl p-6 shadow-lg border border-gray-200 text-center"
    >
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-lg font-bold text-gray-900 mb-3">{term}</h3>
      <p className="text-gray-600 text-sm leading-relaxed">{definition}</p>
    </motion.div>
  )
}
