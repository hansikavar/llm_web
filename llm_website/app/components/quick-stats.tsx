
'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

export function QuickStats() {
  const [counts, setCounts] = useState({
    models: 0,
    users: 0,
    companies: 0,
    investment: 0
  })

  const finalCounts = {
    models: 580,
    users: 180,
    companies: 73,
    investment: 52
  }

  useEffect(() => {
    const duration = 2000 // 2 seconds
    const steps = 60
    const stepDuration = duration / steps

    let currentStep = 0
    const timer = setInterval(() => {
      currentStep++
      const progress = currentStep / steps

      setCounts({
        models: Math.floor(finalCounts.models * progress),
        users: Math.floor(finalCounts.users * progress),
        companies: Math.floor(finalCounts.companies * progress),
        investment: Math.floor(finalCounts.investment * progress)
      })

      if (currentStep >= steps) {
        setCounts(finalCounts)
        clearInterval(timer)
      }
    }, stepDuration)

    return () => clearInterval(timer)
  }, [])

  const stats = [
    {
      number: `${counts.models}+`,
      label: "Available Models",
      description: "AI models accessible worldwide",
      icon: "🤖"
    },
    {
      number: `${counts.users}M`,
      label: "Daily Users",
      description: "People using AI tools daily",
      icon: "👥"
    },
    {
      number: `${counts.companies}%`,
      label: "Enterprise Adoption", 
      description: "Companies using AI systems",
      icon: "🏢"
    },
    {
      number: `$${counts.investment}B`,
      label: "Market Size 2025",
      description: "Global AI market value",
      icon: "📈"
    }
  ]

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            AI is Transforming Our World
          </h2>
          <p className="text-lg text-gray-600">
            The numbers speak for themselves - AI is not just the future, it's happening now
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats?.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="text-center bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-8 shadow-lg border border-gray-200"
            >
              <div className="text-4xl mb-4">{stat.icon}</div>
              <motion.div
                initial={{ scale: 0.5 }}
                animate={{ scale: 1 }}
                transition={{ delay: index * 0.1 + 0.2, duration: 0.5 }}
                className="text-3xl font-bold text-blue-600 mb-2"
              >
                {stat.number}
              </motion.div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{stat.label}</h3>
              <p className="text-sm text-gray-600">{stat.description}</p>
            </motion.div>
          )) ?? []}
        </div>
      </div>
    </section>
  )
}
