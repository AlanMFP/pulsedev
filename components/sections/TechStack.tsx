'use client'

import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion'
import { useRef, useState } from 'react'
import { 
  Globe, Server, Database, Cloud, Palette, GitBranch, 
  Boxes, Cpu, Code2, Layers, Terminal, Workflow,
  Sparkles, ExternalLink, X
} from 'lucide-react'

const techs = [
  { 
    icon: Code2, 
    name: 'React', 
    color: '#61DAFB', 
    category: 'Frontend',
    description: 'Biblioteca JavaScript para construção de interfaces de usuário interativas e componentes reutilizáveis.',
    features: ['Component-Based', 'Virtual DOM', 'Hooks', 'JSX'],
    link: 'https://react.dev'
  },
  { 
    icon: Layers, 
    name: 'Next.js', 
    color: '#ffffff', 
    category: 'Framework',
    description: 'Framework React para produção com renderização híbrida, rotas automáticas e otimização de performance.',
    features: ['SSR & SSG', 'API Routes', 'Image Optimization', 'App Router'],
    link: 'https://nextjs.org'
  },
  { 
    icon: Terminal, 
    name: 'TypeScript', 
    color: '#3178C6', 
    category: 'Linguagem',
    description: 'Superset do JavaScript que adiciona tipagem estática opcional, melhorando a qualidade e manutenibilidade do código.',
    features: ['Type Safety', 'IntelliSense', 'Refactoring', 'Error Prevention'],
    link: 'https://typescriptlang.org'
  },
  { 
    icon: Server, 
    name: 'Node.js', 
    color: '#339933', 
    category: 'Backend',
    description: 'Runtime JavaScript no servidor, ideal para aplicações escaláveis e APIs de alta performance.',
    features: ['Non-Blocking I/O', 'NPM Ecosystem', 'Event-Driven', 'Cross-Platform'],
    link: 'https://nodejs.org'
  },
  { 
    icon: Palette, 
    name: 'Tailwind', 
    color: '#06B6D4', 
    category: 'Styling',
    description: 'Framework CSS utility-first para criar designs customizados rapidamente sem sair do HTML.',
    features: ['Utility Classes', 'Responsive Design', 'Dark Mode', 'JIT Compiler'],
    link: 'https://tailwindcss.com'
  },
  { 
    icon: Database, 
    name: 'MongoDB', 
    color: '#47A248', 
    category: 'Database',
    description: 'Banco de dados NoSQL orientado a documentos, flexível e escalável para aplicações modernas.',
    features: ['Document Model', 'Horizontal Scaling', 'Aggregation', 'Atlas Cloud'],
    link: 'https://mongodb.com'
  },
  { 
    icon: Database, 
    name: 'PostgreSQL', 
    color: '#4169E1', 
    category: 'Database',
    description: 'Banco de dados relacional open-source mais avançado, com suporte a JSON e extensões.',
    features: ['ACID Compliant', 'JSON Support', 'Full-Text Search', 'Extensions'],
    link: 'https://postgresql.org'
  },
  { 
    icon: Boxes, 
    name: 'Docker', 
    color: '#2496ED', 
    category: 'DevOps',
    description: 'Plataforma de containerização que garante consistência entre ambientes de desenvolvimento e produção.',
    features: ['Containers', 'Docker Compose', 'Image Registry', 'Orchestration'],
    link: 'https://docker.com'
  },
  { 
    icon: Cloud, 
    name: 'AWS', 
    color: '#FF9900', 
    category: 'Cloud',
    description: 'Maior plataforma de cloud computing do mundo, com serviços para qualquer escala de aplicação.',
    features: ['EC2 & Lambda', 'S3 Storage', 'RDS Database', 'CloudFront CDN'],
    link: 'https://aws.amazon.com'
  },
  { 
    icon: Globe, 
    name: 'Vercel', 
    color: '#ffffff', 
    category: 'Deploy',
    description: 'Plataforma de deploy otimizada para Next.js com edge functions e analytics integrado.',
    features: ['Zero Config', 'Edge Network', 'Preview Deploys', 'Analytics'],
    link: 'https://vercel.com'
  },
  { 
    icon: Workflow, 
    name: 'Figma', 
    color: '#F24E1E', 
    category: 'Design',
    description: 'Ferramenta de design colaborativo para criar interfaces, protótipos e design systems.',
    features: ['Real-time Collab', 'Prototyping', 'Components', 'Dev Mode'],
    link: 'https://figma.com'
  },
  { 
    icon: GitBranch, 
    name: 'GitHub', 
    color: '#ffffff', 
    category: 'DevOps',
    description: 'Plataforma de hospedagem de código com controle de versão, CI/CD e colaboração em equipe.',
    features: ['Git Repos', 'Actions CI/CD', 'Code Review', 'Copilot AI'],
    link: 'https://github.com'
  },
]

