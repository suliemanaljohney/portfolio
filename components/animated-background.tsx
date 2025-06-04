"use client"

import { useEffect, useRef } from "react"
import { useTheme } from "next-themes"

export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { theme } = useTheme()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const isDark = theme === "dark"

    // Set canvas dimensions
    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    // Color palette for particles
    const colors = [
      "rgba(139, 92, 246, 0.6)", // Purple
      "rgba(59, 130, 246, 0.6)", // Blue
      "rgba(16, 185, 129, 0.6)", // Green
      "rgba(245, 158, 11, 0.6)", // Yellow
      "rgba(239, 68, 68, 0.6)", // Red
      "rgba(236, 72, 153, 0.6)", // Pink
      "rgba(14, 165, 233, 0.6)", // Sky blue
      "rgba(168, 85, 247, 0.6)", // Violet
      "rgba(34, 197, 94, 0.6)", // Emerald
      "rgba(251, 146, 60, 0.6)", // Orange
      "rgba(99, 102, 241, 0.6)", // Indigo
      "rgba(6, 182, 212, 0.6)", // Cyan
    ]

    // Particle class
    class Particle {
      x: number
      y: number
      size: number
      speedX: number
      speedY: number
      color: string
      baseColor: string
      opacity: number
      pulseSpeed: number
      angle: number

      constructor() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.size = Math.random() * 4 + 2
        this.speedX = (Math.random() - 0.5) * 2
        this.speedY = (Math.random() - 0.5) * 2
        this.baseColor = colors[Math.floor(Math.random() * colors.length)]
        this.color = this.baseColor
        this.opacity = Math.random() * 0.5 + 0.3
        this.pulseSpeed = Math.random() * 0.02 + 0.01
        this.angle = 0
      }

      update() {
        this.x += this.speedX
        this.y += this.speedY
        this.angle += this.pulseSpeed

        // Pulse effect
        const pulse = Math.sin(this.angle) * 0.3 + 0.7
        this.opacity = (Math.random() * 0.3 + 0.4) * pulse

        // Update color with opacity
        this.color = this.baseColor.replace(/[\d.]+\)$/g, `${this.opacity})`)

        // Bounce off edges
        if (this.x > canvas.width || this.x < 0) {
          this.speedX = -this.speedX
          this.x = Math.max(0, Math.min(canvas.width, this.x))
        }
        if (this.y > canvas.height || this.y < 0) {
          this.speedY = -this.speedY
          this.y = Math.max(0, Math.min(canvas.height, this.y))
        }
      }

      draw() {
        // Draw particle with glow effect
        ctx.save()
        ctx.globalAlpha = this.opacity

        // Outer glow
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size * 2, 0, Math.PI * 2)
        ctx.fillStyle = this.color.replace(/[\d.]+\)$/g, `${this.opacity * 0.2})`)
        ctx.fill()

        // Inner particle
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fillStyle = this.color
        ctx.fill()

        ctx.restore()
      }
    }

    // Create particles
    const particlesArray: Particle[] = []
    const numberOfParticles = Math.min(80, Math.floor((canvas.width * canvas.height) / 12000))

    for (let i = 0; i < numberOfParticles; i++) {
      particlesArray.push(new Particle())
    }

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Draw and connect particles
      for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update()
        particlesArray[i].draw()

        // Connect nearby particles with colored lines
        for (let j = i + 1; j < particlesArray.length; j++) {
          const dx = particlesArray[i].x - particlesArray[j].x
          const dy = particlesArray[i].y - particlesArray[j].y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 120) {
            const opacity = (1 - distance / 120) * 0.3

            // Create gradient line between particles
            const gradient = ctx.createLinearGradient(
              particlesArray[i].x,
              particlesArray[i].y,
              particlesArray[j].x,
              particlesArray[j].y,
            )

            gradient.addColorStop(0, particlesArray[i].color.replace(/[\d.]+\)$/g, `${opacity})`))
            gradient.addColorStop(1, particlesArray[j].color.replace(/[\d.]+\)$/g, `${opacity})`))

            ctx.beginPath()
            ctx.strokeStyle = gradient
            ctx.lineWidth = 1
            ctx.moveTo(particlesArray[i].x, particlesArray[i].y)
            ctx.lineTo(particlesArray[j].x, particlesArray[j].y)
            ctx.stroke()
          }
        }
      }

      requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
    }
  }, [theme])

  return <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none" />
}
