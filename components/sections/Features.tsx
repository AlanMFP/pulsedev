'use client'

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { 
  Shield, Zap, Clock, TrendingUp, 
  Headphones, Award, BarChart3, Lock
} from 'lucide-react'

const features = [
  {
    icon: Zap,
    title: 'Performance Extrema',
    description: 'Sites que carregam em milissegundos com score 100 no PageSpeed',
    metric: '< 1s',
    metricLabel: 'Load Time',
  },
  {
    icon: Shield,
    title: 'Segurança Total',
    description: 'Proteção enterprise-grade contra todas as ameaças digitais',
    metric: '99.9%',
    metricLabel: 'Uptime',
  },
  {
    icon: TrendingUp,
    title: 'Escalabilidade',
    description: 'Arquitetura que cresce junto com seu negócio sem limites',
    metric: '∞',
    metricLabel: 'Scale',
  },
  {
    icon: Clock,
    title: 'Entrega Rápida',
    description: 'Metodologia ágil para colocar seu projeto no ar rapidamente',
    metric: '2-4',
    metricLabel: 'Semanas',
  },
  {
    icon: Headphones,
    title: 'Suporte',
    description: 'Equipe dedicada sempre pronta para ajudar quando precisar',
    metric: '24/7',
    metricLabel: 'Disponível',
  },
  {
    icon: BarChart3,
    title: 'Analytics Avançado',
    description: 'Dashboards em tempo real com insights acionáveis',
    metric: 'Real',
    metricLabel: 'Time Data',
  },
]

function FeatureCard({ feature, index }: { feature: typeof features[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  
  const xSpring = useSpring(x, { stiffness: 400, damping: 30 })
  const ySpring = useSpring(y, { stiffness: 400, damping: 30 })
  
  const rotateX = useTransform(ySpring, [-30, 30], [5, -5])
  const rotateY = useTransform(xSpring, [-30, 30], [-5, 5])

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    x.set(e.clientX - rect.left - rect.width / 2)
    y.set(e.clientY - rect.top - rect.height / 2)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  const Icon = feature.icon

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      className="relative group perspective-1000"
    >
      <div className="relative h-full bg-linear-to-br from-white/8 to-white/2 backdrop-blur-xl border border-white/10 group-hover:border-purple-500/30 rounded-2xl p-8 overflow-hidden transition-all duration-500">
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: 'radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(139, 92, 246, 0.15), transparent 50%)',
          }}
        />
        
        <div 
          className="absolute top-4 right-4 px-3 py-1 bg-purple-500/10 border border-purple-500/30 rounded-full"
          style={{ transform: 'translateZ(30px)' }}
        >
          <span className="text-purple-400 font-bold text-sm">{feature.metric}</span>
          <span className="text-gray-500 text-xs ml-1">{feature.metricLabel}</span>
        </div>
        
        <motion.div
          className="mb-6"
          style={{ transform: 'translateZ(40px)' }}
          whileHover={{ scale: 1.1, rotate: 5 }}
        >
          <div className="w-14 h-14 bg-linear-to-br from-purple-500/20 to-blue-500/20 rounded-xl flex items-center justify-center border border-purple-500/20 group-hover:border-purple-500/40 transition-colors">
            <Icon className="w-7 h-7 text-purple-400" />
          </div>
        </motion.div>
        
        <h3 
          className="text-xl font-bold text-white mb-3"
          style={{ transform: 'translateZ(20px)' }}
        >
          {feature.title}
        </h3>
        <p 
          className="text-gray-400 leading-relaxed"
          style={{ transform: 'translateZ(10px)' }}
        >
          {feature.description}
        </p>
        
        <motion.div
          className="absolute bottom-0 left-0 h-0.5 bg-linear-to-r from-purple-500 to-blue-500"
          initial={{ width: '0%' }}
          whileHover={{ width: '100%' }}
          transition={{ duration: 0.3 }}
        />
      </div>
    </motion.div>
  )
}

export default function Features() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-200 h-200 bg-purple-600/10 rounded-full blur-[150px]" />
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-linear-to-r from-purple-500/10 to-cyan-500/10 border border-purple-500/30 rounded-full mb-6"
          >
            <Award className="w-4 h-4 text-purple-400" />
            <span className="text-purple-400 font-semibold text-sm uppercase tracking-wider">
              Diferenciais
            </span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-black mb-6"
          >
            <span className="text-white">Por que escolher a</span>
            <br />
            <span className="bg-linear-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Pulse?
            </span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}