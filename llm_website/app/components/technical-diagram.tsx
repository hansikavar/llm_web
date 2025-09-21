
'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

interface TechnicalDiagramProps {
  src: string
  alt: string
  caption?: string
}

export function TechnicalDiagram({ src, alt, caption }: TechnicalDiagramProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8 }}
      className="text-center"
    >
      <div className="relative aspect-video rounded-xl overflow-hidden shadow-lg max-w-4xl mx-auto">
        <Image 
          src={src}
          alt={alt}
          fill
          className="object-cover"
        />
      </div>
      {caption && (
        <p className="text-center text-gray-600 mt-4 text-sm max-w-3xl mx-auto">
          {caption}
        </p>
      )}
    </motion.div>
  )
}
