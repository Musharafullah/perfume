import { AnimatePresence, motion } from 'framer-motion'
import { useCart } from '../store/CartContext'

// Item count on a cart icon. Re-keyed on every add so it "pops" each time,
// timed to land with the flying bottle.
const CartBadge = ({ className = 'cart-badge' }) => {
  const { totals, bump } = useCart()
  return (
    <AnimatePresence>
      {totals.count > 0 && (
        <motion.span
          key={bump}
          className={className}
          initial={{ scale: bump ? 0.4 : 1 }}
          animate={{ scale: [null, 1.35, 1] }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ duration: 0.45, delay: bump ? 0.75 : 0, times: [0, 0.6, 1] }}
          aria-hidden="true"
        >
          {totals.count}
        </motion.span>
      )}
    </AnimatePresence>
  )
}

export default CartBadge
