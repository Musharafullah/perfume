import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Module-level handle so overlays (cart drawer, quick view) can pause smooth
// scrolling and buttons can scroll to a section through the same engine.
let lenisInstance = null
export const getLenis = () => lenisInstance

// Default offset keeps the section heading clear of the fixed header.
export function scrollToSection(selector, offset = -84) {
  const target = document.querySelector(selector)
  if (!target) return
  if (lenisInstance) lenisInstance.scrollTo(target, { offset, duration: 1.4 })
  else target.scrollIntoView({ behavior: 'smooth' })
}

export default function useLenis() {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
    })
    lenisInstance = lenis

    lenis.on('scroll', ScrollTrigger.update)

    const raf = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
      if (lenisInstance === lenis) lenisInstance = null
    }
  }, [])
}
