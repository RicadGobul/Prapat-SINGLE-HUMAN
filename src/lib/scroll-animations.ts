'use client'

import { useEffect, useRef } from 'react'

interface ScrollAnimationOptions {
  threshold?: number
  rootMargin?: string
  animationClass?: string
  visibleClass?: string
}

export const useScrollAnimation = (options: ScrollAnimationOptions = {}) => {
  const {
    threshold = 0.1,
    rootMargin = '0px 0px -50px 0px',
    animationClass = 'scroll-animate',
    visibleClass = 'visible'
  } = options

  const elementRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    // Ensure element has the animation class
    element.classList.add(animationClass)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(visibleClass)
          }
        })
      },
      {
        threshold,
        rootMargin
      }
    )

    observer.observe(element)

    return () => {
      if (element) {
        observer.unobserve(element)
      }
    }
  }, [threshold, rootMargin, animationClass, visibleClass])

  return elementRef
}

export const initScrollAnimations = () => {
  if (typeof window === 'undefined') return

  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible')
      }
    })
  }, observerOptions)

  // Observe all scroll-animate elements
  const animateElements = document.querySelectorAll('.scroll-animate')
  animateElements.forEach((el) => observer.observe(el))

  return observer
}

// Enhanced scroll animations with stagger effect
export const initStaggeredAnimations = () => {
  if (typeof window === 'undefined') return

  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const element = entry.target as HTMLElement
        const delay = element.dataset.delay || '0'
        
        setTimeout(() => {
          element.classList.add('visible')
        }, parseInt(delay))
      }
    })
  }, observerOptions)

  // Observe all stagger-animate elements
  const animateElements = document.querySelectorAll('.stagger-animate')
  animateElements.forEach((el) => observer.observe(el))

  return observer
}

// Parallax effect for hero sections
export const initParallaxEffects = () => {
  if (typeof window === 'undefined') return

  const parallaxElements = document.querySelectorAll('.parallax-element')

  const handleScroll = () => {
    const scrolled = window.pageYOffset

    parallaxElements.forEach((element) => {
      const speed = element.dataset.speed || '0.5'
      const yPos = -(scrolled * parseFloat(speed))
      const htmlElement = element as HTMLElement
      
      htmlElement.style.transform = `translateY(${yPos}px)`
    })
  }

  window.addEventListener('scroll', handleScroll)

  return () => {
    window.removeEventListener('scroll', handleScroll)
  }
}

// Smooth scroll for anchor links
export const initSmoothScroll = () => {
  if (typeof window === 'undefined') return

  const anchorLinks = document.querySelectorAll('a[href^="#"]')

  anchorLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault()
      const targetId = link.getAttribute('href')
      if (!targetId) return

      const targetElement = document.querySelector(targetId)
      if (!targetElement) return

      targetElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      })
    })
  })
}

// Initialize all animations
export const initAllAnimations = () => {
  const observers = []

  // Initialize basic scroll animations
  observers.push(initScrollAnimations())
  
  // Initialize staggered animations
  observers.push(initStaggeredAnimations())
  
  // Initialize parallax effects
  initParallaxEffects()
  
  // Initialize smooth scroll
  initSmoothScroll()

  return () => {
    observers.forEach(observer => {
      if (observer && observer.disconnect) {
        observer.disconnect()
      }
    })
  }
}