'use client'

import { motion } from 'framer-motion'
import { ChevronDown, Cpu, Globe, Bot, Sparkles, Zap } from 'lucide-react'
import GlitchText from '../ui/GlitchText'
import TypeWriter from '../ui/TypeWriter'
import MagneticButton from '../ui/MagneticButton'
import { useMousePosition } from '@/hooks/useMousePosition'

const stats = [
  { value: '', label: 'Projetos', icon: Globe },
  { value: '', label: 'Uptime', icon: Cpu },
  { value: '', label: 'Suporte', icon: Bot },
]

const floatingIcons = [
  { Icon: Sparkles, delay: 0, x: '10%', y: '20%' },
  { Icon: Cpu, delay: 0.5, x: '85%', y: '15%' },
  { Icon: Zap, delay: 1, x: '75%', y: '70%' },
  { Icon: Globe, delay: 1.5, x: '15%', y: '75%' },
]

export default function Hero() {
  const { normalizedX, normalizedY } = useMousePosition()

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-20 overflow-hidden">
      <motion.div
        className="absolute w-200 h-200 rounded-full pointer-events-none"
        animate={{
          x: normalizedX * 100 - 50,
          y: normalizedY * 100 - 50,
        }}
        transition={{ type: 'spring', damping: 30, stiffness: 50 }}
        style={{
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.3) 0%, transparent 70%)',
          filter: 'blur(80px)',
          left: '20%',
          top: '10%',
        }}
      />

      <motion.div
        className="absolute w-150 h-150 rounded-full pointer-events-none "
        animate={{
          x: -normalizedX * 80 + 40,
          y: -normalizedY * 80 + 40,
        }}
        transition={{ type: 'spring', damping: 30, stiffness: 50 }}
        style={{
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.25) 0%, transparent 70%)',
          filter: 'blur(60px)',
          right: '10%',
          bottom: '10%',
        }}
      />

      {floatingIcons.map(({ Icon, delay, x, y }, index) => (
        <motion.div
          key={index}
          className="absolute text-purple-500/20"
          style={{ left: x, top: y }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: 1,
            scale: 1,
            y: [0, -20, 0],
            rotate: [0, 10, -10, 0],
          }}

          transition={{
            opacity: { delay, duration: 0.5 },
            scale: { delay, duration: 0.5 },
            y: { delay, duration: 4, repeat: Infinity },
            rotate: { delay, duration: 6, repeat: Infinity },
          }}
        >
          <Icon size={48} />
        </motion.div>
      ))}

      <div className="container mx-auto px-6 relative z-10 ">
        <div className="max-w-6xl mx-auto text-center ">


          <motion.h1
            className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black mb-6 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <GlitchText text="SISTEMAS" className="block" glitchIntensity="high" />
            <span className="block mt-2 bg-linear-to-r from-purple-400 via-pink-500 to-cyan-400 bg-clip-text text-transparent">
              <TypeWriter words={['ESCALÁVEIS', 'INTELIGENTES', 'SOB MEDIDA']} />
            </span>
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto leading-tight "
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Desenvolvemos{' '}
<span className="text-purple-400 font-semibold">sites sob medida</span>,{' '}
<span className="text-blue-400 font-semibold">sistemas escaláveis</span> e{' '}
<span className="text-pink-400 font-semibold">automações inteligentes</span>{' '}
para empresas que precisam organizar processos, ganhar eficiência
e crescer com controle.

          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center mb-20"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <MagneticButton size="lg" variant="primary"
              onClick={() => {
                const msg = encodeURIComponent(`Olá! Tenho interesse em iniciar um projeto. Gostaria de mais informações.`)
                window.open(`https://wa.me/5531994408863?text=${msg}`, '_blank')
              }}>
              <Zap className="w-5 h-5" />
              Solicitar Projeto
            </MagneticButton>
            <MagneticButton
              size="lg"
              variant="outline"
              onClick={() => {
                const section = document.getElementById('showcase')
                section?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              <Globe className="w-5 h-5" />
              Ver Demonstração
            </MagneticButton>

          </motion.div>

        {/*  <motion.div
            className="grid grid-cols-3 gap-6 max-w-2xl mx-auto "
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="relative group"
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ type: 'spring', stiffness: 400 }}
              >
                <div className="absolute inset-0 bg-linear-to-r from-purple-600/20 to-blue-600/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-300" />
                <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 group-hover:border-purple-500/50 rounded-xl p-6 transition-all duration-300">
                  <stat.icon className="w-8 h-8 text-purple-400 mx-auto mb-3" />
                  <div className="text-3xl md:text-4xl font-black text-white mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-500">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </motion.div> */} 
        </div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{
          opacity: { delay: 1.5 },
          y: { duration: 1.5, repeat: Infinity },
        }}
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs text-gray-300 uppercase tracking-wider">Scroll</span>
          <ChevronDown className="w-5 h-5 text-purple-400" />
        </div>
      </motion.div>
    </section>
  )
}