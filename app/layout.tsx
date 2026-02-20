import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
})


export const metadata: Metadata = {
  title: 'Pulse Tech | Transformação Digital do Futuro',
  description: 'Desenvolvemos sites futuristas, sistemas web escaláveis e automações inteligentes para WhatsApp que revolucionam a forma como você faz negócios.',
  keywords: ['desenvolvimento web', 'automação whatsapp', 'sistemas web', 'transformação digital'],
  authors: [{ name: 'Pulse Tech' }],
  icons: {
    icon: '/plogo.png',
    shortcut: '/plogo.png',
    apple: '/plogo.png',
  },
}


export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#8b5cf6',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body className={`${inter.className} antialiased bg-black text-white`}>
        {children}
      </body>
    </html>
  )
}