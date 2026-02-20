'use client'

import { motion } from 'framer-motion'
import { Monitor, MessageSquare, Cpu, Sparkles } from 'lucide-react'
import HolographicCard from '../ui/HolographicCard'

const services = [
  {
    icon: Monitor,
    title: 'Sites & Sistemas',
    description: 'Plataformas digitais de alta performance que convertem visitantes em clientes.',
    features: ['Next.js & React', 'APIs REST & GraphQL', 'Real-time Updates', 'Cloud Native'],
    gradient: 'from-purple-600 to-violet-600',
  },
  {
    icon: MessageSquare,
    title: 'Automação WhatsApp',
    description: 'Chatbots com IA que atendem, vendem e encantam seus clientes 24/7.',
    features: ['IA Conversacional', 'Multi-atendimento', 'Integração CRM', 'Analytics Avançado'],
    gradient: 'from-blue-600 to-cyan-600',
  },
  {
    icon: Cpu,
    title: 'Integração Total',
    description: 'Conectamos todas as suas ferramentas em um ecossistema digital unificado.',
    features: ['APIs Customizadas', 'Webhooks & Events', 'ETL & Data Sync', 'Monitoramento 24/7'],
    gradient: 'from-pink-600 to-rose-600',
  },
]

export default function Services() {
  return (
    <section id="solucoes" className="py-32 relative">
      <div className="container mx-auto px-6 py-10">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/30 rounded-full mb-6"
          >
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-purple-400 font-medium text-sm uppercase tracking-wider">
              Nossas Soluções
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-black mb-6"
          >
            <span className="text-white">Tecnologia que </span>
            <span className="bg-linear-to-r from-purple-400 via-pink-500 to-blue-400 bg-clip-text text-transparent">
              Transforma
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto "
          >
            Soluções sob medida para empresas que querem liderar a revolução digital
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <HolographicCard key={index} {...service} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}