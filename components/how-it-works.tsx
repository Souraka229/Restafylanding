"use client"

import { useState } from "react"
import { useInView } from "@/hooks/use-in-view"
import { Magnetic } from "./magnetic"

const steps = [
  {
    num: "01",
    title: "Inscription",
    subtitle: "5 minutes",
    desc: "Creez votre compte. Ajoutez votre menu ou nous l'importons pour vous. Photos, prix, categories — tout est parametrable.",
  },
  {
    num: "02",
    title: "Configuration",
    subtitle: "Paiements",
    desc: "Connectez vos comptes MTN et Moov Money. Definissez vos modes de livraison et zones de service.",
  },
  {
    num: "03",
    title: "Lancement",
    subtitle: "Go live",
    desc: "Partagez votre lien sur WhatsApp, Facebook, Instagram. Regardez les commandes arriver. Analysez et developpez.",
  },
]

export function HowItWorks() {
  const { ref, isInView } = useInView()
  const [activeStep, setActiveStep] = useState(0)

  return (
    <section
      ref={ref as React.RefObject<HTMLDivElement>}
      id="how"
      className="py-32 px-6 relative overflow-hidden"
      style={{ backgroundColor: 'var(--paper-2)' }}
    >
      {/* Background decoration */}
      <div 
        className="absolute top-0 right-0 w-1/2 h-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 80% 20%, rgba(234,88,12,0.04) 0%, transparent 50%)',
        }}
      />

      <div className="max-w-6xl mx-auto relative">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-20">
          <div className="max-w-xl">
            <div className="overflow-hidden">
              <p 
                className="text-sm font-mono tracking-[0.3em] uppercase mb-6"
                style={{ 
                  color: 'var(--brand)',
                  transform: isInView ? 'translateY(0)' : 'translateY(100%)',
                  transition: 'transform 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.1s',
                }}
              >
                3 etapes
              </p>
            </div>
            
            <h2 
              className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight"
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
                  De zero a digitalise.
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
                  En 48 heures.
                </span>
              </span>
            </h2>
          </div>

          <p 
            className="text-base max-w-sm"
            style={{ 
              color: 'var(--ink-3)',
              opacity: isInView ? 1 : 0,
              transition: 'opacity 0.8s ease 0.4s',
            }}
          >
            Pas de formation complexe. Pas de developpeur necessaire. 
            Notre equipe vous accompagne du debut a la fin.
          </p>
        </div>

        {/* Steps */}
        <div className="grid lg:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <Magnetic key={step.num} strength={0.04}>
              <div
                className="group relative cursor-default"
                onMouseEnter={() => setActiveStep(i)}
                style={{
                  opacity: isInView ? 1 : 0,
                  transform: isInView ? 'translateY(0)' : 'translateY(50px)',
                  transition: `all 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${0.3 + i * 0.1}s`,
                }}
              >
                <div 
                  className="p-10 rounded-3xl transition-all duration-500 h-full"
                  style={{
                    backgroundColor: activeStep === i ? 'var(--ink)' : 'white',
                    border: `2px solid ${activeStep === i ? 'var(--ink)' : 'var(--border)'}`,
                  }}
                >
                  {/* Step number */}
                  <div className="flex items-start justify-between mb-8">
                    <span 
                      className="text-7xl font-bold leading-none transition-colors duration-500"
                      style={{ 
                        fontFamily: 'var(--font-syne), system-ui',
                        color: activeStep === i ? 'var(--brand)' : 'rgba(234,88,12,0.15)',
                      }}
                    >
                      {step.num}
                    </span>
                    
                    {/* Arrow indicator */}
                    <div 
                      className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500"
                      style={{
                        backgroundColor: activeStep === i ? 'var(--brand)' : 'transparent',
                        border: `1.5px solid ${activeStep === i ? 'var(--brand)' : 'var(--border)'}`,
                        transform: activeStep === i ? 'rotate(-45deg)' : 'rotate(0deg)',
                      }}
                    >
                      <svg 
                        width="20" 
                        height="20" 
                        viewBox="0 0 24 24" 
                        fill="none"
                        className="transition-colors duration-500"
                        style={{ color: activeStep === i ? 'white' : 'var(--ink-3)' }}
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

                  {/* Content */}
                  <h3 
                    className="text-2xl font-bold tracking-tight mb-2 transition-colors duration-500"
                    style={{ 
                      fontFamily: 'var(--font-syne), system-ui',
                      color: activeStep === i ? 'white' : 'var(--ink)',
                    }}
                  >
                    {step.title}
                  </h3>
                  
                  <span 
                    className="inline-block text-xs font-mono tracking-wider uppercase mb-4 transition-colors duration-500"
                    style={{ color: 'var(--brand)' }}
                  >
                    {step.subtitle}
                  </span>
                  
                  <p 
                    className="text-sm leading-relaxed transition-colors duration-500"
                    style={{ 
                      color: activeStep === i ? 'rgba(255,255,255,0.6)' : 'var(--ink-3)',
                    }}
                  >
                    {step.desc}
                  </p>
                </div>
              </div>
            </Magnetic>
          ))}
        </div>

        {/* Progress indicator */}
        <div 
          className="flex justify-center gap-2 mt-12"
          style={{
            opacity: isInView ? 1 : 0,
            transition: 'opacity 0.8s ease 0.8s',
          }}
        >
          {steps.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveStep(i)}
              className="w-12 h-1.5 rounded-full transition-all duration-500"
              style={{
                backgroundColor: activeStep === i ? 'var(--brand)' : 'var(--border)',
                transform: activeStep === i ? 'scaleX(1.2)' : 'scaleX(1)',
              }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
