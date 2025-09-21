
'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

interface ContentSectionProps {
  children: React.ReactNode
  className?: string
}

export function ContentSection({ children, className = '' }: ContentSectionProps) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.8 }}
      className={className}
    >
      {children}
    </motion.section>
  )
}
