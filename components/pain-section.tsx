"use client"

import { useRef, useState, useEffect } from "react"
import { useInView } from "@/hooks/use-in-view"
import { Magnetic } from "./magnetic"

const painPoints = [
  {
    number: "01",
    title: "Vos clients vous oublient",
    highlight: "constamment",
    desc: "Sans email ou notification, ils oublient votre existence. Vous perdez 80% de vos visiteurs.",
  },
  {
    number: "02",
    title: "Vous ne savez pas",
    highlight: "qui visite",
    desc: "Aucune donnée sur vos visiteurs. Vous dépensez de l'argent en marketing sans savoir ce qui marche.",
  },
  {
    number: "03",
    title: "Votre site est",
    highlight: "trop lent",
    desc: "Les pages mettent 5-10 secondes à charger. 50% de vos visiteurs partent avant même de voir votre contenu.",
  },
  {
    number: "04",
    title: "Vous ne pouvez pas",
    highlight: "évoluer",
    desc: "Chaque changement coûte cher. Vous êtes bloqué avec votre système actuel. Vous ne grandirez jamais.",
  },
]

export function PainSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { ref, isInView } = useInView()
  const [activeIndex, setActiveIndex] = useState(0)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      const windowHeight = window.innerHeight
      const progress = Math.max(0, Math.min(1, 1 - (rect.top / windowHeight)))
      setScrollProgress(progress)
      
      // Update active index based on scroll
      const newIndex = Math.min(3, Math.floor(progress * 4))
      setActiveIndex(newIndex)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section
      ref={(el) => {
        (ref as React.MutableRefObject<HTMLDivElement | null>).current = el
        containerRef.current = el
      }}
      id="problem"
      className="py-32 px-6 relative overflow-hidden"
      style={{ backgroundColor: 'var(--ink)' }}
    >
      {/* Animated background lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute h-px w-full"
            style={{
              top: `${20 + i * 15}%`,
              background: `linear-gradient(90deg, transparent, rgba(234,88,12,${0.1 + scrollProgress * 0.1}), transparent)`,
              transform: `translateX(${(scrollProgress - 0.5) * 100 * (i % 2 === 0 ? 1 : -1)}px)`,
              transition: 'transform 0.3s ease-out',
            }}
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto relative">
        {/* Section header */}
        <div className="mb-20">
          <div 
            className="overflow-hidden"
            style={{
              opacity: isInView ? 1 : 0,
              transition: 'opacity 0.8s ease 0.2s',
            }}
          >
            <p 
              className="text-sm font-mono tracking-[0.3em] uppercase mb-6"
              style={{ 
                color: 'var(--brand)',
                transform: isInView ? 'translateY(0)' : 'translateY(100%)',
                transition: 'transform 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.1s',
              }}
            >
              Le probleme
            </p>
          </div>
          
          <h2 
            className="text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight max-w-4xl"
            style={{ fontFamily: 'var(--font-syne), system-ui', color: 'white' }}
          >
            <span className="overflow-hidden inline-block">
              <span 
                className="inline-block"
                style={{
                  transform: isInView ? 'translateY(0)' : 'translateY(100%)',
                  transition: 'transform 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.2s',
                }}
              >
                Votre restaurant
              </span>
            </span>
            <br />
            <span className="overflow-hidden inline-block">
              <span 
                className="inline-block"
                style={{
                  transform: isInView ? 'translateY(0)' : 'translateY(100%)',
                  transition: 'transform 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.3s',
                }}
              >
                merite{' '}
                <span style={{ color: 'var(--brand)' }}>mieux</span>
              </span>
            </span>
          </h2>
        </div>

        {/* Pain points - horizontal scroll on mobile, stacked on desktop */}
        <div className="grid lg:grid-cols-4 gap-8 lg:gap-6">
          {painPoints.map((pain, i) => (
            <Magnetic key={i} strength={0.08}>
              <div
                className="group relative cursor-default"
                onMouseEnter={() => setActiveIndex(i)}
                style={{
                  opacity: isInView ? 1 : 0,
                  transform: isInView ? 'translateY(0)' : 'translateY(60px)',
                  transition: `all 0.8s cubic-bezier(0.22, 1, 0.36, 1) ${0.3 + i * 0.1}s`,
                }}
              >
                {/* Number */}
                <span 
                  className="block text-8xl lg:text-9xl font-bold leading-none mb-4 transition-colors duration-500"
                  style={{ 
                    fontFamily: 'var(--font-syne), system-ui',
                    color: activeIndex === i ? 'var(--brand)' : 'rgba(255,255,255,0.06)',
                    WebkitTextStroke: activeIndex === i ? 'none' : '1px rgba(255,255,255,0.1)',
                  }}
                >
                  {pain.number}
                </span>

                {/* Title */}
                <h3 
                  className="text-xl font-bold mb-2 transition-colors duration-300"
                  style={{ 
                    color: activeIndex === i ? 'white' : 'rgba(255,255,255,0.4)',
                  }}
                >
                  {pain.title}{' '}
                  <span style={{ color: 'var(--brand)' }}>{pain.highlight}</span>
                </h3>

                {/* Description with reveal effect */}
                <p 
                  className="text-sm leading-relaxed transition-all duration-500"
                  style={{ 
                    color: 'rgba(255,255,255,0.5)',
                    maxHeight: activeIndex === i ? '100px' : '0px',
                    opacity: activeIndex === i ? 1 : 0,
                    overflow: 'hidden',
                  }}
                >
                  {pain.desc}
                </p>

                {/* Bottom line indicator */}
                <div 
                  className="absolute -bottom-4 left-0 h-0.5 transition-all duration-500"
                  style={{
                    width: activeIndex === i ? '60px' : '0px',
                    backgroundColor: 'var(--brand)',
                  }}
                />
              </div>
            </Magnetic>
          ))}
        </div>

        {/* Bottom stat */}
        <div 
          className="mt-24 pt-12 border-t border-white/10 flex flex-col md:flex-row md:items-end md:justify-between gap-8"
          style={{
            opacity: isInView ? 1 : 0,
            transform: isInView ? 'translateY(0)' : 'translateY(40px)',
            transition: 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.8s',
          }}
        >
          <div>
            <span 
              className="text-6xl md:text-8xl font-bold"
              style={{ fontFamily: 'var(--font-syne), system-ui', color: 'var(--brand)' }}
            >
              40%
            </span>
            <p className="text-lg mt-2" style={{ color: 'rgba(255,255,255,0.6)' }}>
              des commandes perdues dans WhatsApp a Cotonou
            </p>
          </div>
          
          <p 
            className="text-base max-w-md leading-relaxed"
            style={{ color: 'rgba(255,255,255,0.4)' }}
          >
            Ce n&apos;est pas un probleme de talent ou de cuisine. C&apos;est un probleme 
            d&apos;outils adaptes a notre realite beninoise.
          </p>
        </div>
      </div>
    </section>
  )
}
