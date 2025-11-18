'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsOpen(false)
    }
  }

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-purple-950/30 border-b border-purple-500/20"
    >
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <span className="text-2xl">⚓</span>
          <span className="font-black text-xl gradient-text">ShipBroker</span>
        </motion.div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {[
            { label: 'Features', id: 'features' },
            { label: 'Stats', id: 'stats' },
            { label: 'Waitlist', id: 'waitlist-form' },
          ].map(item => (
            <motion.button
              key={item.id}
              whileHover={{ scale: 1.05 }}
              onClick={() => scrollToSection(item.id)}
              className="text-purple-200 hover:text-white transition-colors duration-300 font-medium"
            >
              {item.label}
            </motion.button>
          ))}
          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={() => scrollToSection('waitlist-form')}
            className="px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg button-glow hover:shadow-lg transition-all"
          >
            Get Started
          </motion.button>
        </div>

        {/* Mobile Menu Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-purple-200 text-2xl"
        >
          {isOpen ? '✕' : '☰'}
        </motion.button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="md:hidden border-t border-purple-500/20 bg-purple-950/50 backdrop-blur-xl"
        >
          <div className="px-4 py-4 space-y-4">
            {[
              { label: 'Features', id: 'features' },
              { label: 'Stats', id: 'stats' },
              { label: 'Waitlist', id: 'waitlist-form' },
            ].map(item => (
              <motion.button
                key={item.id}
                whileHover={{ x: 5 }}
                onClick={() => scrollToSection(item.id)}
                className="block w-full text-left text-purple-200 hover:text-white transition-colors duration-300 font-medium py-2"
              >
                {item.label}
              </motion.button>
            ))}
            <motion.button
              whileHover={{ scale: 1.02 }}
              onClick={() => scrollToSection('waitlist-form')}
              className="w-full px-4 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg button-glow hover:shadow-lg transition-all mt-4"
            >
              Get Started
            </motion.button>
          </div>
        </motion.div>
      )}
    </motion.nav>
  )
}
