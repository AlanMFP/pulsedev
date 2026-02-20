'use client'

import { motion } from 'framer-motion'
import { 
  Zap, Mail, Phone, MapPin, 
  Github, Linkedin, Instagram, Twitter,
  ArrowUpRight, Heart
} from 'lucide-react'

const socialLinks = [
  { icon: Github, href: '#', label: 'GitHub' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Twitter, href: '#', label: 'Twitter' },
]

const quickLinks = [
  { name: 'Soluções', href: '#solucoes' },
  { name: 'Demonstrações', href: '#showcase' }, 
  { name: 'Tecnologias', href: '#tecnologias' },
  { name: 'Processo', href: '#processo' },
  { name: 'Contato', href: '#contato' },
]

const services = [
  'Sites & Landing Pages',
  'Sistemas Web',
  'E-commerce',
  'Automação WhatsApp',
  'Integrações API',
  'Consultoria Digital',
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative bg-black border-t border-white/5 pt-24 pb-8 overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-t from-purple-950/20 via-transparent to-transparent" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-5 gap-12 mb-16">
          <div className="lg:col-span-2">
            <motion.a
              href="/"
              className="inline-flex items-center gap-3 mb-6 group"
              whileHover={{ scale: 1.02 }}
            >
              <div className="relative">
                <motion.div
                  className="absolute inset-0 bg-purple-600 rounded-xl blur-xl opacity-50"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <div>
                  <img src="plogo.png" alt="" className='w-20 h-20' />
                </div>
              </div>
              <div>
                <h2 className="text-3xl font-black tracking-tight">
                  <span className="text-white">PUL</span>
                  <span className="text-purple-500">SE</span>
                </h2>
                <p className="text-xs text-purple-400/80 tracking-[0.2em] uppercase">
                  Digital Future
                </p>
              </div>
            </motion.a>
            
            <p className="text-gray-400 mb-8 max-w-sm leading-relaxed">
              Transformando negócios através de soluções digitais inovadoras. 
              Seu sucesso é nossa missão.
            </p>
            
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-11 h-11 bg-white/5 hover:bg-purple-500/20 border border-white/10 hover:border-purple-500/50 rounded-xl flex items-center justify-center text-gray-400 hover:text-purple-400 transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-6">Navegação</h3>
            <ul className="space-y-4">
              {quickLinks.map((link, index) => (
                <motion.li
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <a
                    href={link.href}
                    className="group flex items-center text-gray-400 hover:text-white transition-colors"
                  >
                    <ArrowUpRight className="w-4 h-4 mr-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-purple-400" />
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-6">Serviços</h3>
            <ul className="space-y-4">
              {services.map((service, index) => (
                <motion.li
                  key={service}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <a
                    href="#"
                    className="group flex items-center text-gray-400 hover:text-white transition-colors"
                  >
                    <ArrowUpRight className="w-4 h-4 mr-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-purple-400" />
                    {service}
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-6">Contato</h3>
            <ul className="space-y-4">
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <a
                  href="mailto:contato@pulse.tech"
                  className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors group"
                >
                  <div className="w-10 h-10 bg-purple-500/10 rounded-lg flex items-center justify-center group-hover:bg-purple-500/20 transition-colors">
                    <Mail className="w-5 h-5 text-purple-400" />
                  </div>
                  <span>contato@pulse.tech</span>
                </a>
              </motion.li>
              
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
              >
                <a
                  href="tel:+5511999999999"
                  className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors group"
                >
                  <div className="w-10 h-10 bg-purple-500/10 rounded-lg flex items-center justify-center group-hover:bg-purple-500/20 transition-colors">
                    <Phone className="w-5 h-5 text-purple-400" />
                  </div>
                  <span>+55 (31) 99440-8863</span>
                </a>
              </motion.li>
              
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <div className="flex items-center gap-3 text-gray-400">
                  <div className="w-10 h-10 bg-purple-500/10 rounded-lg flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-purple-400" />
                  </div>
                  <span>Minas Gerais, Brasil</span>
                </div>
              </motion.li>
            </ul>
          </div>
        </div>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          className="h-px bg-linear-to-r from-transparent via-purple-500/30 to-transparent mb-8"
        />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-gray-500 text-sm flex items-center gap-1"
          >
            © {currentYear} Pulse. Feito com
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <Heart className="w-4 h-4 text-pink-500 fill-pink-500" />
            </motion.span>
            no Brasil.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex gap-6 text-sm"
          >
            <a href="#" className="text-gray-500 hover:text-purple-400 transition-colors">
              Política de Privacidade
            </a>
            <a href="#" className="text-gray-500 hover:text-purple-400 transition-colors">
              Termos de Uso
            </a>
          </motion.div>
        </div>
      </div>
    </footer>
  )
}