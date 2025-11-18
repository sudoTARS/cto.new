'use client'

import { motion } from 'framer-motion'

export const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="border-t border-purple-500/20 bg-gradient-to-b from-transparent to-purple-950/30 backdrop-blur-xl"
    >
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Company */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">ShipBroker</h3>
            <p className="text-purple-300 text-sm leading-relaxed">
              Transforming maritime trading with innovative technology and industry expertise.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-white font-semibold mb-4">Product</h4>
            <ul className="space-y-2">
              {['Features', 'Pricing', 'Security', 'API'].map(item => (
                <li key={item}>
                  <a href="#" className="text-purple-300 hover:text-white transition-colors text-sm">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              {['About', 'Blog', 'Careers', 'Contact'].map(item => (
                <li key={item}>
                  <a href="#" className="text-purple-300 hover:text-white transition-colors text-sm">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              {['Privacy', 'Terms', 'Compliance', 'Cookies'].map(item => (
                <li key={item}>
                  <a href="#" className="text-purple-300 hover:text-white transition-colors text-sm">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-purple-500/20 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-purple-400 text-sm">
            © {currentYear} ShipBroker. All rights reserved.
          </p>

          {/* Social Links */}
          <div className="flex gap-4 mt-4 md:mt-0">
            {['Twitter', 'LinkedIn', 'GitHub'].map(social => (
              <motion.a
                key={social}
                whileHover={{ scale: 1.2, rotate: 10 }}
                href="#"
                className="text-purple-400 hover:text-purple-300 transition-colors"
                aria-label={social}
              >
                <span className="text-lg">
                  {social === 'Twitter' && '𝕏'}
                  {social === 'LinkedIn' && 'in'}
                  {social === 'GitHub' && '⚙'}
                </span>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </motion.footer>
  )
}
