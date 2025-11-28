'use client'

import { useEffect } from 'react'
import Header from './header'
import Footer from './footer'
import { initAllAnimations } from '@/lib/scroll-animations'

interface LayoutWrapperProps {
  children: React.ReactNode
}

const LayoutWrapper = ({ children }: LayoutWrapperProps) => {
  useEffect(() => {
    // Initialize all scroll animations and effects
    const cleanup = initAllAnimations()

    // Add responsive class to body
    const handleResize = () => {
      if (window.innerWidth < 768) {
        document.body.classList.add('mobile')
        document.body.classList.remove('tablet', 'desktop')
      } else if (window.innerWidth < 1024) {
        document.body.classList.add('tablet')
        document.body.classList.remove('mobile', 'desktop')
      } else {
        document.body.classList.add('desktop')
        document.body.classList.remove('mobile', 'tablet')
      }
    }

    // Initial call
    handleResize()

    // Add resize listener
    window.addEventListener('resize', handleResize)

    // Add loading complete class
    document.body.classList.add('loaded')

    return () => {
      if (cleanup) cleanup()
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  )
}

export default LayoutWrapper