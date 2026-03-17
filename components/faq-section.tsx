"use client"

import { useState } from "react"
import { useInView } from "@/hooks/use-in-view"

const faqs = [
  {
    q: "Quelle est la différence avec la concurrence?",
    a: "Nous sommes 3x plus rapides, 50% moins chers, et nous offrons un support dédié. Notre plateforme est spécialement conçue pour les petites entreprises comme la vôtre.",
  },
  {
    q: "Puis-je changer de plan à tout moment?",
    a: "Bien sûr! Vous pouvez upgrader ou downgrader à tout moment. Les changements sont immédiats, sans frais cachés.",
  },
  {
    q: "Que se passe-t-il si j'annule?",
    a: "Vous gardez vos données et vous pouvez les télécharger. Aucune pénalité. Vous pouvez aussi revenir quand vous voulez.",
  },
  {
    q: "Vous offrez un essai gratuit?",
    a: "Oui! 30 jours gratuits. Aucune carte de crédit requise. Pas d'engagement.",
  },
  {
    q: "Comment fonctionne le support?",
    a: "Support par email, chat, et téléphone. Temps de réponse garanti: moins de 1 heure. Nos experts sont prêts à vous aider.",
  },
]

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const { ref, isInView } = useInView()

  return (
    <section 
      ref={ref as React.RefObject<HTMLDivElement>} 
      id="faq" 
      className="py-32 px-6"
      style={{ backgroundColor: 'var(--paper)' }}
    >
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
          <div>
            <div className="overflow-hidden">
              <p 
                className="text-sm font-mono tracking-[0.3em] uppercase mb-6"
                style={{ 
                  color: 'var(--brand)',
                  transform: isInView ? 'translateY(0)' : 'translateY(100%)',
                  transition: 'transform 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.1s',
                }}
              >
                FAQ
              </p>
            </div>
            
            <h2 
              className="text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight"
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
                  Vos questions, nos réponses
                </span>
              </span>
            </h2>
          </div>

          <p 
            className="text-base max-w-xs"
            style={{ 
              color: 'var(--ink-3)',
              opacity: isInView ? 1 : 0,
              transition: 'opacity 0.8s ease 0.4s',
            }}
          >
            Une question ? Contactez-nous sur WhatsApp pour une reponse rapide.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-0">
          {faqs.map((faq, i) => (
            <div
              key={faq.q}
              className="border-t cursor-pointer"
              style={{ 
                borderColor: 'var(--border)',
                opacity: isInView ? 1 : 0,
                transform: isInView ? 'translateY(0)' : 'translateY(30px)',
                transition: `all 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${0.3 + i * 0.08}s`,
              }}
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
            >
              <div className="py-6 md:py-8 flex items-start justify-between gap-8">
                {/* Question */}
                <div className="flex-1">
                  <h3 
                    className="text-lg md:text-xl font-semibold transition-colors duration-300"
                    style={{ 
                      color: openIndex === i ? 'var(--brand)' : 'var(--ink)',
                    }}
                  >
                    {faq.q}
                  </h3>
                  
                  {/* Answer with smooth height animation */}
                  <div 
                    className="overflow-hidden transition-all duration-500"
                    style={{
                      maxHeight: openIndex === i ? '200px' : '0px',
                      opacity: openIndex === i ? 1 : 0,
                      marginTop: openIndex === i ? '1rem' : '0',
                    }}
                  >
                    <p 
                      className="text-base leading-relaxed"
                      style={{ color: 'var(--ink-3)' }}
                    >
                      {faq.a}
                    </p>
                  </div>
                </div>

                {/* Toggle icon */}
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300"
                  style={{
                    backgroundColor: openIndex === i ? 'var(--brand)' : 'transparent',
                    border: `2px solid ${openIndex === i ? 'var(--brand)' : 'var(--border)'}`,
                  }}
                >
                  <svg 
                    width="14" 
                    height="14" 
                    viewBox="0 0 14 14" 
                    fill="none"
                    className="transition-transform duration-300"
                    style={{
                      transform: openIndex === i ? 'rotate(45deg)' : 'rotate(0deg)',
                      color: openIndex === i ? 'white' : 'var(--ink-3)',
                    }}
                  >
                    <path 
                      d="M7 1V13M1 7H13" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>
            </div>
          ))}
          
          {/* Last border */}
          <div className="border-t" style={{ borderColor: 'var(--border)' }} />
        </div>
      </div>
    </section>
  )
}
