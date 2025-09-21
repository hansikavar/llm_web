
'use client'

import { motion } from 'framer-motion'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

interface TrendData {
  month: string
  models: number
  parameters: number
}

interface TrendChartProps {
  data: TrendData[]
}

export function TrendChart({ data }: TrendChartProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8 }}
      className="w-full h-80"
    >
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis 
            dataKey="month" 
            tickLine={false} 
            tick={{ fontSize: 12 }}
            axisLine={false}
          />
          <YAxis 
            yAxisId="left"
            tickLine={false} 
            tick={{ fontSize: 11 }}
            axisLine={false}
            label={{ 
              value: 'Number of Models', 
              angle: -90, 
              position: 'insideLeft',
              style: { textAnchor: 'middle', fontSize: 12 } 
            }}
          />
          <YAxis 
            yAxisId="right"
            orientation="right"
            tickLine={false} 
            tick={{ fontSize: 11 }}
            axisLine={false}
            label={{ 
              value: 'Parameters (B)', 
              angle: 90, 
              position: 'insideRight',
              style: { textAnchor: 'middle', fontSize: 12 } 
            }}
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
          <Line 
            yAxisId="left"
            type="monotone" 
            dataKey="models" 
            stroke="#60B5FF" 
            strokeWidth={3}
            dot={{ fill: '#60B5FF', strokeWidth: 2, r: 4 }}
            name="Available Models"
          />
          <Line 
            yAxisId="right"
            type="monotone" 
            dataKey="parameters" 
            stroke="#FF9149" 
            strokeWidth={3}
            dot={{ fill: '#FF9149', strokeWidth: 2, r: 4 }}
            name="Max Parameters (B)"
          />
        </LineChart>
      </ResponsiveContainer>
    </motion.div>
  )
}
