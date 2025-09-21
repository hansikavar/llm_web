
'use client'

import { motion } from 'framer-motion'

interface TimelineEvent {
  year: string
  event: string
  description: string
}

interface TimelineSectionProps {
  events: TimelineEvent[]
}

export function TimelineSection({ events }: TimelineSectionProps) {
  return (
    <div className="relative">
      {/* Timeline line */}
      <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-purple-500" />
      
      <div className="space-y-8">
        {events?.map((event, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            className="relative flex items-start space-x-6"
          >
            {/* Timeline dot */}
            <div className="flex-shrink-0 w-4 h-4 bg-blue-500 rounded-full border-4 border-white shadow-lg mt-1" />
            
            {/* Content */}
            <div className="flex-1 bg-white rounded-xl p-6 shadow-lg border border-gray-200">
              <div className="flex items-center space-x-3 mb-2">
                <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm font-semibold rounded-full">
                  {event.year}
                </span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{event.event}</h3>
              <p className="text-gray-600">{event.description}</p>
            </div>
          </motion.div>
        )) ?? []}
      </div>
    </div>
  )
}
