'use client'

import { ReactLenis } from 'lenis/react'
import 'lenis/dist/lenis.css'
import { ReactNode } from 'react'

interface SmoothScrollProviderProps {
  children: ReactNode
}

export default function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  return (
    <ReactLenis root options={{ lerp: 0.2, duration: 1.2, smoothWheel: true }}>
      {children}
    </ReactLenis>
  )
}
