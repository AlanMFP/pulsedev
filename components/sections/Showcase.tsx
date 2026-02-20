'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
    Globe, Monitor, MessageSquare, ShoppingCart,
    BarChart3, Users, Bot, Smartphone, Layout,
    X, ExternalLink, Play, CheckCircle, ArrowRight,
    Zap, Database, Bell, Calendar
} from 'lucide-react'

// ============================================
// DADOS DOS PROJETOS DE DEMONSTRAÇÃO
// ============================================

const categories = [
    { id: 'all', label: 'Todos', icon: Layout },
    { id: 'sites', label: 'Sites', icon: Globe },
    { id: 'sistemas', label: 'Sistemas', icon: Monitor },
    { id: 'automacao', label: 'Automação', icon: Bot },
]

const showcaseItems = [
    // SITES
    {
        id: 1,
        category: 'sites',
        title: 'Landing Page Premium',
        subtitle: 'Alta conversão',
        description: 'Landing pages otimizadas para conversão com design futurista, animações suaves e performance extrema.',
        features: ['Animações interativas', 'Mobile-first', 'SEO otimizado', 'Carregamento < 1s'],
        color: '#a855f7',
        gradient: 'from-purple-600 to-pink-600',
        mockupType: 'landing',
        stats: { conversao: '12%', tempo: '3 dias', satisfacao: '100%' },
    },
    {
        id: 2,
        category: 'sites',
        title: 'E-commerce Moderno',
        subtitle: 'Loja completa',
        description: 'Lojas virtuais completas com carrinho, checkout, integração com pagamentos e gestão de pedidos.',
        features: ['Pagamento integrado', 'Gestão de estoque', 'Dashboard admin', 'Multi-moeda'],
        color: '#3b82f6',
        gradient: 'from-blue-600 to-cyan-600',
        mockupType: 'ecommerce',
        stats: { conversao: '8%', tempo: '15 dias', satisfacao: '98%' },
    },
    {
        id: 3,
        category: 'sites',
        title: 'Site Institucional',
        subtitle: 'Presença digital',
        description: 'Sites profissionais que transmitem credibilidade e fortalecem a identidade da sua marca.',
        features: ['Design exclusivo', 'Blog integrado', 'Formulários', 'Analytics'],
        color: '#10b981',
        gradient: 'from-emerald-600 to-teal-600',
        mockupType: 'institutional',
        stats: { conversao: '5%', tempo: '7 dias', satisfacao: '100%' },
    },
    // SISTEMAS
    {
        id: 4,
        category: 'sistemas',
        title: 'Dashboard Analytics',
        subtitle: 'Dados em tempo real',
        description: 'Painéis de controle inteligentes com gráficos interativos, KPIs e relatórios automatizados.',
        features: ['Gráficos interativos', 'Exportar PDF/Excel', 'Filtros avançados', 'Alertas automáticos'],
        color: '#f59e0b',
        gradient: 'from-amber-500 to-orange-600',
        mockupType: 'dashboard',
        stats: { usuarios: '500+', tempo: '20 dias', uptime: '99.9%' },
    },
    {
        id: 5,
        category: 'sistemas',
        title: 'CRM Personalizado',
        subtitle: 'Gestão de clientes',
        description: 'Sistema completo de gestão de relacionamento com clientes, vendas e funil de conversão.',
        features: ['Funil de vendas', 'Automação de tarefas', 'Integração email', 'Pipeline visual'],
        color: '#8b5cf6',
        gradient: 'from-violet-600 to-purple-600',
        mockupType: 'crm',
        stats: { usuarios: '200+', tempo: '30 dias', uptime: '99.9%' },
    },
    {
        id: 6,
        category: 'sistemas',
        title: 'Sistema de Agendamento',
        subtitle: 'Agenda inteligente',
        description: 'Plataforma de agendamentos online com calendário, lembretes e gestão de horários.',
        features: ['Calendário visual', 'Lembretes SMS/Email', 'Pagamento online', 'Multi-profissional'],
        color: '#ec4899',
        gradient: 'from-pink-500 to-rose-600',
        mockupType: 'scheduling',
        stats: { agendamentos: '1000+/mês', tempo: '15 dias', uptime: '99.9%' },
    },
    // AUTOMAÇÃO
    {
        id: 7,
        category: 'automacao',
        title: 'Chatbot Atendimento',
        subtitle: 'Suporte 24/7',
        description: 'Chatbot inteligente para WhatsApp que atende, tira dúvidas e qualifica leads automaticamente.',
        features: ['IA Conversacional', 'Respostas naturais', 'Transfere para humano', 'Analytics'],
        color: '#22d3ee',
        gradient: 'from-cyan-500 to-blue-600',
        mockupType: 'chatbot-support',
        stats: { mensagens: '5000+/mês', economia: '70%', satisfacao: '95%' },
    },
    {
        id: 8,
        category: 'automacao',
        title: 'Bot de Vendas',
        subtitle: 'Vendedor automático',
        description: 'Automação completa do processo de vendas via WhatsApp, do primeiro contato ao pagamento.',
        features: ['Catálogo integrado', 'Carrinho no chat', 'Pagamento PIX', 'Rastreio de pedidos'],
        color: '#10b981',
        gradient: 'from-green-500 to-emerald-600',
        mockupType: 'chatbot-sales',
        stats: { vendas: '300+/mês', conversao: '25%', tempo: '< 3min' },
    },
    {
        id: 9,
        category: 'automacao',
        title: 'Agendamento WhatsApp',
        subtitle: 'Agenda automática',
        description: 'Bot que permite clientes agendarem serviços diretamente pelo WhatsApp, 24 horas por dia.',
        features: ['Horários disponíveis', 'Confirmação automática', 'Lembretes', 'Reagendamento'],
        color: '#f59e0b',
        gradient: 'from-yellow-500 to-amber-600',
        mockupType: 'chatbot-scheduling',
        stats: { agendamentos: '500+/mês', noshow: '-80%', economia: '15h/sem' },
    },
]

