"use client"

import { useRef, useState, useEffect } from "react"
import { useInView } from "@/hooks/use-in-view"
import { Magnetic } from "./magnetic"

const features = [
  {
    id: "dashboard",
    title: "Dashboard Commandes",
    subtitle: "Temps reel",
    desc: "Toutes vos commandes sur un seul ecran. Kanban visuel, alertes sonores, statuts automatiques. Fini les doublons.",
    color: "#EA580C",
  },
  {
    id: "mobile-money",
    title: "Mobile Money Natif",
    subtitle: "MTN · Moov · Celtiis",
    desc: "Vos clients paient en 2 clics. Vous encaissez instantanement. Integration native, pas de bidouillage.",
    color: "#059669",
  },
  {
    id: "events",
    title: "Billetterie",
    subtitle: "QR Code · USSD",
    desc: "Creez vos soirees, vendez en ligne, scannez les QR codes a l'entree. Professionnalisez vos evenements.",
    color: "#7C3AED",
  },
  {
    id: "loyalty",
    title: "Programme Fidelite",
    subtitle: "Points · Niveaux",
    desc: "Vos clients accumulent des points, debloquent des recompenses. Un levier puissant pour la frequence.",
    color: "#F59E0B",
  },
  {
    id: "analytics",
    title: "Analytics",
    subtitle: "Tableau de bord",
    desc: "CA, plats vendus, heures de pointe, performance par employe. Des donnees pour des decisions intelligentes.",
    color: "#3B82F6",
  },
  {
    id: "team",
    title: "Gestion Equipe",
    subtitle: "Multi-roles",
    desc: "Cuisiniers, livreurs, managers — chacun accede uniquement a ce dont il a besoin.",
    color: "#EC4899",
  },
]

