"use client"

import { useEffect, useRef, useState } from 'react'
import { Magnetic } from './magnetic'

export function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isLoaded, setIsLoaded] = useState(false)
  const [cursorOnCTA, setCursorOnCTA] = useState(false)
  const heroRef = useRef<HTMLElement>(null)

  useEffect(() => {
    setIsLoaded(true)
    
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return
      const rect = heroRef.current.getBoundingClientRect()
      setMousePosition({
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height,
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section 
      ref={heroRef}
      className="relative min-h-svh flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: 'var(--paper)' }}
    >
      {/* Cursor-following gradient */}
      <div 
        className="absolute w-[1000px] h-[1000px] rounded-full pointer-events-none blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(234,88,12,0.07) 0%, transparent 60%)',
          left: `${mousePosition.x * 100}%`,
          top: `${mousePosition.y * 100}%`,
          transform: 'translate(-50%, -50%)',
          transition: 'left 1.2s cubic-bezier(0.22, 1, 0.36, 1), top 1.2s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      />

      {/* Subtle grid */}
      <div 
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `
            linear-gradient(var(--ink) 1px, transparent 1px),
            linear-gradient(90deg, var(--ink) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }}
      />

      {/* Animated corner accents */}
      <div 
        className="absolute top-0 left-0 w-32 h-32"
        style={{
          background: 'linear-gradient(135deg, rgba(234,88,12,0.06) 0%, transparent 60%)',
          opacity: isLoaded ? 1 : 0,
          transition: 'opacity 1.5s ease 0.5s',
        }}
      />
      <div 
        className="absolute bottom-0 right-0 w-48 h-48"
        style={{
          background: 'linear-gradient(-45deg, rgba(234,88,12,0.04) 0%, transparent 60%)',
          opacity: isLoaded ? 1 : 0,
          transition: 'opacity 1.5s ease 0.7s',
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Animated badge */}
        <div 
          className="overflow-hidden mb-10"
          style={{
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.1s',
          }}
        >
          <div 
            className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full"
            style={{ 
              backgroundColor: 'rgba(5, 150, 105, 0.08)',
              border: '1px solid rgba(5, 150, 105, 0.2)',
            }}
          >
            <span className="relative flex h-2.5 w-2.5">
              <span 
                className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                style={{ backgroundColor: 'var(--green)' }}
              />
              <span 
                className="relative inline-flex rounded-full h-2.5 w-2.5"
                style={{ backgroundColor: 'var(--green)' }}
              />
            </span>
            <span style={{ color: 'var(--green)', fontSize: '0.9rem', fontWeight: 600, letterSpacing: '-0.01em' }}>
              🚀 Nouveau — Essai gratuit pendant 30 jours
            </span>
          </div>
        </div>

        {/* Main headline with staggered reveal */}
        <h1 
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[0.95] tracking-[-0.03em] mb-8"
          style={{ fontFamily: 'var(--font-syne), system-ui', color: 'var(--ink)' }}
        >
          <span className="block overflow-hidden">
            <span 
              className="block"
              style={{
                transform: isLoaded ? 'translateY(0) rotate(0deg)' : 'translateY(120%) rotate(3deg)',
                transition: 'transform 1s cubic-bezier(0.22, 1, 0.36, 1) 0.2s',
              }}
            >
              Créez votre présence
            </span>
          </span>
          <span className="block overflow-hidden">
            <span 
              className="block"
              style={{
                transform: isLoaded ? 'translateY(0) rotate(0deg)' : 'translateY(120%) rotate(3deg)',
                transition: 'transform 1s cubic-bezier(0.22, 1, 0.36, 1) 0.35s',
              }}
            >
              en{' '}
              <span className="relative inline-block" style={{ color: 'var(--brand)' }}>
                ligne
                <svg 
                  className="absolute -bottom-1 md:-bottom-2 left-0 w-full h-3 md:h-4"
                  viewBox="0 0 200 12" 
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <path 
                    d="M2 9C40 3 80 3 100 6C120 9 160 9 198 3" 
                    stroke="var(--brand)" 
                    strokeWidth="3" 
                    strokeLinecap="round"
                    style={{
                      strokeDasharray: 250,
                      strokeDashoffset: isLoaded ? 0 : 250,
                      transition: 'stroke-dashoffset 1.2s cubic-bezier(0.22, 1, 0.36, 1) 0.8s',
                    }}
                  />
                </svg>
              </span>
            </span>
          </span>
        </h1>

        {/* Subheadline with fade */}
        <p 
          className="text-xl md:text-2xl max-w-2xl mx-auto mb-14 leading-relaxed"
          style={{ 
            color: 'var(--ink-3)',
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 1s cubic-bezier(0.22, 1, 0.36, 1) 0.5s',
          }}
        >
          La solution complète pour <strong style={{ color: 'var(--ink)' }}>lancer votre business</strong>. 
          Tout ce dont vous avez besoin en <strong style={{ color: 'var(--ink)' }}>un seul endroit</strong>.
        </p>

        {/* CTA Buttons with magnetic effect */}
        <div 
          className="flex flex-col sm:flex-row items-center justify-center gap-5"
          style={{
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'translateY(0)' : 'translateY(40px)',
            transition: 'all 1s cubic-bezier(0.22, 1, 0.36, 1) 0.65s',
          }}
        >
          <Magnetic strength={0.15}>
            <a
              href="#rejoindre"
              onMouseEnter={() => setCursorOnCTA(true)}
              onMouseLeave={() => setCursorOnCTA(false)}
              className="group relative inline-flex items-center gap-3 px-10 py-5 rounded-full overflow-hidden cursor-pointer"
              style={{
                backgroundColor: 'var(--brand)',
                boxShadow: cursorOnCTA 
                  ? '0 20px 50px rgba(234,88,12,0.4), 0 10px 20px rgba(234,88,12,0.2)' 
                  : '0 10px 40px rgba(234,88,12,0.25)',
                transition: 'box-shadow 0.4s ease',
              }}
            >
              <span 
                className="absolute inset-0 animate-shimmer"
                style={{
                  background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
                }}
              />
              <span className="relative text-white font-bold text-lg">Commencer maintenant</span>
              <span 
                className="relative text-white text-xl"
                style={{
                  transform: cursorOnCTA ? 'translateX(4px)' : 'translateX(0)',
                  transition: 'transform 0.3s ease',
                }}
              >
                →
              </span>
            </a>
          </Magnetic>

          <Magnetic strength={0.15}>
            <a
              href="#demo"
              className="group relative inline-flex items-center gap-2 px-8 py-5 rounded-full cursor-pointer overflow-hidden"
              style={{
                border: '2px solid var(--border)',
                color: 'var(--ink)',
                backgroundColor: 'transparent',
              }}
            >
              <span 
                className="absolute inset-0 rounded-full group-hover:scale-y-100"
                style={{
                  backgroundColor: 'var(--brand)',
                  transform: 'scaleY(0)',
                  transformOrigin: 'bottom',
                  transition: 'transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              />
              <span 
                className="relative font-semibold text-lg transition-colors duration-300 group-hover:text-white"
              >
                Voir la démo
              </span>
            </a>
          </Magnetic>
        </div>

        {/* Bottom features - minimal text, no cards */}
        <div 
          className="mt-20 flex flex-wrap items-center justify-center gap-x-10 gap-y-4"
          style={{
            opacity: isLoaded ? 1 : 0,
            transition: 'opacity 1s ease 1s',
          }}
        >
          {[
            '✨ Installation facile',
            '🚀 Démarrage rapide',
            '💪 Support 24/7',
          ].map((text, i) => (
            <div 
              key={i}
              className="flex items-center gap-2"
              style={{ color: 'var(--ink-3)' }}
            >
              <span 
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: 'var(--brand)' }}
              />
              <span className="text-sm font-medium">{text}</span>
            </div>
          ))}
        </div>
      </div>


    </section>
  )
}