// ============================================
// COMPONENTE DE MOCKUP VISUAL
// ============================================

function MockupPreview({ type, isActive }: { type: string; isActive: boolean }) {
    const mockups: Record<string, React.ReactNode> = {
        // Landing Page Mockup
        'landing': (
            <div className="w-full h-full bg-linear-to-br from-gray-900 to-black rounded-lg overflow-hidden p-3">
                <div className="h-3 bg-gray-800 rounded mb-3 flex items-center px-2 gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                    <div className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                </div>
                <div className="space-y-2">
                    <motion.div
                        className="h-8 bg-linear-to-r from-purple-600 to-pink-600 rounded"
                        animate={isActive ? { opacity: [0.5, 1, 0.5] } : {}}
                        transition={{ duration: 2, repeat: Infinity }}
                    />
                    <div className="h-2 bg-gray-700 rounded w-3/4" />
                    <div className="h-2 bg-gray-700 rounded w-1/2" />
                    <div className="flex gap-2 mt-4">
                        <motion.div
                            className="h-6 bg-purple-600 rounded flex-1"
                            animate={isActive ? { scale: [1, 1.02, 1] } : {}}
                            transition={{ duration: 1.5, repeat: Infinity }}
                        />
                        <div className="h-6 bg-gray-700 rounded flex-1" />
                    </div>
                </div>
            </div>
        ),

        // E-commerce Mockup
        'ecommerce': (
            <div className="w-full h-full bg-linear-to-br from-gray-900 to-black rounded-lg overflow-hidden p-3">
                <div className="h-3 bg-gray-800 rounded mb-3 flex items-center justify-between px-2">
                    <div className="flex gap-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                        <div className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                    </div>
                    <ShoppingCart className="w-2.5 h-2.5 text-blue-400" />
                </div>
                <div className="grid grid-cols-3 gap-2">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                        <motion.div
                            key={i}
                            className="aspect-square bg-linear-to-br from-gray-800 to-gray-700 rounded"
                            animate={isActive ? {
                                borderColor: ['rgba(59,130,246,0)', 'rgba(59,130,246,0.5)', 'rgba(59,130,246,0)']
                            } : {}}
                            transition={{ duration: 2, delay: i * 0.2, repeat: Infinity }}
                            style={{ border: '1px solid transparent' }}
                        />
                    ))}
                </div>
            </div>
        ),

        // Institutional Mockup
        'institutional': (
            <div className="w-full h-full bg-linear-to-br from-gray-900 to-black rounded-lg overflow-hidden p-3">
                <div className="h-3 bg-gray-800 rounded mb-3" />
                <motion.div
                    className="h-12 bg-linear-to-r from-emerald-600/30 to-teal-600/30 rounded mb-2"
                    animate={isActive ? { opacity: [0.5, 1, 0.5] } : {}}
                    transition={{ duration: 3, repeat: Infinity }}
                />
                <div className="space-y-1.5">
                    <div className="h-1.5 bg-gray-700 rounded w-full" />
                    <div className="h-1.5 bg-gray-700 rounded w-4/5" />
                    <div className="h-1.5 bg-gray-700 rounded w-3/5" />
                </div>
                <div className="flex gap-2 mt-3">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="flex-1 h-8 bg-gray-800 rounded" />
                    ))}
                </div>
            </div>
        ),

        // Dashboard Mockup
        'dashboard': (
            <div className="w-full h-full bg-linear-to-br from-gray-900 to-black rounded-lg overflow-hidden p-3">
                <div className="flex gap-2 mb-3">
                    {[1, 2, 3].map((i) => (
                        <motion.div
                            key={i}
                            className="flex-1 h-6 bg-linear-to-r from-amber-600/30 to-orange-600/30 rounded flex items-center justify-center"
                            animate={isActive ? { opacity: [0.5, 1, 0.5] } : {}}
                            transition={{ duration: 2, delay: i * 0.3, repeat: Infinity }}
                        >
                            <BarChart3 className="w-3 h-3 text-amber-500" />
                        </motion.div>
                    ))}
                </div>
                <div className="h-16 bg-gray-800 rounded mb-2 flex items-end justify-around px-2 pb-1">
                    {[40, 65, 45, 80, 55, 70, 60].map((h, i) => (
                        <motion.div
                            key={i}
                            className="w-2 bg-linear-to-t from-amber-600 to-yellow-500 rounded-t"
                            initial={{ height: 0 }}
                            animate={isActive ? { height: `${h}%` } : { height: `${h * 0.5}%` }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                        />
                    ))}
                </div>
                <div className="flex gap-2">
                    <div className="flex-1 h-6 bg-gray-800 rounded" />
                    <div className="flex-1 h-6 bg-gray-800 rounded" />
                </div>
            </div>
        ),

        // CRM Mockup
        'crm': (
            <div className="w-full h-full bg-linear-to-br from-gray-900 to-black rounded-lg overflow-hidden p-3">
                <div className="flex items-center gap-2 mb-3">
                    <Users className="w-3 h-3 text-violet-400" />
                    <div className="h-2 bg-gray-700 rounded flex-1" />
                </div>
                <div className="space-y-2">
                    {[1, 2, 3].map((i) => (
                        <motion.div
                            key={i}
                            className="h-7 bg-gray-800 rounded flex items-center gap-2 px-2"
                            animate={isActive ? {
                                x: [0, 5, 0],
                                backgroundColor: ['rgb(31,41,55)', 'rgb(55,48,107)', 'rgb(31,41,55)']
                            } : {}}
                            transition={{ duration: 2, delay: i * 0.3, repeat: Infinity }}
                        >
                            <div className="w-4 h-4 rounded-full bg-linear-to-r from-violet-500 to-purple-500" />
                            <div className="flex-1">
                                <div className="h-1.5 bg-gray-600 rounded w-2/3 mb-1" />
                                <div className="h-1 bg-gray-700 rounded w-1/2" />
                            </div>
                            <div className="w-8 h-2 bg-green-600/30 rounded text-[6px] text-green-400 flex items-center justify-center">
                                Ativo
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        ),

        // Scheduling Mockup
        'scheduling': (
            <div className="w-full h-full bg-linear-to-br from-gray-900 to-black rounded-lg overflow-hidden p-3">
                <div className="flex items-center justify-between mb-2">
                    <Calendar className="w-3 h-3 text-pink-400" />
                    <div className="text-[8px] text-gray-400">Dezembro 2024</div>
                </div>
                <div className="grid grid-cols-7 gap-0.5 mb-2">
                    {[...Array(31)].map((_, i) => (
                        <motion.div
                            key={i}
                            className={`aspect-square rounded text-[6px] flex items-center justify-center ${[5, 12, 18, 25].includes(i)
                                    ? 'bg-pink-600/50 text-white'
                                    : 'bg-gray-800 text-gray-500'
                                }`}
                            animate={isActive && [5, 12, 18, 25].includes(i) ? {
                                scale: [1, 1.1, 1]
                            } : {}}
                            transition={{ duration: 1, delay: i * 0.05, repeat: Infinity }}
                        >
                            {i + 1}
                        </motion.div>
                    ))}
                </div>
            </div>
        ),

        // Chatbot Support Mockup
        'chatbot-support': (
            <div className="w-full h-full bg-linear-to-br from-gray-900 to-black rounded-lg overflow-hidden p-3">
                <div className="flex items-center gap-2 mb-3 pb-2 border-b border-gray-800">
                    <div className="w-4 h-4 bg-linear-to-r from-cyan-500 to-blue-500 rounded-full" />
                    <span className="text-[8px] text-white">Assistente Virtual</span>
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full ml-auto" />
                </div>
                <div className="space-y-2">
                    <motion.div
                        className="bg-cyan-600/20 rounded-lg p-1.5 max-w-[80%]"
                        animate={isActive ? { opacity: [0.5, 1, 0.5] } : {}}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        <p className="text-[7px] text-cyan-100">Olá! Como posso ajudar?</p>
                    </motion.div>
                    <motion.div
                        className="bg-gray-700 rounded-lg p-1.5 max-w-[70%] ml-auto"
                        initial={{ opacity: 0, x: 20 }}
                        animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0.5 }}
                        transition={{ delay: 0.5 }}
                    >
                        <p className="text-[7px] text-gray-300">Preciso de ajuda com...</p>
                    </motion.div>
                    <motion.div
                        className="bg-cyan-600/20 rounded-lg p-1.5 max-w-[85%]"
                        initial={{ opacity: 0 }}
                        animate={isActive ? { opacity: 1 } : { opacity: 0.5 }}
                        transition={{ delay: 1 }}
                    >
                        <p className="text-[7px] text-cyan-100">Claro! Deixe-me verificar isso para você...</p>
                    </motion.div>
                </div>
            </div>
        ),

        // Chatbot Sales Mockup
        'chatbot-sales': (
            <div className="w-full h-full bg-linear-to-br from-gray-900 to-black rounded-lg overflow-hidden p-3">
                <div className="flex items-center gap-2 mb-3 pb-2 border-b border-gray-800">
                    <ShoppingCart className="w-3 h-3 text-green-400" />
                    <span className="text-[8px] text-white">Loja WhatsApp</span>
                </div>
                <div className="space-y-2">
                    <div className="bg-gray-800 rounded p-1.5 flex items-center gap-2">
                        <div className="w-6 h-6 bg-linear-to-r from-green-600 to-emerald-600 rounded" />
                        <div className="flex-1">
                            <div className="h-1.5 bg-gray-600 rounded w-2/3 mb-1" />
                            <div className="text-[7px] text-green-400">R$ 99,90</div>
                        </div>
                        <motion.div
                            className="w-4 h-4 bg-green-600 rounded flex items-center justify-center"
                            animate={isActive ? { scale: [1, 1.2, 1] } : {}}
                            transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 1 }}
                        >
                            <span className="text-[8px] text-white">+</span>
                        </motion.div>
                    </div>
                    <motion.div
                        className="bg-green-600/20 rounded-lg p-1.5"
                        animate={isActive ? { opacity: [0.5, 1, 0.5] } : {}}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        <p className="text-[7px] text-green-100">✅ Adicionado ao carrinho!</p>
                        <p className="text-[6px] text-green-300 mt-0.5">Envie "PAGAR" para finalizar</p>
                    </motion.div>
                </div>
            </div>
        ),

        // Chatbot Scheduling Mockup
        'chatbot-scheduling': (
            <div className="w-full h-full bg-linear-to-br from-gray-900 to-black rounded-lg overflow-hidden p-3">
                <div className="flex items-center gap-2 mb-3 pb-2 border-b border-gray-800">
                    <Calendar className="w-3 h-3 text-amber-400" />
                    <span className="text-[8px] text-white">Agendamento</span>
                </div>
                <div className="space-y-2">
                    <div className="bg-amber-600/20 rounded-lg p-1.5">
                        <p className="text-[7px] text-amber-100">Escolha um horário:</p>
                    </div>
                    <div className="grid grid-cols-3 gap-1">
                        {['09:00', '10:30', '14:00'].map((time, i) => (
                            <motion.div
                                key={time}
                                className="bg-gray-800 rounded p-1 text-center"
                                animate={isActive ? {
                                    backgroundColor: i === 1 ? ['rgb(31,41,55)', 'rgb(180,83,9)', 'rgb(31,41,55)'] : undefined
                                } : {}}
                                transition={{ duration: 1, delay: i * 0.2, repeat: Infinity }}
                            >
                                <span className="text-[7px] text-gray-300">{time}</span>
                            </motion.div>
                        ))}
                    </div>
                    <motion.div
                        className="bg-green-600/20 rounded-lg p-1.5"
                        initial={{ opacity: 0 }}
                        animate={isActive ? { opacity: [0, 1, 1] } : { opacity: 0 }}
                        transition={{ duration: 1, delay: 1.5, repeat: Infinity, repeatDelay: 2 }}
                    >
                        <p className="text-[7px] text-green-100">✅ Agendado com sucesso!</p>
                    </motion.div>
                </div>
            </div>
        ),
    }

    return (
        <div className="w-full h-48 sm:h-56">
            {mockups[type] || mockups['landing']}
        </div>
    )
}

