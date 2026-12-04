import gsap from 'gsap'

const prefersReducedMotion = () =>
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

// Fly to whichever cart icon is on screen (the header's, normally; the
// sticky phone bar can also register one).
const findCartTarget = () => {
  const targets = [...document.querySelectorAll('[data-cart-target]')]
  return targets.find((el) => {
    const r = el.getBoundingClientRect()
    const style = getComputedStyle(el)
    return (
      r.width > 0 &&
      r.bottom > 0 &&
      r.top < window.innerHeight &&
      style.visibility !== 'hidden' &&
      Number(style.opacity) > 0.5
    )
  })
}

// Clones the product image and sends it along an arc into the cart.
// Resolves when it lands, so the caller can pop the badge at that moment.
export default function flyToCart(sourceImg) {
  const target = findCartTarget()
  if (!sourceImg || !target || prefersReducedMotion()) return Promise.resolve()

  const from = sourceImg.getBoundingClientRect()
  const to = target.getBoundingClientRect()
  if (!from.width) return Promise.resolve()

  const clone = sourceImg.cloneNode()
  const clipPath = getComputedStyle(sourceImg).clipPath
  clone.removeAttribute('data-perfume-id')
  clone.removeAttribute('class')
  clone.setAttribute('aria-hidden', 'true')
  Object.assign(clone.style, {
    position: 'fixed',
    left: `${from.left}px`,
    top: `${from.top}px`,
    width: `${from.width}px`,
    height: `${from.height}px`,
    maxWidth: 'none',
    objectFit: 'contain',
    zIndex: 2000,
    pointerEvents: 'none',
    opacity: '1',
    filter: 'drop-shadow(0 12px 18px rgba(0,0,0,0.35))',
    clipPath,
  })
  document.body.appendChild(clone)

  const dx = to.left + to.width / 2 - (from.left + from.width / 2)
  const dy = to.top + to.height / 2 - (from.top + from.height / 2)
  const endScale = Math.max(0.08, (to.height * 0.9) / from.height)

  return new Promise((resolve) => {
    const tl = gsap.timeline({
      onComplete: () => {
        clone.remove()
        resolve()
      },
    })
    // x travels evenly while y first lifts then drops: together they draw an arc.
    tl.to(clone, { x: dx, duration: 0.85, ease: 'power1.inOut' }, 0)
      .to(clone, { y: Math.min(dy, 0) - 80, duration: 0.35, ease: 'power2.out' }, 0)
      .to(clone, { y: dy, duration: 0.5, ease: 'power2.in' }, 0.35)
      .to(clone, { scale: endScale, rotate: 18, duration: 0.85, ease: 'power1.in' }, 0)
      .to(clone, { opacity: 0, duration: 0.12 }, 0.75)
  })
}
