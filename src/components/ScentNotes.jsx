import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { perfumes, PYRAMIDS, PYRAMID_TIERS } from '../data/perfumes'
import useReveal from '../lib/useReveal'
import flyToCart from '../lib/flyToCart'
import { useCart } from '../store/CartContext'
import './ScentNotes.css'

// Each tier is one horizontal slice of a triangle: tier i spans from i/3 to
// (i+1)/3 of the height, so its top and bottom widths follow the same ratio.
const tierClip = (i, n) => {
  const top = (i / n) * 50
  const bottom = ((i + 1) / n) * 50
  return `polygon(${50 - top}% 0, ${50 + top}% 0, ${50 + bottom}% 100%, ${50 - bottom}% 100%)`
}

const TIER_SHADES = [38, 62, 86] // % of the perfume colour mixed into each tier

const ScentNotes = () => {
  const [activeId, setActiveId] = useState(perfumes[0].id)
  const perfume = perfumes.find((p) => p.id === activeId)
  const pyramid = PYRAMIDS[activeId]
  const { addItem, openQuickView } = useCart()

  const sectionRef = useReveal([
    { selector: '.notes-header > *', y: 30, duration: 0.7, stagger: 0.08 },
    { selector: '.notes-stage', x: -60, duration: 0.9, start: 'top 75%' },
    // Build the pyramid from the base up, like the scent settles.
    { selector: '.notes-tier', y: 40, duration: 0.7, stagger: { each: 0.15, from: 'end' }, start: 'top 70%' },
  ])

  const add = (e) => {
    const img = e.currentTarget.closest('.notes-stage')?.querySelector('.notes-bottle')
    flyToCart(img)
    addItem(perfume.id)
  }

  return (
    <section className="notes" id="notes" ref={sectionRef} style={{ '--notes-accent': perfume.bgColor }}>
      <div className="notes-header">
        <span className="notes-kicker">How it unfolds</span>
        <h2>The Scent Pyramid</h2>
        <p>Every Fruitivo fragrance moves through three acts on your skin. Pick a scent to see its story.</p>
      </div>

      <div className="notes-tabs" role="tablist" aria-label="Choose a fragrance">
        {perfumes.map((p) => (
          <button
            key={p.id}
            role="tab"
            aria-selected={p.id === activeId}
            className={`notes-tab ${p.id === activeId ? 'is-active' : ''}`}
            onClick={() => setActiveId(p.id)}
          >
            {p.id === activeId && (
              <motion.span layoutId="notes-tab-pill" className="notes-tab-pill" style={{ background: p.bgColor }} />
            )}
            <span className="notes-tab-dot" style={{ background: p.bgColor }} />
            <span className="notes-tab-label">{p.name}</span>
          </button>
        ))}
      </div>

      <div className="notes-body">
        <div className="notes-stage">
          <motion.div className="notes-stage-bg" animate={{ backgroundColor: perfume.bgColor }} transition={{ duration: 0.6 }}>
            <motion.div
              className="notes-stage-circle"
              animate={{ backgroundColor: perfume.circleColor }}
              transition={{ duration: 0.6 }}
            />
          </motion.div>
          <AnimatePresence mode="wait">
            <motion.img
              key={perfume.id}
              src={perfume.bottle}
              alt={perfume.name}
              className="notes-bottle bottle-crop"
              initial={{ y: 40, opacity: 0, rotate: -8 }}
              animate={{ y: 0, opacity: 1, rotate: 0 }}
              exit={{ y: -30, opacity: 0, rotate: 6 }}
              transition={{ duration: 0.45, ease: [0.32, 0.72, 0, 1] }}
            />
          </AnimatePresence>
          <div className="notes-stage-foot">
            <div>
              <p className="notes-stage-name">{perfume.name}</p>
              <p className="notes-stage-price">
                ${perfume.price} · {perfume.volume}
              </p>
            </div>
            <div className="notes-stage-actions">
              <button className="notes-btn notes-btn--light" onClick={() => openQuickView(perfume.id)}>
                Details
              </button>
              <button className="notes-btn" onClick={add}>
                Add to Bag
              </button>
            </div>
          </div>
        </div>

        <ol className="notes-pyramid">
          {PYRAMID_TIERS.map((tier, i) => (
            <li className="notes-tier" key={tier.key}>
              <motion.div
                className="notes-tier-shape"
                style={{ clipPath: tierClip(i, PYRAMID_TIERS.length) }}
                animate={{
                  backgroundColor: `color-mix(in srgb, ${perfume.bgColor} ${TIER_SHADES[i]}%, #f4ede3)`,
                }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
              >
                <span className="notes-tier-num">{String(i + 1).padStart(2, '0')}</span>
              </motion.div>

              <div className="notes-tier-text">
                <p className="notes-tier-label">
                  {tier.label}
                  <span className="notes-tier-time">{tier.time}</span>
                </p>
                <AnimatePresence mode="wait">
                  <motion.ul
                    key={activeId}
                    className="notes-tier-notes"
                    initial="hidden"
                    animate="show"
                    exit="hidden"
                    variants={{
                      hidden: { transition: { staggerChildren: 0.03 } },
                      show: { transition: { staggerChildren: 0.07, delayChildren: i * 0.08 } },
                    }}
                  >
                    {pyramid[tier.key].map((note) => (
                      <motion.li
                        key={note}
                        variants={{
                          hidden: { opacity: 0, y: 10, filter: 'blur(4px)' },
                          show: { opacity: 1, y: 0, filter: 'blur(0px)' },
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        {note}
                      </motion.li>
                    ))}
                  </motion.ul>
                </AnimatePresence>
                <p className="notes-tier-hint">{tier.hint}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default ScentNotes
