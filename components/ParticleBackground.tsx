'use client'

import { useEffect, useRef } from 'react'

export const ParticleBackground = () => {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const container = containerRef.current
    const particleCount = 30

    // Clear existing particles
    container.innerHTML = ''

    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div')
      const size = Math.random() * 100 + 20
      const duration = Math.random() * 30 + 20
      const delay = Math.random() * 5

      particle.className = 'particle'
      particle.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        opacity: ${Math.random() * 0.5 + 0.1};
        animation-duration: ${duration}s;
        animation-delay: ${delay}s;
        filter: blur(40px);
      `

      // Random colors
      const colors = [
        'rgba(139, 92, 246, 0.4)',
        'rgba(236, 72, 153, 0.3)',
        'rgba(6, 182, 212, 0.3)',
      ]
      particle.style.background = colors[Math.floor(Math.random() * colors.length)]

      container.appendChild(particle)
    }
  }, [])

  return <div ref={containerRef} className="particles-background" />
}
