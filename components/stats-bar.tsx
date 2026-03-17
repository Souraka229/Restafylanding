"use client"

import { useRef, useEffect, useState } from "react"
import { useInView } from "@/hooks/use-in-view"

interface StatProps {
  value: number
  suffix: string
  label: string
  delay: number
  isInView: boolean
}

function AnimatedStat({ value, suffix, label, delay, isInView }: StatProps) {
  const [count, setCount] = useState(0)
  const hasAnimated = useRef(false)

  useEffect(() => {
    if (!isInView || hasAnimated.current) return
    hasAnimated.current = true

    const duration = 2000
    const startTime = Date.now()
    const startDelay = delay

    const timer = setTimeout(() => {
      const animate = () => {
        const elapsed = Date.now() - startTime - startDelay
        const progress = Math.min(elapsed / duration, 1)
        
        // Easing function for smooth animation
        const eased = 1 - Math.pow(1 - progress, 4)
        setCount(Math.floor(eased * value))

        if (progress < 1) {
          requestAnimationFrame(animate)
        }
      }
      animate()
    }, startDelay)

    return () => clearTimeout(timer)
  }, [isInView, value, delay])

  return (
    <div className="text-center">
      <div 
        className="text-4xl md:text-5xl font-bold tracking-tight mb-2"
        style={{ 
          fontFamily: 'var(--font-syne), system-ui',
          color: 'var(--brand)',
        }}
      >
        {count}{suffix}
      </div>
      <div 
        className="text-sm font-medium whitespace-pre-line"
        style={{ color: 'rgba(255,255,255,0.5)' }}
      >
        {label}
      </div>
    </div>
  )
}

const stats = [
  { value: 10000, suffix: "+", label: "Utilisateurs\nactifs" },
  { value: 99, suffix: "%", label: "Satisfaction\nclient" },
  { value: 24, suffix: "h", label: "Support\n24/7" },
]

export function StatsBar() {
  const { ref, isInView } = useInView()
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      setMousePos({
        x: ((e.clientX - rect.left) / rect.width) * 100,
        y: ((e.clientY - rect.top) / rect.height) * 100,
      })
    }

    const container = containerRef.current
    if (container) {
      container.addEventListener('mousemove', handleMouseMove)
      return () => container.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  return (
    <section
      ref={(el) => {
        (ref as React.MutableRefObject<HTMLDivElement | null>).current = el
        containerRef.current = el
      }}
      className="px-6 -mt-8 relative z-20"
    >
      <div
        className="max-w-5xl mx-auto rounded-3xl px-8 md:px-16 py-12 grid grid-cols-2 md:grid-cols-4 gap-10 relative overflow-hidden"
        style={{
          backgroundColor: 'var(--ink)',
          opacity: isInView ? 1 : 0,
          transform: isInView ? 'translateY(0) scale(1)' : 'translateY(40px) scale(0.95)',
          transition: 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        {/* Subtle gradient that follows mouse */}
        <div 
          className="absolute inset-0 pointer-events-none transition-all duration-700"
          style={{
            background: `radial-gradient(circle at ${mousePos.x}% ${mousePos.y}%, rgba(234,88,12,0.15) 0%, transparent 50%)`,
          }}
        />

        {stats.map((stat, i) => (
          <div 
            key={stat.label} 
            className="relative"
            style={{
              opacity: isInView ? 1 : 0,
              transform: isInView ? 'translateY(0)' : 'translateY(20px)',
              transition: `all 0.6s ease ${0.2 + i * 0.1}s`,
            }}
          >
            <AnimatedStat
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              delay={i * 150}
              isInView={isInView}
            />
            
            {/* Separator line */}
            {i < stats.length - 1 && (
              <div 
                className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 w-px h-16"
                style={{ backgroundColor: 'rgba(255,255,255,0.08)' }}
              />
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
