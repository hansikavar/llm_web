
'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, BookOpen, Users, Lightbulb } from 'lucide-react'

export function GetStarted() {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-900 via-purple-900 to-blue-800 text-white">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-6">
            Ready to Explore the Future?
          </h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Join millions of people discovering how AI is reshaping technology, business, and society. 
            Start your journey into the world of Large Language Models today.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-center"
          >
            <div className="inline-flex p-4 bg-white/10 rounded-xl mb-6">
              <BookOpen className="h-8 w-8 text-blue-300" />
            </div>
            <h3 className="text-xl font-semibold mb-4">Learn the Fundamentals</h3>
            <p className="text-blue-100">Start with the basics and build a solid understanding of LLM technology</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-center"
          >
            <div className="inline-flex p-4 bg-white/10 rounded-xl mb-6">
              <Lightbulb className="h-8 w-8 text-purple-300" />
            </div>
            <h3 className="text-xl font-semibold mb-4">Discover Applications</h3>
            <p className="text-blue-100">Explore real-world use cases across different industries and domains</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-center"
          >
            <div className="inline-flex p-4 bg-white/10 rounded-xl mb-6">
              <Users className="h-8 w-8 text-green-300" />
            </div>
            <h3 className="text-xl font-semibold mb-4">Stay Updated</h3>
            <p className="text-blue-100">Keep up with the latest developments and breakthroughs in AI technology</p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-center"
        >
          <Link 
            href="/what-are-llms"
            className="inline-flex items-center px-8 py-4 bg-white text-blue-900 rounded-xl font-semibold hover:bg-blue-50 transition-all duration-200 shadow-lg hover:shadow-xl group text-lg"
          >
            Begin Your Journey
            <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
