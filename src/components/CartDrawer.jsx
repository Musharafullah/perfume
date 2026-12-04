import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useCart } from '../store/CartContext'
import useOverlay from '../lib/useOverlay'
import { scrollToSection } from '../lib/useLenis'
import {
  DISCOUNT_CODE,
  FREE_SHIPPING_AT,
  SIZES,
  getPerfume,
  priceFor,
} from '../data/perfumes'
import './CartDrawer.css'

const money = (n) => `$${n.toFixed(2)}`

const CartDrawer = () => {
  const {
    items,
    totals,
    drawerOpen,
    closeDrawer,
    setQty,
    discountApplied,
    applyDiscount,
    showToast,
  } = useCart()
  const panelRef = useOverlay(drawerOpen, closeDrawer)
  const [code, setCode] = useState('')
  const [codeError, setCodeError] = useState('')

  const progress = Math.min(1, 1 - totals.toFreeShipping / FREE_SHIPPING_AT)
  const freeShipping = totals.count > 0 && totals.toFreeShipping === 0

  const submitCode = (e) => {
    e.preventDefault()
    if (code.trim().toUpperCase() === DISCOUNT_CODE) {
      applyDiscount()
      setCode('')
      setCodeError('')
      showToast('20% off applied to your bag', 'success')
    } else {
      setCodeError('That code isn’t valid. Try FRUITIVO20.')
    }
  }

  return (
    <AnimatePresence>
      {drawerOpen && (
        <div className="cart-root" role="dialog" aria-modal="true" aria-label="Your bag">
          <motion.div
            className="cart-scrim"
            onClick={closeDrawer}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          />
          <motion.aside
            className="cart-panel"
            ref={panelRef}
            data-lenis-prevent
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.32, 0.72, 0, 1] }}
          >
            <header className="cart-head">
              <h2>
                Your Bag <span className="cart-head-count">({totals.count})</span>
              </h2>
              <button className="cart-close" onClick={closeDrawer} aria-label="Close bag" data-autofocus>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </header>

            {items.length > 0 && (
              <div className="cart-ship">
                <p>
                  {freeShipping ? (
                    <>
                      <strong>You’ve unlocked free shipping</strong> 🎉
                    </>
                  ) : (
                    <>
                      You’re <strong>{money(totals.toFreeShipping)}</strong> away from free shipping
                    </>
                  )}
                </p>
                <div className="cart-ship-track">
                  <motion.div
                    className="cart-ship-fill"
                    initial={false}
                    animate={{ scaleX: progress }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                  />
                </div>
              </div>
            )}

            {items.length === 0 ? (
              <div className="cart-empty">
                <div className="cart-empty-art" aria-hidden="true">
                  {['ruby-passion', 'oud-wood', 'lavender-blossom'].map((id, i) => (
                    <img key={id} src={getPerfume(id).bottle} alt="" className="bottle-crop" style={{ '--i': i }} />
                  ))}
                </div>
                <p className="cart-empty-title">Your bag is empty</p>
                <p className="cart-empty-sub">Find a scent that feels like you.</p>
                <button
                  className="cart-btn cart-btn--dark"
                  onClick={() => {
                    closeDrawer()
                    setTimeout(() => scrollToSection('#best-sellers'), 350)
                  }}
                >
                  Explore Best Sellers
                </button>
              </div>
            ) : (
              <ul className="cart-items">
                <AnimatePresence initial={false}>
                  {items.map((item) => {
                    const p = getPerfume(item.id)
                    const size = SIZES.find((s) => s.id === item.size)
                    const unit = priceFor(p, item.size)
                    return (
                      <motion.li
                        key={`${item.id}-${item.size}`}
                        className="cart-item"
                        layout
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 60, height: 0, marginBottom: 0, paddingTop: 0, paddingBottom: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="cart-item-thumb" style={{ background: p.bgColor }}>
                          <img src={p.bottle} alt="" className="bottle-crop" />
                        </div>
                        <div className="cart-item-info">
                          <p className="cart-item-name">{p.name}</p>
                          <p className="cart-item-meta">
                            {size?.label} · {money(unit)}
                          </p>
                          <div className="cart-qty" aria-label={`Quantity of ${p.name}`}>
                            <button
                              onClick={() => setQty(item.id, item.size, item.qty - 1)}
                              aria-label={item.qty === 1 ? `Remove ${p.name}` : 'Decrease quantity'}
                            >
                              −
                            </button>
                            <span aria-live="polite">{item.qty}</span>
                            <button
                              onClick={() => setQty(item.id, item.size, item.qty + 1)}
                              aria-label="Increase quantity"
                              disabled={item.qty >= 9}
                            >
                              +
                            </button>
                          </div>
                        </div>
                        <div className="cart-item-end">
                          <p className="cart-item-total">{money(unit * item.qty)}</p>
                          <button className="cart-item-remove" onClick={() => setQty(item.id, item.size, 0)}>
                            Remove
                          </button>
                        </div>
                      </motion.li>
                    )
                  })}
                </AnimatePresence>
              </ul>
            )}

            {items.length > 0 && (
              <footer className="cart-foot">
                {discountApplied ? (
                  <p className="cart-code-applied">
                    <span className="cart-code-chip">{DISCOUNT_CODE}</span> 20% off applied
                  </p>
                ) : (
                  <form className="cart-code" onSubmit={submitCode}>
                    <input
                      value={code}
                      onChange={(e) => {
                        setCode(e.target.value)
                        setCodeError('')
                      }}
                      placeholder="Promo code"
                      aria-label="Promo code"
                      aria-invalid={Boolean(codeError)}
                    />
                    <button type="submit">Apply</button>
                  </form>
                )}
                {codeError && <p className="cart-code-error">{codeError}</p>}

                <dl className="cart-sums">
                  <div>
                    <dt>Subtotal</dt>
                    <dd>{money(totals.subtotal)}</dd>
                  </div>
                  {totals.discount > 0 && (
                    <div className="is-discount">
                      <dt>Discount</dt>
                      <dd>−{money(totals.discount)}</dd>
                    </div>
                  )}
                  <div>
                    <dt>Shipping</dt>
                    <dd>{freeShipping ? 'Free' : 'Calculated at checkout'}</dd>
                  </div>
                  <div className="is-total">
                    <dt>Total</dt>
                    <dd>{money(totals.total)}</dd>
                  </div>
                </dl>
                <button
                  className="cart-btn cart-btn--accent"
                  onClick={() => showToast('Checkout isn’t connected yet. This is a demo store.')}
                >
                  Checkout · {money(totals.total)}
                </button>
              </footer>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}

export default CartDrawer
