'use client'

import { motion } from 'framer-motion'

interface MorphingBlobProps {
  className?: string
  color?: string
  size?: string
}

export const MorphingBlob = ({
  className = '',
  color = 'bg-purple-600',
  size = 'w-72 h-72',
}: MorphingBlobProps) => {
  return (
    <motion.div
      className={`${color} ${size} absolute rounded-full opacity-20 blur-3xl ${className}`}
      animate={{
        borderRadius: [
          '60% 40% 30% 70% / 60% 30% 70% 40%',
          '30% 60% 70% 40% / 50% 60% 30% 60%',
          '70% 30% 40% 60% / 40% 60% 50% 30%',
          '60% 40% 30% 70% / 60% 30% 70% 40%',
        ],
        x: [0, 50, -50, 0],
        y: [0, -50, 50, 0],
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    />
  )
}