// Componente do Popup/Modal
function TechPopup({ 
  tech, 
  isOpen, 
  onClose,
}: { 
  tech: typeof techs[0]
  isOpen: boolean
  onClose: () => void
}) {
  const Icon = tech.icon

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 z-50"
          />
          
          {/* Popup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed z-50 w-[90vw] max-w-md left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          >
            <div 
              className="relative bg-gray-950 border border-white/10 rounded-2xl p-6 overflow-hidden"
              style={{
                boxShadow: `0 0 60px ${tech.color}20, 0 0 100px ${tech.color}10`
              }}
            >
              {/* Glow effect - apenas decorativo, não afeta texto */}
              <div 
                className="absolute -top-20 -right-20 w-40 h-40 rounded-full opacity-20 pointer-events-none"
                style={{ 
                  backgroundColor: tech.color,
                  filter: 'blur(60px)'
                }}
              />
              
              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 w-8 h-8 bg-white/5 hover:bg-white/10 rounded-lg flex items-center justify-center transition-colors z-10"
              >
                <X className="w-4 h-4 text-gray-400" />
              </button>
              
              {/* Header */}
              <div className="flex items-start gap-4 mb-6 relative z-10">
                <div 
                  className="w-16 h-16 rounded-xl flex items-center justify-center shrink-0"
                  style={{ 
                    backgroundColor: `${tech.color}20`,
                    boxShadow: `0 0 30px ${tech.color}30`
                  }}
                >
                  <Icon size={32} style={{ color: tech.color }} />
                </div>
                
                <div>
                  <span 
                    className="text-xs font-semibold uppercase tracking-wider px-2 py-1 rounded-full mb-2 inline-block"
                    style={{ 
                      backgroundColor: `${tech.color}20`,
                      color: tech.color
                    }}
                  >
                    {tech.category}
                  </span>
                  <h3 className="text-2xl font-bold text-white">{tech.name}</h3>
                </div>
              </div>
              
              {/* Description */}
              <p className="text-gray-300 leading-relaxed mb-6 relative z-10">
                {tech.description}
              </p>
              
              {/* Features */}
              <div className="mb-6 relative z-10">
                <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
                  Recursos Principais
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {tech.features.map((feature, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-2"
                    >
                      <div 
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ backgroundColor: tech.color }}
                      />
                      <span className="text-sm text-gray-400">{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
              
              {/* Link */}
              <a
                href={tech.link}
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-10 inline-flex items-center gap-2 px-4 py-2 rounded-lg font-semibold text-sm transition-all hover:scale-105"
                style={{ 
                  backgroundColor: `${tech.color}20`,
                  color: tech.color
                }}
              >
                Saiba mais
                <ExternalLink className="w-4 h-4" />
              </a>
              
              {/* Bottom decoration */}
              <div 
                className="absolute bottom-0 left-0 right-0 h-1"
                style={{ 
                  background: `linear-gradient(to right, transparent, ${tech.color}, transparent)`
                }}
              />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

// Componente do Tooltip (aparece no hover) - CORRIGIDO SEM BLUR
function TechTooltip({ tech, show }: { tech: typeof techs[0]; show: boolean }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.95 }}
          transition={{ duration: 0.15, ease: 'easeOut' }}
          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 z-50 pointer-events-none"
        >
          {/* Container principal SEM blur */}
          <div 
            className="bg-gray-900 border border-gray-700 rounded-xl p-4 shadow-2xl"
            style={{
              minWidth: '260px',
              maxWidth: '300px',
              boxShadow: `0 4px 30px rgba(0, 0, 0, 0.5), 0 0 20px ${tech.color}15`
            }}
          >
            {/* Category badge */}
            <span 
              className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full mb-3 inline-block"
              style={{ 
                backgroundColor: `${tech.color}25`,
                color: tech.color
              }}
            >
              {tech.category}
            </span>
            
            {/* Description - texto nítido */}
            <p className="text-sm text-gray-200 leading-relaxed mb-3">
              {tech.description}
            </p>
            
            {/* Features preview */}
            <div className="flex flex-wrap gap-1.5 mb-3">
              {tech.features.slice(0, 3).map((feature, i) => (
                <span 
                  key={i}
                  className="text-xs px-2 py-1 bg-gray-800 text-gray-300 rounded-md border border-gray-700"
                >
                  {feature}
                </span>
              ))}
            </div>
            
            {/* Click hint */}
            <div className="flex items-center gap-2 text-xs text-gray-400 pt-2 border-t border-gray-800">
              <span className="w-5 h-5 bg-gray-800 rounded flex items-center justify-center text-gray-300">
                ↵
              </span>
              <span>Clique para ver mais</span>
            </div>
          </div>
          
          {/* Arrow - seta apontando para baixo */}
          <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-px">
            <div 
              className="w-3 h-3 bg-gray-900 border-r border-b border-gray-700 rotate-45"
              style={{ marginTop: '-6px' }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function TechCard({ tech, index }: { tech: typeof techs[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [showTooltip, setShowTooltip] = useState(false)
  const [showPopup, setShowPopup] = useState(false)
  
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  
  const xSpring = useSpring(x, { stiffness: 300, damping: 30 })
  const ySpring = useSpring(y, { stiffness: 300, damping: 30 })
  
  const rotateX = useTransform(ySpring, [-50, 50], [15, -15])
  const rotateY = useTransform(xSpring, [-50, 50], [-15, 15])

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
    setShowTooltip(false)
  }

  const handleMouseEnter = () => {
    setShowTooltip(true)
  }

  const handleClick = () => {
    setShowPopup(true)
    setShowTooltip(false)
  }

  const Icon = tech.icon

  return (
    <>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30, scale: 0.9 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.05 }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseEnter={handleMouseEnter}
        onClick={handleClick}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative group cursor-pointer"
      >
        {/* Tooltip */}
        <TechTooltip tech={tech} show={showTooltip} />
        
        {/* Glow effect no card */}
        <motion.div
          className="absolute -inset-2 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ 
            backgroundColor: `${tech.color}30`,
            filter: 'blur(20px)'
          }}
        />
        
        {/* Card */}
        <div className="relative bg-linear-to-br from-gray-900 to-gray-950 border border-gray-800 group-hover:border-gray-600 rounded-2xl p-6 transition-all duration-300 overflow-hidden">
          {/* Radial gradient on hover */}
          <motion.div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            style={{
              background: `radial-gradient(circle at 50% 50%, ${tech.color}10, transparent 70%)`,
            }}
          />
          
          {/* Top line animation */}
          <div 
            className="absolute top-0 left-0 w-full h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{ backgroundColor: tech.color }}
          />
          
          {/* Icon */}
          <motion.div
            className="relative mb-4"
            whileHover={{ rotate: 360, scale: 1.1 }}
            transition={{ duration: 0.6 }}
          >
            <div 
              className="w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-300"
              style={{ 
                backgroundColor: `${tech.color}15`,
                boxShadow: `0 0 25px ${tech.color}20`,
              }}
            >
              <Icon size={28} style={{ color: tech.color }} />
            </div>
            
            {/* Ping effect */}
            <motion.div
              className="absolute inset-0 rounded-xl pointer-events-none"
              style={{ backgroundColor: `${tech.color}30` }}
              initial={{ scale: 1, opacity: 0 }}
              animate={{ scale: [1, 1.5], opacity: [0.4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </motion.div>
          
          {/* Name */}
          <h3 className="font-bold text-lg mb-1 text-white">
            {tech.name}
          </h3>
          
          {/* Category */}
          <p className="text-sm text-gray-500 group-hover:text-gray-400 transition-colors">
            {tech.category}
          </p>
          
          {/* Click indicator */}
          <motion.div
            className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity"
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <div 
              className="w-6 h-6 rounded-full flex items-center justify-center border"
              style={{ 
                backgroundColor: `${tech.color}15`,
                borderColor: `${tech.color}40`
              }}
            >
              <span className="text-xs font-bold" style={{ color: tech.color }}>+</span>
            </div>
          </motion.div>
          
          {/* Corner decoration */}
          <div 
            className="absolute bottom-0 right-0 w-16 h-16 opacity-5 group-hover:opacity-20 transition-opacity pointer-events-none"
            style={{
              background: `linear-gradient(135deg, transparent 50%, ${tech.color} 50%)`,
            }}
          />
        </div>
      </motion.div>

      {/* Popup Modal */}
      <TechPopup 
        tech={tech} 
        isOpen={showPopup} 
        onClose={() => setShowPopup(false)}
      />
    </>
  )
}

export default function TechStack() {
  return (
    <section id="tecnologias" className="py-32 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-purple-950/10 to-transparent pointer-events-none" />
      
      {/* Floating decorations */}
      <motion.div
        className="absolute top-20 left-10 text-purple-500/10 pointer-events-none"
        animate={{ 
          rotate: 360,
          y: [0, -30, 0],
        }}
        transition={{ 
          rotate: { duration: 30, repeat: Infinity, ease: 'linear' },
          y: { duration: 5, repeat: Infinity },
        }}
      >
        <Cpu size={120} />
      </motion.div>
      
      <motion.div
        className="absolute bottom-20 right-10 text-blue-500/10 pointer-events-none"
        animate={{ 
          rotate: -360,
          y: [0, 30, 0],
        }}
        transition={{ 
          rotate: { duration: 35, repeat: Infinity, ease: 'linear' },
          y: { duration: 6, repeat: Infinity },
        }}
      >
        <Code2 size={100} />
      </motion.div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, type: 'spring' }}
            className="inline-block mb-6"
          >
            <div className="relative">
              <div 
                className="absolute inset-0 bg-linear-to-r from-purple-600 to-blue-600 opacity-30 pointer-events-none"
                style={{ filter: 'blur(30px)' }}
              />
              <div className="relative px-6 py-3 bg-black border border-purple-500/30 rounded-xl">
                <span className="text-purple-400 font-bold tracking-widest uppercase text-sm flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  Tech Stack
                  <Sparkles className="w-4 h-4" />
                </span>
              </div>
            </div>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-black mb-6"
          >
            <span className="text-white">Tecnologias de</span>
            <br />
            <span className="bg-linear-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Última Geração
            </span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto"
          >
            Arsenal completo das ferramentas mais poderosas do mercado
          </motion.p>
          
          {/* Hint */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="text-sm text-gray-500 mt-4"
          >
            Passe o mouse ou clique para saber mais sobre cada tecnologia
          </motion.p>
        </div>

        {/* Tech Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
          {techs.map((tech, index) => (
            <TechCard key={tech.name} tech={tech} index={index} />
          ))}
        </div>
        
        {/* Bottom line */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-20 h-px bg-linear-to-r from-transparent via-purple-500/50 to-transparent"
        />
      </div>
    </section>
  )
}