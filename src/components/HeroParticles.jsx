import { memo } from 'react'

// Deterministic pseudo-random so the layout is the same on every render.
const rand = (seed) => {
  const x = Math.sin(seed * 9301 + 49297) * 233280
  return x - Math.floor(x)
}

const PARTICLES = Array.from({ length: 22 }, (_, i) => {
  const petal = i % 3 !== 0
  return {
    petal,
    left: rand(i + 1) * 100,
    size: petal ? 8 + rand(i + 11) * 12 : 40 + rand(i + 21) * 70,
    duration: 14 + rand(i + 31) * 14,
    delay: -rand(i + 41) * 28,
    drift: (rand(i + 51) - 0.5) * 160,
    spin: (rand(i + 61) - 0.5) * 720,
    opacity: petal ? 0.35 + rand(i + 71) * 0.4 : 0.08 + rand(i + 81) * 0.1,
  }
})

// Slow-rising mist and petals behind the hero content. Pure CSS animation,
// so it costs nothing on the main thread; hidden for reduced motion.
const HeroParticles = () => (
  <div className="hero-particles" aria-hidden="true">
    {PARTICLES.map((p, i) => (
      <span
        key={i}
        className={p.petal ? 'hero-petal' : 'hero-mist'}
        style={{
          left: `${p.left}%`,
          width: p.size,
          height: p.petal ? p.size * 0.75 : p.size,
          animationDuration: `${p.duration}s`,
          animationDelay: `${p.delay}s`,
          '--dx': `${p.drift}px`,
          '--spin': `${p.spin}deg`,
          '--o': p.opacity,
        }}
      />
    ))}
  </div>
)

export default memo(HeroParticles)
