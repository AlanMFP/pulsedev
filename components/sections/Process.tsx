'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { 
  Search, PenTool, Code, Rocket, CheckCircle, 
  ArrowRight, Zap 
} from 'lucide-react'

const steps = [
  {
    icon: Search,
    number: '01',
    title: 'Descoberta',
    description: 'Imersão profunda no seu negócio. Entendemos seus objetivos, desafios e público-alvo para criar uma estratégia sob medida.',
    details: ['Análise de Mercado', 'Definição de Personas', 'Roadmap Estratégico'],
    color: '#a855f7',
    gradient: 'from-purple-600 to-violet-600',
  },
  {
    icon: PenTool,
    number: '02',
    title: 'Design',
    description: 'Criamos interfaces futuristas que não apenas impressionam, mas convertem. Cada pixel é pensado para máximo impacto.',
    details: ['UI/UX Design', 'Protótipos Interativos', 'Design System'],
    color: '#ec4899',
    gradient: 'from-pink-600 to-rose-600',
  },
  {
    icon: Code,
    number: '03',
    title: 'Desenvolvimento',
    description: 'Código limpo, performático e escalável. Utilizamos as tecnologias mais avançadas para construir soluções robustas.',
    details: ['Clean Architecture', 'Testes Automatizados', 'CI/CD Pipeline'],
    color: '#3b82f6',
    gradient: 'from-blue-600 to-cyan-600',
  },
  {
    icon: Rocket,
    number: '04',
    title: 'Lançamento',
    description: 'Deploy em infraestrutura de alta disponibilidade com monitoramento 24/7 e otimização contínua.',
    details: ['Deploy Automatizado', 'CDN Global', 'Monitoramento Real-time'],
    color: '#22d3ee',
    gradient: 'from-cyan-500 to-teal-500',
  },
  {
    icon: CheckCircle,
    number: '05',
    title: 'Evolução',
    description: 'Análise constante de métricas e implementação de melhorias para garantir crescimento contínuo.',
    details: ['Analytics Avançado', 'A/B Testing', 'Otimização Contínua'],
    color: '#10b981',
    gradient: 'from-emerald-500 to-green-500',
  },
]

function ProcessStep({ step, index }: { step: typeof steps[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'center center'],
  })
  
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 1, 1])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 1])
  const x = useTransform(
    scrollYProgress, 
    [0, 0.5, 1], 
    [index % 2 === 0 ? -100 : 100, 0, 0]
  )

  const Icon = step.icon
  const isLeft = index % 2 === 0

  return (
    <motion.div
      ref={ref}
      style={{ opacity, scale, x }}
      className={`flex items-center gap-8 ${isLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}
    >
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="flex-1 relative group"
      >
        <div 
          className="absolute -inset-4 rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-500 blur-2xl"
          style={{ backgroundColor: `${step.color}20` }}
        />
        
        <div className="relative bg-linear-to-br from-white/5 to-white/2 backdrop-blur-xl border border-white/10 group-hover:border-white/20 rounded-2xl p-8 lg:p-10 overflow-hidden transition-all duration-300">
          <motion.div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              background: `radial-gradient(circle at ${isLeft ? '0%' : '100%'} 50%, ${step.color}10, transparent 50%)`,
            }}
          />
          
          <motion.div
            className={`absolute -top-4 ${isLeft ? 'lg:-right-4 right-4' : 'lg:-left-4 left-4'}`}
            whileHover={{ rotate: 12, scale: 1.1 }}
          >
            <div 
              className={`w-20 h-20 bg-linear-to-br ${step.gradient} rounded-2xl flex items-center justify-center text-3xl font-black text-white shadow-2xl`}
              style={{ boxShadow: `0 20px 40px ${step.color}40` }}
            >
              {step.number}
            </div>
          </motion.div>
          
          <motion.div
            className="mb-6"
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.6 }}
          >
            <div 
              className="w-16 h-16 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: `${step.color}20` }}
            >
              <Icon size={32} style={{ color: step.color }} />
            </div>
          </motion.div>
          
          <h3 className="text-3xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-linear-to-r group-hover:from-white group-hover:to-gray-300 group-hover:bg-clip-text transition-all">
            {step.title}
          </h3>
          
          <p className="text-gray-400 text-lg leading-relaxed mb-6">
            {step.description}
          </p>
          
          <div className="space-y-3">
            {step.details.map((detail, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="flex items-center gap-3 text-gray-500 group-hover:text-gray-300 transition-colors"
              >
                <div 
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: step.color }}
                />
                <span>{detail}</span>
              </motion.div>
            ))}
          </div>
          
          <motion.div
            className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity"
            animate={{ x: [0, 5, 0] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            <ArrowRight style={{ color: step.color }} size={24} />
          </motion.div>
          
          <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 rounded-tl-2xl opacity-20 group-hover:opacity-50 transition-opacity"
            style={{ borderColor: step.color }}
          />
          <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 rounded-br-2xl opacity-20 group-hover:opacity-50 transition-opacity"
            style={{ borderColor: step.color }}
          />
        </div>
      </motion.div>

      <div className="hidden lg:flex flex-col items-center">
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', delay: 0.2 }}
          className="relative"
        >
          <motion.div
            className="w-16 h-16 rounded-full border-2 flex items-center justify-center"
            style={{ borderColor: step.color }}
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
          >
            <div 
              className="w-6 h-6 rounded-full"
              style={{ 
                backgroundColor: step.color,
                boxShadow: `0 0 30px ${step.color}`,
              }}
            />
          </motion.div>
          
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{ borderColor: step.color, borderWidth: 2 }}
            animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>
      </div>

      <div className="flex-1 hidden lg:block" />
    </motion.div>
  )
}

export default function Process() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })
  
  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <section id="processo" className="py-32 relative overflow-hidden" ref={containerRef}>
      <div className="container mx-auto px-6">
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-linear-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/30 rounded-full mb-6"
          >
            <Zap className="w-4 h-4 text-purple-400" />
            <span className="text-purple-400 font-semibold text-sm uppercase tracking-wider">
              Nosso Processo
            </span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-black mb-6"
          >
            <span className="text-white">Do Conceito à</span>
            <br />
            <span className="bg-linear-to-r from-purple-400 via-pink-500 to-cyan-400 bg-clip-text text-transparent">
              Realidade Digital
            </span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto"
          >
            Metodologia ágil e comprovada que transforma ideias em produtos digitais de sucesso
          </motion.p>
        </div>

        <div className="relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-linear-to-b from-purple-500/20 via-blue-500/20 to-green-500/20 hidden lg:block -translate-x-1/2">
            <motion.div
              className="absolute top-0 left-0 w-full bg-linear-to-b from-purple-500 via-blue-500 to-green-500"
              style={{ height: lineHeight }}
            />
          </div>

          <div className="space-y-16 lg:space-y-24">
            {steps.map((step, index) => (
              <ProcessStep key={index} step={step} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}