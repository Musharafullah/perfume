import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

const format = (n, decimals, compact) => {
  if (compact && n >= 1000) return `${Math.round(n / 1000)}k`
  return n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
}

// Counts from 0 to `to` the first time it scrolls into view. The final
// value is rendered from the start, so it reads correctly without JS,
// for screen readers and with reduced motion.
const CountUp = ({ to, decimals = 0, suffix = '', compact = false, duration = 1.8 }) => {
  const ref = useRef(null)
  const [value, setValue] = useState(to)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setValue(0)
    const counter = { n: 0 }
    let tween
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        tween = gsap.to(counter, {
          n: to,
          duration,
          ease: 'power3.out',
          onUpdate: () => setValue(counter.n),
        })
      },
      { threshold: 0.6 }
    )
    io.observe(el)
    return () => {
      io.disconnect()
      tween?.kill()
    }
  }, [to, duration])

  const shown = decimals ? value : Math.round(value)
  return (
    <strong ref={ref} aria-label={`${format(to, decimals, compact)}${suffix}`}>
      <span aria-hidden="true">
        {format(shown, decimals, compact && value >= 1000)}
        {suffix}
      </span>
    </strong>
  )
}

export default CountUp
