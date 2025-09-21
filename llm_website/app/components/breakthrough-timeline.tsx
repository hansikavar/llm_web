
'use client'

import { motion } from 'framer-motion'

interface TimelineEvent {
  year: string
  event: string
  description: string
  impact: string
}

interface BreakthroughTimelineProps {
  events: TimelineEvent[]
}

export function BreakthroughTimeline({ events }: BreakthroughTimelineProps) {
  return (
    <div className="relative">
      {/* Timeline line */}
      <div className="absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-indigo-500 to-purple-500" />
      
      <div className="space-y-12">
        {events?.map((event, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2, duration: 0.6 }}
            className={`relative flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
          >
            {/* Timeline dot */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-indigo-500 rounded-full border-4 border-white shadow-lg z-10" />
            
            {/* Content */}
            <div className={`w-5/12 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
              <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
                <div className="mb-2">
                  <span className="px-3 py-1 bg-indigo-100 text-indigo-700 text-sm font-semibold rounded-full">
                    {event.year}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{event.event}</h3>
                <p className="text-gray-600 text-sm mb-3">{event.description}</p>
                <div className="text-xs text-indigo-600 font-medium">
                  Impact: {event.impact}
                </div>
              </div>
            </div>
            
            {/* Spacer for the other side */}
            <div className="w-5/12" />
          </motion.div>
        )) ?? []}
      </div>
    </div>
  )
}
