import { AnimatePresence, motion } from 'framer-motion'
import { useCart } from '../store/CartContext'
import './Toast.css'

const Toast = () => {
  const { toast } = useCart()
  return (
    <div className="toast-region" role="status" aria-live="polite">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.key}
            className={`toast toast--${toast.tone}`}
            initial={{ y: -24, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -16, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
          >
            <span className="toast-dot" aria-hidden="true" />
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Toast