export function FeaturesSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { ref, isInView } = useInView()
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      setMousePos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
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
      id="features"
      className="py-32 px-6 relative overflow-hidden"
      style={{ backgroundColor: 'var(--paper)' }}
    >
      {/* Cursor glow effect */}
      {hoveredIndex !== null && (
        <div
          className="absolute pointer-events-none z-0 transition-opacity duration-300"
          style={{
            left: mousePos.x,
            top: mousePos.y,
            width: 400,
            height: 400,
            transform: 'translate(-50%, -50%)',
            background: `radial-gradient(circle, ${features[hoveredIndex].color}15 0%, transparent 70%)`,
            opacity: 0.8,
          }}
        />
      )}

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-20">
          <div className="max-w-2xl">
            <div className="overflow-hidden">
              <p 
                className="text-sm font-mono tracking-[0.3em] uppercase mb-6"
                style={{ 
                  color: 'var(--brand)',
                  transform: isInView ? 'translateY(0)' : 'translateY(100%)',
                  transition: 'transform 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.1s',
                }}
              >
                La solution
              </p>
            </div>
            
            <h2 
              className="text-4xl md:text-6xl font-bold leading-[1.05] tracking-tight"
              style={{ fontFamily: 'var(--font-syne), system-ui', color: 'var(--ink)' }}
            >
              <span className="overflow-hidden inline-block">
                <span 
                  className="inline-block"
                  style={{
                    transform: isInView ? 'translateY(0)' : 'translateY(100%)',
                    transition: 'transform 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.2s',
                  }}
                >
                  Tout ce dont vous avez besoin.
                </span>
              </span>
              <br />
              <span className="overflow-hidden inline-block">
                <span 
                  className="inline-block"
                  style={{
                    color: 'var(--brand)',
                    transform: isInView ? 'translateY(0)' : 'translateY(100%)',
                    transition: 'transform 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.3s',
                  }}
                >
                  Une seule app.
                </span>
              </span>
            </h2>
          </div>

          <p 
            className="text-lg max-w-sm leading-relaxed"
            style={{ 
              color: 'var(--ink-3)',
              opacity: isInView ? 1 : 0,
              transform: isInView ? 'translateY(0)' : 'translateY(20px)',
              transition: 'all 0.8s ease 0.4s',
            }}
          >
            Restafy n&apos;est pas une caisse enregistreuse. C&apos;est la colonne 
            vertebrale numerique de votre restaurant.
          </p>
        </div>

        {/* Features list */}
        <div className="space-y-0">
          {features.map((feature, i) => (
            <Magnetic key={feature.id} strength={0.03}>
              <div
                className="group relative border-t cursor-default"
                style={{ 
                  borderColor: 'var(--border)',
                  opacity: isInView ? 1 : 0,
                  transform: isInView ? 'translateY(0)' : 'translateY(40px)',
                  transition: `all 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${0.3 + i * 0.08}s`,
                }}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div className="py-8 md:py-10 flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
                  {/* Number */}
                  <span 
                    className="text-sm font-mono w-12 flex-shrink-0 transition-colors duration-300"
                    style={{ color: hoveredIndex === i ? feature.color : 'var(--ink-3)' }}
                  >
                    0{i + 1}
                  </span>

                  {/* Title */}
                  <div className="flex-1">
                    <h3 
                      className="text-2xl md:text-3xl font-bold tracking-tight transition-all duration-500"
                      style={{ 
                        fontFamily: 'var(--font-syne), system-ui',
                        color: 'var(--ink)',
                        transform: hoveredIndex === i ? 'translateX(20px)' : 'translateX(0)',
                      }}
                    >
                      {feature.title}
                    </h3>
                  </div>

                  {/* Subtitle tag */}
                  <div 
                    className="flex-shrink-0 transition-all duration-500"
                    style={{
                      opacity: hoveredIndex === i ? 1 : 0.5,
                      transform: hoveredIndex === i ? 'scale(1.05)' : 'scale(1)',
                    }}
                  >
                    <span 
                      className="inline-flex px-4 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase"
                      style={{ 
                        backgroundColor: `${feature.color}15`,
                        color: feature.color,
                      }}
                    >
                      {feature.subtitle}
                    </span>
                  </div>

                  {/* Arrow */}
                  <div 
                    className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-500"
                    style={{
                      backgroundColor: hoveredIndex === i ? feature.color : 'transparent',
                      border: `1.5px solid ${hoveredIndex === i ? feature.color : 'var(--border)'}`,
                    }}
                  >
                    <svg 
                      width="20" 
                      height="20" 
                      viewBox="0 0 24 24" 
                      fill="none"
                      className="transition-all duration-500"
                      style={{
                        transform: hoveredIndex === i ? 'translateX(2px) rotate(-45deg)' : 'rotate(-45deg)',
                        color: hoveredIndex === i ? 'white' : 'var(--ink-3)',
                      }}
                    >
                      <path 
                        d="M7 17L17 7M17 7H7M17 7V17" 
                        stroke="currentColor" 
                        strokeWidth="2" 
                        strokeLinecap="round" 
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>

                {/* Expandable description */}
                <div 
                  className="overflow-hidden transition-all duration-500"
                  style={{
                    maxHeight: hoveredIndex === i ? '100px' : '0px',
                    opacity: hoveredIndex === i ? 1 : 0,
                    marginBottom: hoveredIndex === i ? '2rem' : '0',
                  }}
                >
                  <p 
                    className="text-base leading-relaxed max-w-2xl pl-0 md:pl-20"
                    style={{ color: 'var(--ink-3)' }}
                  >
                    {feature.desc}
                  </p>
                </div>

                {/* Bottom line animation on hover */}
                <div 
                  className="absolute bottom-0 left-0 h-0.5 transition-all duration-700"
                  style={{
                    width: hoveredIndex === i ? '100%' : '0%',
                    backgroundColor: feature.color,
                  }}
                />
              </div>
            </Magnetic>
          ))}

          {/* Last border */}
          <div className="border-t" style={{ borderColor: 'var(--border)' }} />
        </div>
      </div>
    </section>
  )
}
