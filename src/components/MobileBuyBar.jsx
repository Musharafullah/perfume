import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useCart } from '../store/CartContext'
import { getPerfume, perfumes } from '../data/perfumes'
import flyToCart from '../lib/flyToCart'
import './MobileBuyBar.css'

const PHONE = '(max-width: 720px)'

// On phones, once the hero has scrolled away, keep the showcased perfume one
// tap from the bag. Hidden while the bag or quick view is open, and near the
// footer so it never covers the newsletter or links.
const MobileBuyBar = () => {
  const { featuredId, addItem, openQuickView, drawerOpen, quickViewId } = useCart()
  const [isPhone, setIsPhone] = useState(() => window.matchMedia(PHONE).matches)
  const [pastHero, setPastHero] = useState(false)
  const [nearFooter, setNearFooter] = useState(false)
  const imgRef = useRef(null)
  const perfume = getPerfume(featuredId) ?? perfumes[0]

  useEffect(() => {
    const mq = window.matchMedia(PHONE)
    const onChange = () => setIsPhone(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const hero = document.getElementById('home')
    const footer = document.getElementById('contact')
    const heroIo = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting), { threshold: 0.05 })
    const footIo = new IntersectionObserver(([e]) => setNearFooter(e.isIntersecting))
    if (hero) heroIo.observe(hero)
    if (footer) footIo.observe(footer)
    return () => {
      heroIo.disconnect()
      footIo.disconnect()
    }
  }, [])

  const visible = isPhone && pastHero && !nearFooter && !drawerOpen && !quickViewId

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="buybar"
          style={{ '--buybar-accent': perfume.bgColor }}
          initial={{ y: '120%' }}
          animate={{ y: 0 }}
          exit={{ y: '120%' }}
          transition={{ type: 'spring', stiffness: 320, damping: 32 }}
        >
          <button className="buybar-info" onClick={() => openQuickView(perfume.id)} aria-label={`Quick view ${perfume.name}`}>
            <span className="buybar-thumb">
              <img ref={imgRef} src={perfume.bottle} alt="" className="bottle-crop" />
            </span>
            <span className="buybar-text">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={perfume.id}
                  className="buybar-name"
                  initial={{ y: 8, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -8, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {perfume.name}
                </motion.span>
              </AnimatePresence>
              <span className="buybar-meta">
                {perfume.volume} · ★ {perfume.rating}
              </span>
            </span>
          </button>
          <button
            className="buybar-add"
            onClick={() => {
              flyToCart(imgRef.current)
              addItem(perfume.id)
            }}
          >
            Add · ${perfume.price}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default MobileBuyBar
