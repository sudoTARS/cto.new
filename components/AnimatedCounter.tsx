'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

interface AnimatedCounterProps {
  from: number
  to: number
  duration?: number
  suffix?: string
  prefix?: string
}

export const AnimatedCounter = ({
  from,
  to,
  duration = 2,
  suffix = '',
  prefix = '',
}: AnimatedCounterProps) => {
  const [count, setCount] = useState(from)

  useEffect(() => {
    let start: number | null = null
    const step = (timestamp: number) => {
      if (!start) start = timestamp
      const progress = (timestamp - start) / (duration * 1000)

      if (progress < 1) {
        setCount(Math.floor(from + (to - from) * progress))
        requestAnimationFrame(step)
      } else {
        setCount(to)
      }
    }

    requestAnimationFrame(step)
  }, [from, to, duration])

  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      {prefix}{count.toLocaleString()}{suffix}
    </motion.span>
  )
}
