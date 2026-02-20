'use client'

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { LucideIcon } from 'lucide-react'

interface HolographicCardProps {
  icon?: LucideIcon
  title: string
  description: string
  features?: string[]
  gradient?: string
  index?: number
}

export default function HolographicCard({
  icon: Icon,
  title,
  description,
  features = [],
  gradient = 'from-purple-600 to-blue-600',
  index = 0,
}: HolographicCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  
  const springConfig = { damping: 20, stiffness: 150 }
  const xSpring = useSpring(x, springConfig)
  const ySpring = useSpring(y, springConfig)
  
  const rotateX = useTransform(ySpring, [-100, 100], [10, -10])
  const rotateY = useTransform(xSpring, [-100, 100], [-10, 10])

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    
    x.set(e.clientX - centerX)
    y.set(e.clientY - centerY)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      className="relative group cursor-pointer"
    >
      <motion.div
        className={`absolute -inset-1 bg-gradient-to-r ${gradient} rounded-2xl opacity-0 group-hover:opacity-70 blur-xl transition-all duration-500`}
      />
      
      <div className="relative h-full bg-black/80 backdrop-blur-xl border border-white/10 group-hover:border-purple-500/50 rounded-2xl p-8 overflow-hidden transition-all duration-300">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {Icon && (
          <motion.div
            className="relative mb-6"
            whileHover={{ rotate: 360, scale: 1.1 }}
            transition={{ duration: 0.6 }}
          >
            <div className={`w-16 h-16 bg-gradient-to-br ${gradient} rounded-2xl flex items-center justify-center shadow-lg relative overflow-hidden`}>
              <Icon className="w-8 h-8 text-white relative z-10" />
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </div>
            
            <div className={`absolute inset-0 w-16 h-16 bg-gradient-to-br ${gradient} rounded-2xl animate-ping opacity-20`} />
          </motion.div>
        )}
        
        <motion.h3
          className="text-2xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-blue-400 group-hover:bg-clip-text transition-all duration-300"
          style={{ transform: 'translateZ(20px)' }}
        >
          {title}
        </motion.h3>
        
        <p className="text-gray-400 mb-6 leading-relaxed" style={{ transform: 'translateZ(10px)' }}>
          {description}
        </p>
        
        {features.length > 0 && (
          <ul className="space-y-3" style={{ transform: 'translateZ(15px)' }}>
            {features.map((feature, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="flex items-center text-sm text-gray-500 group-hover:text-gray-300 transition-colors"
              >
                <span className={`w-2 h-2 rounded-full bg-gradient-to-r ${gradient} mr-3 group-hover:animate-pulse`} />
                {feature}
              </motion.li>
            ))}
          </ul>
        )}
        
        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-purple-500/50 rounded-tl-2xl" />
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-blue-500/50 rounded-br-2xl" />
      </div>
    </motion.div>
  )
}