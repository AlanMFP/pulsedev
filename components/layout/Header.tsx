'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Zap, Menu, X, MessageSquare } from 'lucide-react'
import MagneticButton from '../ui/MagneticButton'

const menuItems = [
  { name: 'Soluções', href: '#solucoes' },
  { name: 'Demonstrações', href: '#showcase' }, 
  { name: 'Tecnologias', href: '#tecnologias' },
  { name: 'Processo', href: '#processo' },
  { name: 'Contato', href: '#contato' },
]


const WHATSAPP_CONFIG = {
  numero: '5531994408863', 
  mensagem: ` *Olá, Pulse!*

Vi o site e gostaria de iniciar um projeto.

Podemos conversar?`
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenu, setMobileMenu] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Função para abrir WhatsApp
  const handleIniciarProjeto = () => {
    const mensagemFormatada = encodeURIComponent(WHATSAPP_CONFIG.mensagem)
    const urlWhatsApp = `https://wa.me/${WHATSAPP_CONFIG.numero}?text=${mensagemFormatada}`
    
    // Abre em nova aba
    window.open(urlWhatsApp, '_blank')
    
    // Fecha menu mobile se estiver aberto
    setMobileMenu(false)

    // Analytics (opcional - descomente se usar Google Analytics ou similar)
    // if (typeof window.gtag !== 'undefined') {
    //   window.gtag('event', 'click', {
    //     event_category: 'CTA',
    //     event_label: 'Iniciar Projeto - Header'
    //   })
    // }
  }

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-black/90 backdrop-blur-xl border-b border-white/5 shadow-lg shadow-purple-500/5'
            : 'bg-transparent'
        }`}
      >
        <nav className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <motion.a
              href="/"
              className="flex items-center gap-3 group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="relative">
                <motion.div
                  className="absolute inset-0 bg-purple-600 rounded-xl blur-xl opacity-10 group-hover:opacity-80"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <div className="relative">
                  <img 
                    src="/plogo.png" 
                    alt="Pulse Logo" 
                    className="w-12 h-12 object-contain" 
                  />git branch -M main
                </div>
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight">
                  <span className="text-white">PUL</span>
                  <span className="text-purple-500">SE</span>
                </h1>
                <p className="text-[10px] text-purple-400/80 tracking-[0.25em] uppercase">
                  Digital Future
                </p>
              </div>
            </motion.a>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center gap-8">
              {menuItems.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className="relative text-gray-400 hover:text-white transition-colors duration-300 group"
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-linear-to-r from-purple-500 to-blue-500 group-hover:w-full transition-all duration-300" />
                </motion.a>
              ))}
              
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
              >
                <MagneticButton size="sm" onClick={handleIniciarProjeto}>
                  <MessageSquare className="w-4 h-4" />
                  Solicitar Projeto
                </MagneticButton>
              </motion.div>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setMobileMenu(!mobileMenu)}
              className="lg:hidden relative w-10 h-10 flex items-center justify-center"
              aria-label="Menu"
            >
              <AnimatePresence mode="wait">
                {mobileMenu ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X className="w-6 h-6 text-purple-400" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu className="w-6 h-6 text-purple-400" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenu && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            {/* Backdrop */}
            <motion.div 
              className="absolute inset-0 bg-black/90 backdrop-blur-xl"
              onClick={() => setMobileMenu(false)}
            />
            
            {/* Menu Panel */}
            <motion.nav
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 bottom-0 w-full max-w-sm bg-linear-to-b from-purple-950/50 via-black to-black border-l border-purple-500/20 p-8 pt-24"
            >
              <div className="space-y-6">
                {/* Menu Items */}
                {menuItems.map((item, index) => (
                  <motion.a
                    key={item.name}
                    href={item.href}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * index }}
                    onClick={() => setMobileMenu(false)}
                    className="block text-2xl font-semibold text-gray-400 hover:text-white transition-colors relative group"
                  >
                    <span className="flex items-center gap-3">
                      <span className="w-0 h-0.5 bg-purple-500 group-hover:w-6 transition-all duration-300" />
                      {item.name}
                    </span>
                  </motion.a>
                ))}
                
                {/* CTA Button */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="pt-6"
                >
                  <MagneticButton 
                    size="lg" 
                    className="w-full justify-center"
                    onClick={handleIniciarProjeto}
                  >
                    <MessageSquare className="w-5 h-5" />
                    Iniciar Projeto
                  </MagneticButton>
                </motion.div>

                {/* Info adicional no menu mobile */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7 }}
                  className="pt-8 border-t border-gray-800"
                >
                  <p className="text-sm text-gray-500 mb-2">Fale conosco</p>
                  <a 
                    href={`https://wa.me/${WHATSAPP_CONFIG.numero}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span className="text-sm">WhatsApp</span>
                  </a>
                </motion.div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute bottom-8 left-8 right-8">
                <div className="h-px bg-linear-to-r from-transparent via-purple-500/50 to-transparent" />
                <p className="text-xs text-gray-600 text-center mt-4">
                  Pulse © 2024 - Digital Future
                </p>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}