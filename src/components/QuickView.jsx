import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useCart } from '../store/CartContext'
import useOverlay from '../lib/useOverlay'
import { DEFAULT_SIZE, SIZES, getPerfume, priceFor } from '../data/perfumes'
import './QuickView.css'

const Stars = ({ rating }) => (
  <span className="qv-stars" aria-label={`Rated ${rating} out of 5`}>
    {[0, 1, 2, 3, 4].map((i) => {
      const fill = Math.max(0, Math.min(1, rating - i))
      return (
        <span key={i} className="qv-star" style={{ '--fill': `${fill * 100}%` }} aria-hidden="true">
          ★
        </span>
      )
    })}
  </span>
)

const QuickView = () => {
  const { quickViewId, closeQuickView, addItem, openDrawer, showToast } = useCart()
  const perfume = quickViewId ? getPerfume(quickViewId) : null
  const panelRef = useOverlay(Boolean(perfume), closeQuickView)
  const [size, setSize] = useState(DEFAULT_SIZE)
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  // Fresh choices each time a different perfume opens.
  useEffect(() => {
    setSize(DEFAULT_SIZE)
    setQty(1)
    setAdded(false)
  }, [quickViewId])

  const handleAdd = () => {
    addItem(perfume.id, size, qty)
    setAdded(true)
    showToast(`${perfume.name} (${size}) added to your bag`, 'success')
  }

  return (
    <AnimatePresence>
      {perfume && (
        <div className="qv-root" role="dialog" aria-modal="true" aria-label={perfume.name}>
          <motion.div
            className="qv-scrim"
            onClick={closeQuickView}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            className="qv-panel"
            ref={panelRef}
            data-lenis-prevent
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.97 }}
            transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
          >
            <button className="qv-close" onClick={closeQuickView} aria-label="Close" data-autofocus>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>

            <div className="qv-media" style={{ '--qv-bg': perfume.bgColor, '--qv-circle': perfume.circleColor }}>
              <div className="qv-media-circle" />
              <motion.img
                key={perfume.id}
                src={perfume.bottle}
                alt={perfume.name}
                className="qv-bottle bottle-crop"
                initial={{ y: 30, opacity: 0, rotate: -6 }}
                animate={{ y: 0, opacity: 1, rotate: 0 }}
                transition={{ duration: 0.6, delay: 0.1, ease: [0.32, 0.72, 0, 1] }}
              />
              <span className="qv-volume-tag">Eau de Parfum</span>
            </div>

            <div className="qv-body">
              <p className="qv-eyebrow">Fruitivo Signature</p>
              <h2 className="qv-name">{perfume.name}</h2>
              <p className="qv-rating">
                <Stars rating={perfume.rating} />
                <span>
                  {perfume.rating} · {perfume.reviews} reviews
                </span>
              </p>
              <p className="qv-desc">{perfume.description}</p>

              <p className="qv-label">Key notes</p>
              <ul className="qv-notes">
                {perfume.notes.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>

              <p className="qv-label">Size</p>
              <div className="qv-sizes" role="radiogroup" aria-label="Size">
                {SIZES.map((s) => (
                  <button
                    key={s.id}
                    role="radio"
                    aria-checked={size === s.id}
                    className={`qv-size ${size === s.id ? 'is-active' : ''}`}
                    onClick={() => {
                      setSize(s.id)
                      setAdded(false)
                    }}
                  >
                    <span className="qv-size-label">{s.label}</span>
                    <small className="qv-size-price">${priceFor(perfume, s.id)}</small>
                    {size === s.id && (
                      <motion.span layoutId="qv-size-pill" className="qv-size-pill" transition={{ duration: 0.3 }} />
                    )}
                  </button>
                ))}
              </div>

              <div className="qv-buy">
                <div className="qv-qty" aria-label="Quantity">
                  <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity" disabled={qty <= 1}>
                    −
                  </button>
                  <span aria-live="polite">{qty}</span>
                  <button onClick={() => setQty((q) => Math.min(9, q + 1))} aria-label="Increase quantity" disabled={qty >= 9}>
                    +
                  </button>
                </div>
                <button className={`qv-add ${added ? 'is-added' : ''}`} onClick={handleAdd}>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={added ? 'added' : 'add'}
                      initial={{ y: 14, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -14, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      {added ? 'Added ✓ · Add another' : `Add to Bag · $${priceFor(perfume, size) * qty}`}
                    </motion.span>
                  </AnimatePresence>
                </button>
              </div>

              {added && (
                <button
                  className="qv-viewbag"
                  onClick={() => {
                    closeQuickView()
                    openDrawer()
                  }}
                >
                  View bag & checkout →
                </button>
              )}

              <ul className="qv-perks">
                <li>Free shipping over $75</li>
                <li>30-day easy returns</li>
                <li>100% organic oils</li>
              </ul>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

export default QuickView
