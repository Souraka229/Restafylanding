"use client"

import { useRef, useState, useEffect } from "react"
import { useInView } from "@/hooks/use-in-view"
import { Magnetic } from "./magnetic"

export function FinalCTA() {
  const { ref, isInView } = useInView()
  const containerRef = useRef<HTMLDivElement>(null)
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      setMousePos({
        x: ((e.clientX - rect.left) / rect.width) * 100,
        y: ((e.clientY - rect.top) / rect.height) * 100,
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section
      ref={(el) => {
        (ref as React.MutableRefObject<HTMLDivElement | null>).current = el
        containerRef.current = el
      }}
      id="rejoindre"
      className="py-32 md:py-40 px-6 relative overflow-hidden"
      style={{ backgroundColor: 'var(--ink)' }}
    >
      {/* Animated gradient that follows cursor */}
      <div 
        className="absolute inset-0 pointer-events-none transition-all duration-1000"
        style={{
          background: `radial-gradient(circle at ${mousePos.x}% ${mousePos.y}%, rgba(234,88,12,0.15) 0%, transparent 50%)`,
        }}
      />

      {/* Grid overlay */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(white 1px, transparent 1px),
            linear-gradient(90deg, white 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Animated headline */}
        <h2 
          className="text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight mb-8"
          style={{ fontFamily: 'var(--font-syne), system-ui', color: 'white' }}
        >
          <span className="overflow-hidden inline-block">
            <span 
              className="inline-block"
              style={{
                transform: isInView ? 'translateY(0)' : 'translateY(100%)',
                transition: 'transform 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.1s',
              }}
            >
              Pret a digitaliser
            </span>
          </span>
          <br />
          <span className="overflow-hidden inline-block">
            <span 
              className="inline-block"
              style={{
                transform: isInView ? 'translateY(0)' : 'translateY(100%)',
                transition: 'transform 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.2s',
              }}
            >
              votre{' '}
              <span style={{ color: 'var(--brand)' }}>restaurant</span> ?
            </span>
          </span>
        </h2>

        <p 
          className="text-lg md:text-xl max-w-xl mx-auto mb-12"
          style={{ 
            color: 'rgba(255,255,255,0.6)',
            opacity: isInView ? 1 : 0,
            transform: isInView ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s ease 0.4s',
          }}
        >
          Rejoignez les 23+ restaurants qui ont deja fait le pas. 
          Beta gratuite, setup en 48h, aucune commission pendant 3 mois.
        </p>

        {/* CTA Button */}
        <div 
          className="flex flex-col sm:flex-row items-center justify-center gap-5"
          style={{
            opacity: isInView ? 1 : 0,
            transform: isInView ? 'translateY(0)' : 'translateY(40px)',
            transition: 'all 0.8s ease 0.5s',
          }}
        >
          <Magnetic strength={0.15}>
            <a
              href="/signup"
              className="group relative inline-flex items-center gap-3 px-12 py-6 rounded-full overflow-hidden cursor-pointer"
              style={{
                backgroundColor: 'white',
                color: 'var(--ink)',
              }}
            >
              <span 
                className="absolute inset-0 animate-cta-shimmer"
                style={{
                  background: 'linear-gradient(90deg, transparent, var(--brand), transparent)',
                  opacity: 0.2,
                }}
              />
              <span className="relative text-lg font-bold">Commencer maintenant</span>
              <span 
                className="relative text-xl transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </a>
          </Magnetic>

          <Magnetic strength={0.15}>
            <a
              href="https://wa.me/22990000000"
              className="inline-flex items-center gap-3 px-8 py-6 rounded-full cursor-pointer transition-all duration-300"
              style={{
                border: '2px solid rgba(255,255,255,0.2)',
                color: 'white',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.5)'
                e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'
                e.currentTarget.style.backgroundColor = 'transparent'
              }}
            >
              <span className="font-semibold">Discuter sur WhatsApp</span>
            </a>
          </Magnetic>
        </div>

        {/* Urgency indicator */}
        <div 
          className="mt-16 inline-flex items-center gap-3"
          style={{
            opacity: isInView ? 1 : 0,
            transition: 'opacity 0.8s ease 0.8s',
          }}
        >
          <span className="relative flex h-3 w-3">
            <span 
              className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
              style={{ backgroundColor: 'var(--green)' }}
            />
            <span 
              className="relative inline-flex rounded-full h-3 w-3"
              style={{ backgroundColor: 'var(--green)' }}
            />
          </span>
          <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.875rem' }}>
            12 places restantes pour la beta gratuite
          </span>
        </div>
      </div>
    </section>
  )
}
