"use client"

import { useState } from "react"
import { useInView } from "@/hooks/use-in-view"
import { Magnetic } from "./magnetic"

const plans = [
  {
    name: "Starter",
    price: "0",
    period: "Gratuit pour toujours",
    features: [
      "Site web avec 5 pages",
      "Email basique",
      "Support communauté",
      "Certificat SSL",
      "Mises à jour incluses",
    ],
    cta: "Commencer gratuitement",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "29",
    period: "/mois facturé annuellement",
    features: [
      "Site web illimité",
      "Email professionnel",
      "Chat support",
      "Analytics avancées",
      "API access",
      "Support prioritaire",
    ],
    cta: "Essayer maintenant",
    highlighted: true,
  },
  {
    name: "Entreprise",
    price: "99",
    period: "/mois + setup",
    features: [
      "Tout du plan Pro",
      "Manager account dédié",
      "Formations personnalisées",
      "SLA 99.9%",
      "Support 24/7",
      "Infrastructure privée",
    ],
    cta: "Contacter ventes",
    highlighted: false,
  },
]

export function PricingSection() {
  const { ref, isInView } = useInView()
  const [hoveredPlan, setHoveredPlan] = useState<number | null>(1) // Default to middle plan

  return (
    <section 
      ref={ref as React.RefObject<HTMLDivElement>} 
      id="pricing" 
      className="py-32 px-6 relative overflow-hidden"
      style={{ backgroundColor: 'var(--paper-2)' }}
    >
      {/* Background gradient */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 50% at 50% 100%, rgba(234,88,12,0.06) 0%, transparent 60%)',
        }}
      />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="overflow-hidden">
            <p 
              className="text-sm font-mono tracking-[0.3em] uppercase mb-6"
              style={{ 
                color: 'var(--brand)',
                transform: isInView ? 'translateY(0)' : 'translateY(100%)',
                transition: 'transform 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.1s',
              }}
            >
              Tarifs
            </p>
          </div>
          
          <h2 
            className="text-4xl md:text-6xl font-bold leading-[1.05] tracking-tight mb-6"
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
                Plans simples et
                <span style={{ color: 'var(--brand)' }}> transparents.</span>
              </span>
            </span>
          </h2>

          <p 
            className="text-lg max-w-xl mx-auto"
            style={{ 
              color: 'var(--ink-3)',
              opacity: isInView ? 1 : 0,
              transition: 'opacity 0.8s ease 0.4s',
            }}
          >
            Un plan pour chaque taille d'entreprise. Pas de frais cachés.
          </p>
        </div>

        {/* Plans */}
        <div className="grid md:grid-cols-3 gap-6 md:gap-4 items-start">
          {plans.map((plan, i) => (
            <Magnetic key={plan.name} strength={0.05}>
              <div
                className="relative group"
                onMouseEnter={() => setHoveredPlan(i)}
                style={{
                  opacity: isInView ? 1 : 0,
                  transform: isInView 
                    ? `translateY(0) scale(${hoveredPlan === i ? 1.02 : 1})` 
                    : 'translateY(60px)',
                  transition: `all 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${0.3 + i * 0.1}s`,
                  zIndex: hoveredPlan === i ? 10 : 1,
                }}
              >
                {/* Popular badge */}
                {plan.highlighted && (
                  <div 
                    className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase"
                    style={{ 
                      backgroundColor: 'var(--brand)',
                      color: 'white',
                    }}
                  >
                    Recommande
                  </div>
                )}

                <div 
                  className="p-8 md:p-10 rounded-3xl transition-all duration-500"
                  style={{
                    backgroundColor: plan.highlighted ? 'var(--ink)' : 'white',
                    border: plan.highlighted 
                      ? '2px solid var(--ink)' 
                      : `2px solid ${hoveredPlan === i ? 'var(--brand)' : 'var(--border)'}`,
                    boxShadow: hoveredPlan === i 
                      ? '0 25px 50px -12px rgba(0,0,0,0.15)' 
                      : 'none',
                  }}
                >
                  {/* Plan name */}
                  <p 
                    className="text-sm font-mono tracking-wider uppercase mb-4"
                    style={{ color: plan.highlighted ? 'var(--brand)' : 'var(--brand)' }}
                  >
                    {plan.name}
                  </p>

                  {/* Price */}
                  <div className="mb-2">
                    {plan.originalPrice && (
                      <span 
                        className="text-lg line-through mr-2"
                        style={{ color: plan.highlighted ? 'rgba(255,255,255,0.4)' : 'var(--ink-3)' }}
                      >
                        {plan.originalPrice} F
                      </span>
                    )}
                    <span 
                      className="text-5xl md:text-6xl font-bold tracking-tight"
                      style={{ 
                        fontFamily: 'var(--font-syne), system-ui',
                        color: plan.highlighted ? 'white' : 'var(--ink)',
                      }}
                    >
                      {plan.price}
                      {plan.price !== "Sur mesure" && <span className="text-2xl">F</span>}
                    </span>
                  </div>

                  <p 
                    className="text-sm mb-8"
                    style={{ color: plan.highlighted ? 'rgba(255,255,255,0.6)' : 'var(--ink-3)' }}
                  >
                    {plan.period}
                  </p>

                  {/* Features */}
                  <div className="space-y-4 mb-10">
                    {plan.features.map((feature, fi) => (
                      <div 
                        key={fi}
                        className="flex items-center gap-3"
                        style={{
                          opacity: hoveredPlan === i ? 1 : 0.7,
                          transform: hoveredPlan === i ? 'translateX(0)' : 'translateX(-5px)',
                          transition: `all 0.3s ease ${fi * 0.05}s`,
                        }}
                      >
                        <span 
                          className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                          style={{ 
                            backgroundColor: plan.highlighted ? 'var(--brand)' : 'var(--green-bg)',
                          }}
                        >
                          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                            <path 
                              d="M2 6L5 9L10 3" 
                              stroke={plan.highlighted ? 'white' : 'var(--green)'} 
                              strokeWidth="2" 
                              strokeLinecap="round" 
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                        <span 
                          className="text-sm"
                          style={{ color: plan.highlighted ? 'rgba(255,255,255,0.8)' : 'var(--ink-2)' }}
                        >
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* CTA */}
                  <a
                    href="#rejoindre"
                    className="block w-full py-4 text-center font-bold rounded-full transition-all duration-300"
                    style={{
                      backgroundColor: plan.highlighted ? 'var(--brand)' : 'transparent',
                      color: plan.highlighted ? 'white' : 'var(--ink)',
                      border: plan.highlighted ? 'none' : '2px solid var(--border)',
                    }}
                    onMouseEnter={(e) => {
                      if (!plan.highlighted) {
                        e.currentTarget.style.borderColor = 'var(--brand)'
                        e.currentTarget.style.color = 'var(--brand)'
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!plan.highlighted) {
                        e.currentTarget.style.borderColor = 'var(--border)'
                        e.currentTarget.style.color = 'var(--ink)'
                      }
                    }}
                  >
                    {plan.cta}
                  </a>
                </div>
              </div>
            </Magnetic>
          ))}
        </div>

        {/* Bottom note */}
        <p 
          className="text-center text-sm mt-12"
          style={{ 
            color: 'var(--ink-3)',
            opacity: isInView ? 1 : 0,
            transition: 'opacity 0.8s ease 0.8s',
          }}
        >
          Tous les plans incluent les mises a jour et le support de base.
          <br />
          <span style={{ color: 'var(--brand)' }}>Aucune commission sur les 3 premiers mois.</span>
        </p>
      </div>
    </section>
  )
}
