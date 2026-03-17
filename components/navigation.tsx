"use client"

import { useState, useEffect } from "react"
import { Magnetic } from "./magnetic"

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navItems = [
    { label: "À propos", href: "#about" },
    { label: "Services", href: "#features" },
    { label: "Tarifs", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ]

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4 transition-all duration-500"
      style={{
        backgroundColor: scrolled ? 'rgba(255,251,248,0.9)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
      }}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Magnetic strength={0.1}>
          <a 
            href="/" 
            className="flex items-center gap-2.5"
            style={{
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'translateY(0)' : 'translateY(-20px)',
              transition: 'all 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.1s',
            }}
          >
            <svg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
              <rect width="40" height="40" rx="10" fill="var(--brand)"/>
              <g>
                <rect x="9" y="6" width="2.5" height="12" rx="1.25" fill="white"/>
                <rect x="18.75" y="6" width="2.5" height="12" rx="1.25" fill="white"/>
                <rect x="28.5" y="6" width="2.5" height="12" rx="1.25" fill="white"/>
                <rect x="18.75" y="18" width="2.5" height="16" rx="1.25" fill="white"/>
                <path d="M9 18 Q9 24 20 24 Q31 24 31 18" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
              </g>
            </svg>
            <span 
              className="text-xl font-bold tracking-tight hidden sm:inline"
              style={{ fontFamily: 'var(--font-syne), system-ui', color: 'var(--ink)' }}
            >
              Votre Marque
            </span>
          </a>
        </Magnetic>

        {/* Nav links - desktop */}
        <div 
          className="hidden md:flex items-center gap-1"
          style={{
            opacity: isLoaded ? 1 : 0,
            transition: 'opacity 0.6s ease 0.2s',
          }}
        >
          {navItems.map((item, i) => (
            <Magnetic key={item.label} strength={0.08}>
              <a
                href={item.href}
                className="px-5 py-2.5 text-sm font-medium rounded-full transition-colors duration-300"
                style={{ 
                  color: 'var(--ink-3)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = 'var(--ink)'
                  e.currentTarget.style.backgroundColor = 'var(--paper-2)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'var(--ink-3)'
                  e.currentTarget.style.backgroundColor = 'transparent'
                }}
              >
                {item.label}
              </a>
            </Magnetic>
          ))}
        </div>

        {/* CTA Button */}
        <Magnetic strength={0.1}>
          <a
            href="#rejoindre"
            className="hidden md:inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm transition-all duration-300"
            style={{
              backgroundColor: 'var(--brand)',
              color: 'white',
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'translateY(0)' : 'translateY(-20px)',
              transition: 'opacity 0.6s ease 0.3s, transform 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.3s, background-color 0.3s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--brand-dark)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--brand)'
            }}
          >
            Votre CTA
            <span>→</span>
          </a>
        </Magnetic>

        {/* Mobile CTA */}
        <a
          href="#rejoindre"
          className="md:hidden inline-flex items-center px-5 py-2.5 rounded-full font-semibold text-sm"
          style={{
            backgroundColor: 'var(--brand)',
            color: 'white',
            opacity: isLoaded ? 1 : 0,
            transition: 'opacity 0.6s ease 0.2s',
          }}
        >
          Votre CTA →
        </a>
      </div>
    </nav>
  )
}
