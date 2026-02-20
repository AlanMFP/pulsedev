'use client'

import { useEffect, useRef, ReactNode } from 'react'
import type { JSX } from 'react'

interface Particle {
    x: number
    y: number
    vx: number
    vy: number
    radius: number
    color: string
    originalX: number
    originalY: number
}

export default function ParticleField() {
    const canvasRef = useRef<HTMLCanvasElement>(null)

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext('2d')
        if (!ctx) return

        let animationId: number
        let particles: Particle[] = []
        const mouse = { x: -1000, y: -1000, radius: 150 }

        const resize = () => {
            canvas.width = window.innerWidth
            canvas.height = window.innerHeight
            initParticles()
        }

        const initParticles = () => {
            particles = []
            const spacing = 40
            const cols = Math.ceil(canvas.width / spacing)
            const rows = Math.ceil(canvas.height / spacing)

            for (let i = 0; i < cols; i++) {
                for (let j = 0; j < rows; j++) {
                    if (Math.random() > 0.6) {
                        const x = i * spacing
                        const y = j * spacing
                        particles.push({
                            x,
                            y,
                            originalX: x,
                            originalY: y,
                            vx: 0,
                            vy: 0,
                            radius: Math.random() * 2 + 0.5,
                            color: ['#a855f7', '#3b82f6', '#ec4899', '#22d3ee'][Math.floor(Math.random() * 4)],
                        })
                    }
                }
            }
        }

        const animate = () => {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.1)'
            ctx.fillRect(0, 0, canvas.width, canvas.height)

            particles.forEach((p) => {
                const dx = mouse.x - p.x
                const dy = mouse.y - p.y
                const distance = Math.sqrt(dx * dx + dy * dy)

                if (distance < mouse.radius) {
                    const force = (mouse.radius - distance) / mouse.radius
                    const angle = Math.atan2(dy, dx)
                    p.vx -= Math.cos(angle) * force * 3
                    p.vy -= Math.sin(angle) * force * 3
                }

                p.vx += (p.originalX - p.x) * 0.02
                p.vy += (p.originalY - p.y) * 0.02
                p.vx *= 0.95
                p.vy *= 0.95
                p.x += p.vx
                p.y += p.vy

                ctx.beginPath()
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
                ctx.fillStyle = p.color
                ctx.shadowBlur = 10
                ctx.shadowColor = p.color
                ctx.fill()

                particles.forEach((p2) => {
                    const dx2 = p.x - p2.x
                    const dy2 = p.y - p2.y
                    const dist = Math.sqrt(dx2 * dx2 + dy2 * dy2)

                    if (dist < 80) {
                        ctx.beginPath()
                        ctx.moveTo(p.x, p.y)
                        ctx.lineTo(p2.x, p2.y)
                        ctx.strokeStyle = `rgba(168, 85, 247, ${0.15 * (1 - dist / 80)})`
                        ctx.lineWidth = 0.5
                        ctx.stroke()
                    }
                })
            })

            ctx.shadowBlur = 0
            animationId = requestAnimationFrame(animate)
        }

        const handleMouseMove = (e: MouseEvent) => {
            mouse.x = e.clientX
            mouse.y = e.clientY
        }

        const handleMouseLeave = () => {
            mouse.x = -1000
            mouse.y = -1000
        }

        resize()
        animate()

        window.addEventListener('resize', resize)
        window.addEventListener('mousemove', handleMouseMove)
        window.addEventListener('mouseleave', handleMouseLeave)

        return () => {
            cancelAnimationFrame(animationId)
            window.removeEventListener('resize', resize)
            window.removeEventListener('mousemove', handleMouseMove)
            window.removeEventListener('mouseleave', handleMouseLeave)
        }
    }, [])

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 z-0"
            style={{
                background: 'radial-gradient(ellipse at center, #0f0520 0%, #000000 70%)',
            }}
        />
    )
}