// ============================================
// MODAL DE DETALHES
// ============================================

function ShowcaseModal({
    item,
    isOpen,
    onClose
}: {
    item: typeof showcaseItems[0] | null
    isOpen: boolean
    onClose: () => void
}) {
    if (!item) return null

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-100 flex items-center justify-center p-4"
                    onClick={onClose}
                >
                    {/* Backdrop */}
                    <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

                    {/* Modal */}
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.9, opacity: 0, y: 20 }}
                        transition={{ type: 'spring', damping: 25 }}
                        onClick={(e) => e.stopPropagation()}
                        className="relative w-full max-w-2xl bg-gray-950 border border-gray-800 rounded-2xl overflow-hidden"
                    >
                        {/* Glow */}
                        <div
                            className="absolute -top-40 -right-40 w-80 h-80 rounded-full blur-[100px] opacity-30 pointer-events-none"
                            style={{ backgroundColor: item.color }}
                        />

                        {/* Close Button */}
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 z-10 w-10 h-10 bg-gray-900/80 hover:bg-gray-800 rounded-full flex items-center justify-center transition-colors"
                        >
                            <X className="w-5 h-5 text-gray-400" />
                        </button>

                        {/* Content */}
                        <div className="p-6 sm:p-8">
                            {/* Header */}
                            <div className="flex items-start gap-6 mb-6">
                                <div className="w-32 h-32 sm:w-40 sm:h-40 shrink-0">
                                    <MockupPreview type={item.mockupType} isActive={true} />
                                </div>

                                <div className="flex-1">
                                    <span
                                        className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-3"
                                        style={{ backgroundColor: `${item.color}20`, color: item.color }}
                                    >
                                        {item.subtitle}
                                    </span>
                                    <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                                        {item.title}
                                    </h3>
                                    <p className="text-gray-400">
                                        {item.description}
                                    </p>
                                </div>
                            </div>

                            {/* Features */}
                            <div className="mb-6">
                                <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
                                    Recursos Inclusos
                                </h4>
                                <div className="grid grid-cols-2 gap-3">
                                    {item.features.map((feature, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: i * 0.1 }}
                                            className="flex items-center gap-2"
                                        >
                                            <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />
                                            <span className="text-sm text-gray-300">{feature}</span>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>

                            {/* Stats */}
                            <div className="grid grid-cols-3 gap-4 mb-6 p-4 bg-gray-900/50 rounded-xl">
                                {Object.entries(item.stats).map(([key, value], i) => (
                                    <motion.div
                                        key={key}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.3 + i * 0.1 }}
                                        className="text-center"
                                    >
                                        <div
                                            className="text-2xl font-bold"
                                            style={{ color: item.color }}
                                        >
                                            {value}
                                        </div>
                                        <div className="text-xs text-gray-500 capitalize">
                                            {key.replace(/([A-Z])/g, ' $1').trim()}
                                        </div>
                                    </motion.div>
                                ))}
                            </div>

                            {/* CTA */}
                            <div className="flex gap-4">
                                <button
                                    onClick={() => {
                                        const msg = encodeURIComponent(`Olá! Tenho interesse em: ${item.title}\n\nGostaria de mais informações.`)
                                        window.open(`https://wa.me/5531994408863?text=${msg}`, '_blank')
                                        onClose()
                                    }}
                                    className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-white transition-all hover:scale-[1.02] bg-linear-to-r ${item.gradient}`}
                                >
                                    <MessageSquare className="w-5 h-5" />
                                    Quero esse projeto
                                </button>
                                <button
                                    onClick={onClose}
                                    className="px-6 py-3 rounded-xl font-semibold text-gray-400 bg-gray-900 hover:bg-gray-800 transition-colors"
                                >
                                    Voltar
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}

// ============================================
// CARD DO SHOWCASE
// ============================================

function ShowcaseCard({
    item,
    onClick
}: {
    item: typeof showcaseItems[0]
    onClick: () => void
}) {
    const [isHovered, setIsHovered] = useState(false)

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            onClick={onClick}
            className="group cursor-pointer"
        >
            <div className="relative bg-gray-950 border border-gray-800 group-hover:border-gray-700 rounded-2xl overflow-hidden transition-all duration-300">
                {/* Glow Effect */}
                <motion.div
                    className="absolute -inset-1 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                        background: `radial-gradient(circle at 50% 50%, ${item.color}20, transparent 70%)`,
                        filter: 'blur(20px)'
                    }}
                />

                {/* Mockup Preview */}
                <div className="relative p-4 pb-0">
                    <MockupPreview type={item.mockupType} isActive={isHovered} />
                </div>

                {/* Content */}
                <div className="relative p-5">
                    {/* Category Badge */}
                    <span
                        className="inline-block px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider mb-3"
                        style={{ backgroundColor: `${item.color}20`, color: item.color }}
                    >
                        {item.subtitle}
                    </span>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-linear-to-r group-hover:bg-clip-text transition-all duration-300"
                        style={{
                            backgroundImage: isHovered ? `linear-gradient(to right, ${item.color}, #fff)` : undefined
                        }}
                    >
                        {item.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-gray-500 group-hover:text-gray-400 transition-colors line-clamp-2 mb-4">
                        {item.description}
                    </p>

                    {/* Action */}
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-400 group-hover:text-white transition-colors flex items-center gap-1">
                            Ver detalhes
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </span>

                        <div className="flex items-center gap-1">
                            {item.features.slice(0, 2).map((_, i) => (
                                <div
                                    key={i}
                                    className="w-1.5 h-1.5 rounded-full"
                                    style={{ backgroundColor: item.color }}
                                />
                            ))}
                        </div>
                    </div>
                </div>

                {/* Corner Decoration */}
                <div
                    className="absolute top-0 right-0 w-20 h-20 opacity-10 group-hover:opacity-20 transition-opacity"
                    style={{
                        background: `linear-gradient(135deg, transparent 50%, ${item.color} 50%)`
                    }}
                />
            </div>
        </motion.div>
    )
}

