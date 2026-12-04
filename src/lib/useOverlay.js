import { useEffect, useRef } from 'react'
import { getLenis } from './useLenis'

// Shared behaviour for modal overlays: pause smooth scrolling, close on
// Escape, move focus inside on open and give it back on close.
export default function useOverlay(open, onClose) {
  const panelRef = useRef(null)
  const closeRef = useRef(onClose)
  closeRef.current = onClose

  useEffect(() => {
    if (!open) return
    const lenis = getLenis()
    const previouslyFocused = document.activeElement
    lenis?.stop()
    document.documentElement.style.overflow = 'hidden'

    const onKey = (e) => {
      if (e.key === 'Escape') closeRef.current()
    }
    window.addEventListener('keydown', onKey)
    const focusTimer = setTimeout(() => {
      panelRef.current?.querySelector('[data-autofocus]')?.focus()
    }, 50)

    return () => {
      clearTimeout(focusTimer)
      window.removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = ''
      lenis?.start()
      previouslyFocused?.focus?.({ preventScroll: true })
    }
  }, [open])

  return panelRef
}
