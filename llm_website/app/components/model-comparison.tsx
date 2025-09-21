
'use client'

import { motion } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

interface ComparisonData {
  metric: string
  gpt: number
  claude: number
  gemini: number
  llama: number
}

interface ModelComparisonProps {
  data: ComparisonData[]
}

export function ModelComparison({ data }: ModelComparisonProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="w-full h-96"
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis 
            dataKey="metric" 
            tickLine={false} 
            tick={{ fontSize: 12 }}
            axisLine={false}
          />
          <YAxis 
            tickLine={false} 
            tick={{ fontSize: 11 }}
            axisLine={false}
            domain={[0, 100]}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'white', 
              border: '1px solid #e5e7eb', 
              borderRadius: '8px',
              fontSize: '12px'
            }} 
          />
          <Legend 
            wrapperStyle={{ fontSize: '12px' }}
            verticalAlign="top"
          />
          <Bar dataKey="gpt" fill="#60B5FF" name="GPT-4o" radius={[2, 2, 0, 0]} />
          <Bar dataKey="claude" fill="#FF9149" name="Claude" radius={[2, 2, 0, 0]} />
          <Bar dataKey="gemini" fill="#FF9898" name="Gemini" radius={[2, 2, 0, 0]} />
          <Bar dataKey="llama" fill="#A19AD3" name="LLaMA" radius={[2, 2, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  )
}
