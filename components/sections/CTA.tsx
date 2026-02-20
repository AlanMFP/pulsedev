'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, Zap, Star, Rocket, MessageSquare } from 'lucide-react'
import MagneticButton from '../ui/MagneticButton'

const stats = [
  { value: '100+', label: 'Projetos Entregues' },
  { value: '100%', label: 'Clientes Satisfeitos' },
  { value: '20 dias', label: 'Tempo Médio' },
  { value: '10x', label: 'ROI Médio' },
]

export default function CTA() {
  return (
    <section id="contato" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-0 left-1/4 w-150 h-150 bg-purple-600/20 rounded-full blur-[150px]"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-0 right-1/4 w-125 h-125 bg-blue-600/20 rounded-full blur-[150px]"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative max-w-6xl mx-auto"
        >
          <div className="relative bg-linear-to-br from-purple-950/50 via-black/80 to-blue-950/50 backdrop-blur-2xl rounded-[2.5rem] border border-white/10 p-12 md:p-20 overflow-hidden">
            <motion.div
              className="absolute top-10 right-10 text-purple-500/20"
              animate={{ 
                rotate: [0, 360],
                y: [0, -20, 0],
              }}
              transition={{ 
                rotate: { duration: 20, repeat: Infinity, ease: 'linear' },
                y: { duration: 3, repeat: Infinity },
              }}
            >
              <Sparkles size={80} />
            </motion.div>
            
            <motion.div
              className="absolute bottom-10 left-10 text-blue-500/20"
              animate={{ 
                rotate: [0, -360],
                y: [0, 20, 0],
              }}
              transition={{ 
                rotate: { duration: 25, repeat: Infinity, ease: 'linear' },
                y: { duration: 4, repeat: Infinity },
              }}
            >
              <Rocket size={60} />
            </motion.div>

            <div className="relative text-center">
             {/*   <motion.div
                initial={{ scale: 0, rotate: -180 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', delay: 0.2 }}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-linear-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 rounded-full mb-8"
              >
                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                <span className="text-yellow-400 font-bold text-sm uppercase tracking-wider">
                  Oferta Exclusiva
                </span>
                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              </motion.div> */}

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="text-5xl md:text-6xl lg:text-7xl font-black mb-6"
              >
                <span className="text-white block mb-2">Pronto para</span>
                <span className="bg-linear-to-r from-purple-400 via-pink-500 to-cyan-400 bg-clip-text text-transparent inline-block">
                  Decolar?
                </span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed"
              >
                Junte-se a centenas de empresas que já{' '}
                <span className="text-purple-400 font-semibold">transformaram</span> seus negócios.
                {' '}Sua próxima fase de crescimento começa{' '}
                <span className="text-cyan-400 font-semibold">agora</span>.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
              >
                <MagneticButton size="lg" variant="primary">
                  <Zap className="w-5 h-5" />
                  Começar Agora
                  <ArrowRight className="w-5 h-5" />
                </MagneticButton>
                
                <MagneticButton size="lg" variant="outline">
                  <MessageSquare className="w-5 h-5" />
                  Falar com Especialista
                </MagneticButton>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
                className="grid grid-cols-2 md:grid-cols-4 gap-8"
              >
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.7 + index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="relative group"
                  >
                    <div className="absolute inset-0 bg-linear-to-r from-purple-500/10 to-blue-500/10 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 group-hover:border-purple-500/30 rounded-xl p-4 transition-all">
                      <div className="text-3xl md:text-4xl font-black bg-linear-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mb-1">
                        {stat.value}
                      </div>
                      <div className="text-sm text-gray-500">{stat.label}</div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            <div className="absolute top-0 left-0 w-32 h-32 border-t-2 border-l-2 border-purple-500/30 rounded-tl-[2.5rem]" />
            <div className="absolute bottom-0 right-0 w-32 h-32 border-b-2 border-r-2 border-blue-500/30 rounded-br-[2.5rem]" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}