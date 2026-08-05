import SmoothScrollProvider from '@/components/shared/SmoothScrollProvider'
import { ReactNode } from 'react'

export default function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <SmoothScrollProvider>
      {children}
    </SmoothScrollProvider>
  )
}
