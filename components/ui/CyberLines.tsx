'use client'

import { motion } from 'framer-motion'

export default function CyberLines() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Scanning line */}
      <motion.div
        className="absolute left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
        style={{ boxShadow: '0 0 30px 10px rgba(34, 211, 238, 0.3)' }}
        animate={{ top: ['-5%', '105%'] }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'linear',
        }}
      />

      {/* Floating orbs */}
      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, transparent 70%)',
          filter: 'blur(60px)',
          left: '10%',
          top: '20%',
        }}
        animate={{
          x: [0, 100, -50, 0],
          y: [0, -80, 50, 0],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, transparent 70%)',
          filter: 'blur(80px)',
          right: '10%',
          bottom: '20%',
        }}
        animate={{
          x: [0, -80, 30, 0],
          y: [0, 50, -70, 0],
          scale: [1, 0.9, 1.1, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Corner frames */}
      <div className="absolute top-10 left-10 w-20 h-20">
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-purple-500 to-transparent" />
        <div className="absolute top-0 left-0 w-[2px] h-full bg-gradient-to-b from-purple-500 to-transparent" />
      </div>

      <div className="absolute top-10 right-10 w-20 h-20">
        <div className="absolute top-0 right-0 w-full h-[2px] bg-gradient-to-l from-blue-500 to-transparent" />
        <div className="absolute top-0 right-0 w-[2px] h-full bg-gradient-to-b from-blue-500 to-transparent" />
      </div>

      <div className="absolute bottom-10 left-10 w-20 h-20">
        <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-purple-500 to-transparent" />
        <div className="absolute bottom-0 left-0 w-[2px] h-full bg-gradient-to-t from-purple-500 to-transparent" />
      </div>

      <div className="absolute bottom-10 right-10 w-20 h-20">
        <div className="absolute bottom-0 right-0 w-full h-[2px] bg-gradient-to-l from-blue-500 to-transparent" />
        <div className="absolute bottom-0 right-0 w-[2px] h-full bg-gradient-to-t from-blue-500 to-transparent" />
      </div>
    </div>
  )
}