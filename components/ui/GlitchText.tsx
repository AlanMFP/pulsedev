'use client'

import { motion, useAnimationControls } from 'framer-motion'
import { useEffect, useState } from 'react'

interface GlitchTextProps {
  text: string
  className?: string
  glitchIntensity?: 'low' | 'medium' | 'high'
}

export default function GlitchText({ 
  text, 
  className = '',
  glitchIntensity = 'medium' 
}: GlitchTextProps) {
  const controls = useAnimationControls()
  const [isGlitching, setIsGlitching] = useState(false)

  const intensityConfig = {
    low: { interval: 8000, duration: 150 },
    medium: { interval: 4000, duration: 200 },
    high: { interval: 2000, duration: 300 },
  }

  useEffect(() => {
    const glitchInterval = setInterval(() => {
      setIsGlitching(true)
      controls.start({
        x: [0, -3, 5, -2, 4, 0],
        opacity: [1, 0.8, 1, 0.9, 1],
        transition: { duration: intensityConfig[glitchIntensity].duration / 1000 }
      })
      setTimeout(() => setIsGlitching(false), intensityConfig[glitchIntensity].duration)
    }, intensityConfig[glitchIntensity].interval)

    return () => clearInterval(glitchInterval)
  }, [controls, glitchIntensity])

  return (
    <motion.span 
      className={`relative inline-block ${className}`}
      animate={controls}
    >
      <span className="relative z-10">{text}</span>
      
      <span 
        className={`absolute inset-0 text-cyan-400 ${isGlitching ? 'opacity-80' : 'opacity-0'}`}
        style={{ 
          clipPath: 'polygon(0 0, 100% 0, 100% 45%, 0 45%)',
          transform: isGlitching ? 'translate(-2px, -1px)' : 'none',
          transition: 'all 0.05s'
        }}
      >
        {text}
      </span>
      
      <span 
        className={`absolute inset-0 text-pink-500 ${isGlitching ? 'opacity-80' : 'opacity-0'}`}
        style={{ 
          clipPath: 'polygon(0 45%, 100% 45%, 100% 100%, 0 100%)',
          transform: isGlitching ? 'translate(2px, 1px)' : 'none',
          transition: 'all 0.05s'
        }}
      >
        {text}
      </span>
    </motion.span>
  )
}
