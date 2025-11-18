'use client'

import { useEffect } from 'react'
import { Navbar } from '@/components/Navbar'
import { HeroSection } from '@/components/HeroSection'
import { FeaturesSection } from '@/components/FeaturesSection'
import { StatsSection } from '@/components/StatsSection'
import { WaitlistForm } from '@/components/WaitlistForm'
import { Footer } from '@/components/Footer'

export default function Home() {
  useEffect(() => {
    // Handle any client-side initialization if needed
    console.log('ShipBroker landing page loaded successfully')
  }, [])

  return (
    <main className="w-full">
      <Navbar />
      <HeroSection />

      {/* Features Section */}
      <section id="features" className="relative">
        <FeaturesSection />
      </section>

      {/* Stats Section */}
      <section id="stats" className="relative">
        <StatsSection />
      </section>

      {/* Waitlist Form Section */}
      <section
        id="waitlist-form"
        className="py-20 px-4 relative min-h-screen flex items-center justify-center"
      >
        <div className="max-w-2xl w-full">
          <WaitlistForm />
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  )
}
