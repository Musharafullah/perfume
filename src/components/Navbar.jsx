import { useEffect, useState } from 'react'
import { useCart } from '../store/CartContext'
import { scrollToSection } from '../lib/useLenis'
import CartBadge from './CartBadge'
import './Navbar.css'

const NAV_ITEMS = [
  { label: 'Home', id: 'home' },
  { label: 'Shop', id: 'best-sellers' },
  { label: 'Scent Notes', id: 'notes' },
  { label: 'Scent Quiz', id: 'quiz' },
  { label: 'Reviews', id: 'reviews' },
  { label: 'Contact', id: 'contact' },
]

const NAV_OFFSET = -84

const Navbar = () => {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { openDrawer, totals } = useCart()

  // Solid bar once the page moves, and highlight whichever section sits
  // under the top 40% of the screen.
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      setScrolled(window.scrollY > 30)
      const line = window.innerHeight * 0.4
      let current = 'home'
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id)
        if (el && el.getBoundingClientRect().top <= line) current = item.id
      }
      // The footer is short: count it as current once the page bottoms out.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = 'contact'
      setActive(current)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const go = (e, id) => {
    e.preventDefault()
    setOpen(false)
    scrollToSection(`#${id}`, id === 'home' ? 0 : NAV_OFFSET)
  }

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-menu-open' : ''}`}>
      <nav className="navbar" aria-label="Main">
        <a href="#home" className="navbar-logo" onClick={(e) => go(e, 'home')}>
          Fruitivo
          <span className="navbar-logo-dot">.</span>
          <svg className="navbar-logo-leaf" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M4 20c0-8 6-14 14-14 0 8-6 14-14 14Z" fill="#4CAF50" />
          </svg>
        </a>

        <button
          className="navbar-burger"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          <span />
          <span />
          <span />
        </button>

        <ul className={`navbar-links ${open ? 'is-open' : ''}`}>
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`navbar-link ${active === item.id ? 'is-active' : ''}`}
                aria-current={active === item.id ? 'true' : undefined}
                onClick={(e) => go(e, item.id)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="navbar-icons">
          <button
            className="navbar-icon-btn navbar-cart"
            aria-label={`Open bag, ${totals.count} item${totals.count === 1 ? '' : 's'}`}
            onClick={openDrawer}
            data-cart-target
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M3 4h2l2.4 12.2a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.6L21 8H6"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="10" cy="21" r="1.4" fill="currentColor" />
              <circle cx="17" cy="21" r="1.4" fill="currentColor" />
            </svg>
            <CartBadge />
          </button>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