// ============================================
// SEÇÃO PRINCIPAL
// ============================================

export default function Showcase() {
    const [activeCategory, setActiveCategory] = useState('all')
    const [selectedItem, setSelectedItem] = useState<typeof showcaseItems[0] | null>(null)

    const filteredItems = activeCategory === 'all'
        ? showcaseItems
        : showcaseItems.filter(item => item.category === activeCategory)

    return (
        <section id="showcase" className="py-32 relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-linear-to-b from-black via-purple-950/5 to-black" />

            <div className="container mx-auto px-6 relative z-10">
                {/* Header */}
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/30 rounded-full mb-6"
                    >
                        <Play className="w-4 h-4 text-purple-400" />
                        <span className="text-purple-400 font-semibold text-sm uppercase tracking-wider">
                            Demonstrações
                        </span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl sm:text-5xl md:text-6xl font-black mb-6"
                    >
                        <span className="text-white">Veja o que podemos</span>
                        <br />
                        <span className="bg-linear-to-r from-purple-400 via-pink-500 to-cyan-400 bg-clip-text text-transparent">
                            Criar para Você
                        </span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-xl text-gray-400 max-w-2xl mx-auto"
                    >
                        Explore exemplos de sites, sistemas e automações que desenvolvemos
                    </motion.p>
                </div>

                {/* Category Filters */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-wrap justify-center gap-3 mb-12"
                >
                    {categories.map((category) => (
                        <button
                            key={category.id}
                            onClick={() => setActiveCategory(category.id)}
                            className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-medium transition-all duration-300 ${activeCategory === category.id
                                    ? 'bg-linear-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/25'
                                    : 'bg-gray-900 text-gray-400 hover:bg-gray-800 hover:text-white'
                                }`}
                        >
                            <category.icon className="w-4 h-4" />
                            {category.label}
                        </button>
                    ))}
                </motion.div>

                {/* Grid */}
                <motion.div
                    layout
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    <AnimatePresence mode="popLayout">
                        {filteredItems.map((item) => (
                            <motion.div
                                key={item.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                            >
                                <ShowcaseCard
                                    item={item}
                                    onClick={() => setSelectedItem(item)}
                                />
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {/* Bottom CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mt-16"
                >
                    <p className="text-gray-500 mb-4">
                        Não encontrou o que procura?
                    </p>
                    <button
                        onClick={() => {
                            const msg = encodeURIComponent('Olá! Gostaria de um projeto personalizado.')
                            window.open(`https://wa.me/5531994408863?text=${msg}`, '_blank')
                        }}
                        className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 hover:bg-gray-800 border border-gray-700 rounded-xl text-white font-semibold transition-all hover:scale-105"
                    >
                        <MessageSquare className="w-5 h-5" />
                        Solicitar projeto personalizado
                    </button>
                </motion.div>
            </div>

            {/* Modal */}
            <ShowcaseModal
                item={selectedItem}
                isOpen={!!selectedItem}
                onClose={() => setSelectedItem(null)}
            />
        </section>
    )
}