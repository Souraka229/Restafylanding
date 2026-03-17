"use client"

import { useInView } from "@/hooks/use-in-view"
import { Magnetic } from "./magnetic"

const footerLinks = {
  Produit: [
    { label: "Fonctionnalites", href: "#features" },
    { label: "Tarifs", href: "#pricing" },
    { label: "API", href: "/api-docs" },
  ],
  Ressources: [
    { label: "Documentation", href: "/docs" },
    { label: "Blog", href: "/blog" },
    { label: "Guides", href: "/guides" },
  ],
  Entreprise: [
    { label: "A propos", href: "/about" },
    { label: "Carrieres", href: "/carrieres" },
    { label: "Contact", href: "/contact" },
  ],
}

export function Footer() {
  const { ref, isInView } = useInView()

  return (
    <footer
      ref={ref as React.RefObject<HTMLDivElement>}
      className="py-20 px-6 relative"
      style={{ backgroundColor: 'var(--ink-2)' }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Top section */}
        <div 
          className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-16 mb-16 pb-16 border-b"
          style={{ borderColor: 'rgba(255,255,255,0.08)' }}
        >
          {/* Brand */}
          <div 
            className="max-w-sm"
            style={{
              opacity: isInView ? 1 : 0,
              transform: isInView ? 'translateY(0)' : 'translateY(30px)',
              transition: 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.1s',
            }}
          >
            <Magnetic strength={0.1}>
              <a href="/" className="inline-flex items-center gap-2.5 mb-6">
                <div 
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: 'var(--brand)' }}
                >
                  <span className="text-white font-bold text-lg">R</span>
                </div>
                <span 
                  className="text-2xl font-bold tracking-tight"
                  style={{ fontFamily: 'var(--font-syne), system-ui', color: 'white' }}
                >
                  Votre Marque
                </span>
              </a>
            </Magnetic>
            
            <p 
              className="text-sm leading-relaxed mb-8"
              style={{ color: 'rgba(255,255,255,0.5)' }}
            >
              La solution complète pour votre entreprise. 
              Tout ce dont vous avez besoin en un seul endroit.
            </p>

            {/* Social links */}
            <div className="flex gap-3">
              {[
                { icon: 'X', href: '#' },
                { icon: 'in', href: '#' },
                { icon: 'fb', href: '#' },
              ].map((social) => (
                <Magnetic key={social.icon} strength={0.2}>
                  <a
                    href={social.href}
                    className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-300"
                    style={{
                      backgroundColor: 'rgba(255,255,255,0.05)',
                      color: 'rgba(255,255,255,0.5)',
                      border: '1px solid rgba(255,255,255,0.1)',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--brand)'
                      e.currentTarget.style.borderColor = 'var(--brand)'
                      e.currentTarget.style.color = 'white'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)'
                      e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'
                      e.currentTarget.style.color = 'rgba(255,255,255,0.5)'
                    }}
                  >
                    {social.icon}
                  </a>
                </Magnetic>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="grid grid-cols-3 gap-8 lg:gap-16">
            {Object.entries(footerLinks).map(([category, links], ci) => (
              <div 
                key={category}
                style={{
                  opacity: isInView ? 1 : 0,
                  transform: isInView ? 'translateY(0)' : 'translateY(30px)',
                  transition: `all 0.8s cubic-bezier(0.22, 1, 0.36, 1) ${0.2 + ci * 0.1}s`,
                }}
              >
                <h4 
                  className="text-xs font-mono tracking-wider uppercase mb-6"
                  style={{ color: 'rgba(255,255,255,0.3)' }}
                >
                  {category}
                </h4>
                <ul className="space-y-4">
                  {links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm transition-colors duration-300"
                        style={{ color: 'rgba(255,255,255,0.6)' }}
                        onMouseEnter={(e) => e.currentTarget.style.color = 'var(--brand)'}
                        onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.6)'}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom section */}
        <div 
          className="flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{
            opacity: isInView ? 1 : 0,
            transition: 'opacity 0.8s ease 0.6s',
          }}
        >
          <p 
            className="text-sm"
            style={{ color: 'rgba(255,255,255,0.3)' }}
          >
            © {new Date().getFullYear()} Restafy. Made with love in Cotonou.
          </p>
          
          <div className="flex gap-6">
            {[
              { label: 'Confidentialite', href: '/confidentialite' },
              { label: 'CGU', href: '/cgu' },
              { label: 'Cookies', href: '/cookies' },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm transition-colors duration-300"
                style={{ color: 'rgba(255,255,255,0.3)' }}
                onMouseEnter={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.6)'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.3)'}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
