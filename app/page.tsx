'use client'

import { useState, useEffect } from 'react'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import Hero from '../components/sections/Hero'
import Services from '../components/sections/Services'
import TechStack from '../components/sections/TechStack'
import Features from '../components/sections/Features'
import Process from '../components/sections/Process'
import CTA from '../components/sections/CTA'
import ParticleField from '../components/ui/ParticleField'
import CyberLines from '../components/ui/CyberLines'
import NoiseOverlay from '../components/ui/NoiseOverlay'
import ScrollToTop from '../components/ui/ScrollToTop'
import LoadingScreen from '../components/ui/LoadingScreen'
import Showcase from '@/components/sections/Showcase'

export default function Home() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <>
      <LoadingScreen />

      <main className="relative min-h-screen bg-black overflow-hidden">
        {/* Background effects */}
        <ParticleField />
        <CyberLines />
        <NoiseOverlay />
        <Header />
        <Hero />
        <Services />
        <Showcase />
        <TechStack />
        <Features />
        <Process />
        <CTA />
        <Footer />
        <ScrollToTop />
      </main>
    </>
  )
}