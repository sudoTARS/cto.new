'use client'

import { motion } from 'framer-motion'

const features = [
  {
    icon: '⚡',
    title: 'Lightning Fast',
    description: 'Real-time market data and instant trade execution with 99.9% uptime',
    color: 'from-yellow-600',
  },
  {
    icon: '🔒',
    title: 'Enterprise Security',
    description: 'Bank-grade encryption and compliance with international maritime standards',
    color: 'from-green-600',
  },
  {
    icon: '📈',
    title: 'Advanced Analytics',
    description: 'AI-powered insights to optimize your trading strategies and maximize profits',
    color: 'from-blue-600',
  },
  {
    icon: '🌐',
    title: 'Global Network',
    description: 'Connect with brokers, traders, and partners across 150+ countries',
    color: 'from-purple-600',
  },
  {
    icon: '🤖',
    title: 'Smart Automation',
    description: 'Automate routine tasks and focus on high-value trading decisions',
    color: 'from-pink-600',
  },
  {
    icon: '📱',
    title: 'Mobile First',
    description: 'Access your portfolio and execute trades from anywhere, anytime',
    color: 'from-cyan-600',
  },
]

export const FeaturesSection = () => {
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
            <span className="text-white">Powerful</span>{' '}
            <span className="gradient-text">Features</span>
          </h2>
          <p className="text-purple-300 text-lg max-w-2xl mx-auto">
            Everything you need to succeed in modern maritime trading
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5, boxShadow: '0 20px 40px rgba(139, 92, 246, 0.2)' }}
              className={`bg-gradient-to-br ${feature.color}/10 backdrop-blur-lg border border-purple-500/20 rounded-2xl p-8 glow-box hover:glow-box-purple transition-all duration-300`}
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-purple-300 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
