"use client"

import React, { useRef, useState, useEffect, ReactElement, cloneElement } from 'react'

interface MagneticProps {
  children: ReactElement
  strength?: number
}

export function Magnetic({ children, strength = 0.35 }: MagneticProps) {
  const magnetic = useRef<HTMLElement>(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const element = magnetic.current
    if (!element) return

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e
      const { height, width, left, top } = element.getBoundingClientRect()
      const x = clientX - (left + width / 2)
      const y = clientY - (top + height / 2)
      setPosition({ x: x * strength, y: y * strength })
    }

    const handleMouseLeave = () => {
      setPosition({ x: 0, y: 0 })
    }

    element.addEventListener("mousemove", handleMouseMove)
    element.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      element.removeEventListener("mousemove", handleMouseMove)
      element.removeEventListener("mouseleave", handleMouseLeave)
    }
  }, [strength])

  return cloneElement(children, {
    ref: magnetic,
    style: {
      ...children.props.style,
      transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
      transition: position.x === 0 && position.y === 0 
        ? 'transform 0.5s cubic-bezier(0.33, 1, 0.68, 1)' 
        : 'transform 0.15s cubic-bezier(0.33, 1, 0.68, 1)',
    }
  })
}
