import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import {
  DEFAULT_SIZE,
  DISCOUNT_RATE,
  FREE_SHIPPING_AT,
  getPerfume,
  priceFor,
} from '../data/perfumes'

const CartContext = createContext(null)
const STORAGE_KEY = 'fruitivo-cart-v1'

const readStored = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : null
    return {
      items: Array.isArray(parsed?.items) ? parsed.items.filter((i) => getPerfume(i.id)) : [],
      discount: Boolean(parsed?.discount),
    }
  } catch {
    return { items: [], discount: false }
  }
}

export function CartProvider({ children }) {
  const [state, setState] = useState(readStored)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [quickViewId, setQuickViewId] = useState(null)
  // The perfume currently showcased in the hero; the phone buy bar sells it.
  const [featuredId, setFeaturedId] = useState(null)
  const [toast, setToast] = useState(null)
  // Bumped on every add so the cart badge can replay its "pop" animation.
  const [bump, setBump] = useState(0)
  const toastTimer = useRef(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      /* storage blocked: cart still works for this visit */
    }
  }, [state])

  const showToast = useCallback((message, tone = 'default') => {
    clearTimeout(toastTimer.current)
    setToast({ message, tone, key: Date.now() })
    toastTimer.current = setTimeout(() => setToast(null), 2600)
  }, [])

  const addItem = useCallback((id, size = DEFAULT_SIZE, qty = 1) => {
    setState((s) => {
      const existing = s.items.find((i) => i.id === id && i.size === size)
      const items = existing
        ? s.items.map((i) => (i === existing ? { ...i, qty: Math.min(i.qty + qty, 9) } : i))
        : [...s.items, { id, size, qty }]
      return { ...s, items }
    })
    setBump((b) => b + 1)
  }, [])

  const setQty = useCallback((id, size, qty) => {
    setState((s) => ({
      ...s,
      items:
        qty <= 0
          ? s.items.filter((i) => !(i.id === id && i.size === size))
          : s.items.map((i) => (i.id === id && i.size === size ? { ...i, qty: Math.min(qty, 9) } : i)),
    }))
  }, [])

  const applyDiscount = useCallback(() => setState((s) => ({ ...s, discount: true })), [])

  const totals = useMemo(() => {
    const count = state.items.reduce((n, i) => n + i.qty, 0)
    const subtotal = state.items.reduce((n, i) => n + priceFor(getPerfume(i.id), i.size) * i.qty, 0)
    const discount = state.discount ? Math.round(subtotal * DISCOUNT_RATE * 100) / 100 : 0
    const afterDiscount = subtotal - discount
    const toFreeShipping = Math.max(0, FREE_SHIPPING_AT - afterDiscount)
    return { count, subtotal, discount, total: afterDiscount, toFreeShipping }
  }, [state])

  const value = {
    items: state.items,
    discountApplied: state.discount,
    totals,
    bump,
    addItem,
    setQty,
    applyDiscount,
    drawerOpen,
    openDrawer: () => {
      // The open bag already confirms what was added, so drop any toast
      // that would otherwise sit on top of the bag header on phones.
      clearTimeout(toastTimer.current)
      setToast(null)
      setDrawerOpen(true)
    },
    closeDrawer: () => setDrawerOpen(false),
    quickViewId,
    openQuickView: setQuickViewId,
    closeQuickView: () => setQuickViewId(null),
    toast,
    showToast,
    featuredId,
    setFeaturedId,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => useContext(CartContext)
