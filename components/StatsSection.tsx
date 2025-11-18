'use client'

import { motion } from 'framer-motion'
import { AnimatedCounter } from './AnimatedCounter'

export const StatsSection = () => {
  const stats = [
    {
      label: 'Daily Trades',
      value: 5000,
      icon: '📊',
      color: 'from-purple-600 to-pink-600',
    },
    {
      label: 'Market Coverage',
      value: 150,
      icon: '🌍',
      suffix: '+',
      color: 'from-cyan-600 to-blue-600',
    },
    {
      label: 'Professionals',
      value: 10000,
      icon: '👥',
      suffix: '+',
      color: 'from-pink-600 to-orange-600',
    },
    {
      label: 'Success Rate',
      value: 98,
      icon: '✨',
      suffix: '%',
      color: 'from-lime-600 to-green-600',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">Trusted by</span>{' '}
            <span className="gradient-text">Industry Leaders</span>
          </h2>
          <p className="text-purple-300 text-lg max-w-2xl mx-auto">
            Join thousands of maritime professionals transforming the industry
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className={`bg-gradient-to-br ${stat.color} bg-opacity-10 backdrop-blur-lg border border-white/10 rounded-2xl p-8 glow-box hover:glow-box-pink transition-all duration-300`}
            >
              <div className="text-4xl mb-4">{stat.icon}</div>
              <motion.div
                initial={{ scale: 0.8 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.6 }}
              >
                <p className="text-3xl md:text-4xl font-bold text-white mb-2">
                  <AnimatedCounter
                    from={0}
                    to={stat.value}
                    duration={2}
                    suffix={stat.suffix}
                  />
                </p>
              </motion.div>
              <p className="text-purple-300 font-semibold">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
