
'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { BookOpen, Cpu, Zap, Building, Newspaper, Scale } from 'lucide-react'

export function FeaturesOverview() {
  const features = [
    {
      icon: <BookOpen className="h-8 w-8" />,
      title: "Learn the Basics",
      description: "Understand what Large Language Models are and how they evolved",
      href: "/what-are-llms",
      color: "blue"
    },
    {
      icon: <Cpu className="h-8 w-8" />,
      title: "Technical Deep Dive", 
      description: "Explore how transformers and attention mechanisms work",
      href: "/how-they-work",
      color: "purple"
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Popular Models",
      description: "Compare GPT, Claude, Gemini, and other leading AI systems",
      href: "/popular-models", 
      color: "green"
    },
    {
      icon: <Building className="h-8 w-8" />,
      title: "Real Applications",
      description: "Discover how industries are using AI to transform their work",
      href: "/applications",
      color: "orange"
    },
    {
      icon: <Newspaper className="h-8 w-8" />,
      title: "Latest Developments", 
      description: "Stay updated on breakthrough research and new model releases",
      href: "/latest-developments",
      color: "indigo"
    },
    {
      icon: <Scale className="h-8 w-8" />,
      title: "Future & Ethics",
      description: "Explore the implications and responsibilities of AI advancement",
      href: "/future-ethics",
      color: "slate"
    }
  ]

  const getColorClasses = (color: string) => {
    const colors = {
      blue: 'bg-blue-50 text-blue-600 hover:bg-blue-100 border-blue-200',
      purple: 'bg-purple-50 text-purple-600 hover:bg-purple-100 border-purple-200',
      green: 'bg-green-50 text-green-600 hover:bg-green-100 border-green-200',
      orange: 'bg-orange-50 text-orange-600 hover:bg-orange-100 border-orange-200',
      indigo: 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100 border-indigo-200',
      slate: 'bg-slate-50 text-slate-600 hover:bg-slate-100 border-slate-200'
    }
    return colors[color as keyof typeof colors] || colors.blue
  }

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Everything You Need to Know About <span className="text-blue-600">LLMs</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From basic concepts to cutting-edge applications, explore the complete guide 
            to Large Language Models and their impact on our world.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features?.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <Link href={feature.href}>
                <div className={`bg-white rounded-xl p-8 shadow-lg border-2 transition-all duration-300 hover:shadow-xl hover:scale-105 ${getColorClasses(feature.color)}`}>
                  <div className="mb-6">
                    <div className={`inline-flex p-4 rounded-xl ${getColorClasses(feature.color)}`}>
                      {feature.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              </Link>
            </motion.div>
          )) ?? []}
        </div>
      </div>
    </section>
  )
}
