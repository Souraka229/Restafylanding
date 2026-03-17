"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { Magnetic } from "@/components/magnetic"

const slug = typeof window !== "undefined"
  ? new URLSearchParams(window.location.search).get("page") ?? ""
  : ""

export default function ComingSoonPage() {
  const [mounted, setMounted] = useState(false)
  const [pageName, setPageName] = useState("")
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMounted(true)
    const name = new URLSearchParams(window.location.search).get("page") ?? "cette page"
    setPageName(name)

    const handleMouse = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener("mousemove", handleMouse)
    return () => window.removeEventListener("mousemove", handleMouse)
  }, [])

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden"
      style={{ backgroundColor: "var(--paper)" }}
    >
      {/* Radial glow following cursor */}
      <div
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(234,88,12,0.06), transparent 70%)`,
          opacity: mounted ? 1 : 0,
        }}
      />

      {/* Back home */}
      <div
        className="absolute top-8 left-8 z-10"
        style={{
          opacity: mounted ? 1 : 0,
          transform: mounted ? "translateY(0)" : "translateY(-12px)",
          transition: "all 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.1s",
        }}
      >
        <Magnetic strength={0.15}>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium px-4 py-2.5 rounded-full transition-all duration-300"
            style={{
              color: "var(--ink-3)",
              border: "1px solid var(--border)",
              backgroundColor: "white",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--brand)"
              e.currentTarget.style.color = "var(--brand)"
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--border)"
              e.currentTarget.style.color = "var(--ink-3)"
            }}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M9 11L5 7L9 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Retour
          </Link>
        </Magnetic>
      </div>

      {/* Logo */}
      <div
        className="absolute top-8 left-1/2 -translate-x-1/2 z-10"
        style={{
          opacity: mounted ? 1 : 0,
          transition: "opacity 0.6s ease 0.1s",
        }}
      >
        <Link href="/" className="flex items-center gap-2.5">
          <svg width="36" height="36" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
            <rect width="40" height="40" rx="10" fill="var(--brand)"/>
            <rect x="9" y="6" width="2.5" height="12" rx="1.25" fill="white"/>
            <rect x="18.75" y="6" width="2.5" height="12" rx="1.25" fill="white"/>
            <rect x="28.5" y="6" width="2.5" height="12" rx="1.25" fill="white"/>
            <rect x="18.75" y="18" width="2.5" height="16" rx="1.25" fill="white"/>
            <path d="M9 18 Q9 24 20 24 Q31 24 31 18" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>
          <span className="font-bold text-lg tracking-tight" style={{ fontFamily: "var(--font-syne), system-ui", color: "var(--ink)" }}>
            Restafy
          </span>
        </Link>
      </div>

      {/* Main content */}
      <div ref={sectionRef} className="relative z-10 text-center max-w-xl w-full">

        {/* Big label */}
        <div
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? "translateY(0)" : "translateY(24px)",
            transition: "all 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.15s",
          }}
        >
          <span
            className="inline-block text-xs font-mono tracking-widest uppercase px-4 py-2 rounded-full mb-10"
            style={{
              backgroundColor: "var(--paper-2)",
              color: "var(--ink-3)",
              border: "1px solid var(--border)",
            }}
          >
            En construction
          </span>
        </div>

        {/* Heading */}
        <div
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? "translateY(0)" : "translateY(32px)",
            transition: "all 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.25s",
          }}
        >
          <h1
            className="text-5xl sm:text-6xl font-extrabold tracking-tight text-balance mb-6 leading-[1.05]"
            style={{ fontFamily: "var(--font-syne), system-ui", color: "var(--ink)" }}
          >
            Disponible
            <br />
            <span style={{ color: "var(--brand)" }}>bientot.</span>
          </h1>
        </div>

        {/* Subtext */}
        <div
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? "translateY(0)" : "translateY(24px)",
            transition: "all 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.35s",
          }}
        >
          <p
            className="text-lg leading-relaxed mb-12"
            style={{ color: "var(--ink-3)" }}
          >
            {pageName
              ? <>La section <strong style={{ color: "var(--ink)" }}>{pageName}</strong> est en cours de preparation.</>
              : "Cette page est en cours de preparation."
            }
            <br />
            On travaille pour vous offrir la meilleure experience possible.
          </p>
        </div>

        {/* Notify CTA */}
        <div
          className="flex flex-col sm:flex-row gap-3 justify-center"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.45s",
          }}
        >
          <Magnetic strength={0.12}>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-full font-semibold text-base transition-all duration-300"
              style={{
                backgroundColor: "var(--brand)",
                color: "white",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = "var(--brand-dark)"
                ;(e.currentTarget as HTMLElement).style.transform = "scale(1.03)"
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = "var(--brand)"
                ;(e.currentTarget as HTMLElement).style.transform = "scale(1)"
              }}
            >
              Retour a l'accueil
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </Magnetic>
        </div>
      </div>

      {/* Decorative large text */}
      <div
        className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none select-none"
        style={{ opacity: 0.03 }}
      >
        <p
          className="text-center font-extrabold whitespace-nowrap"
          style={{
            fontFamily: "var(--font-syne), system-ui",
            fontSize: "clamp(80px, 18vw, 220px)",
            color: "var(--brand)",
            lineHeight: 1,
            transform: "translateY(20%)",
          }}
        >
          BIENTOT
        </p>
      </div>
    </div>
  )
}
