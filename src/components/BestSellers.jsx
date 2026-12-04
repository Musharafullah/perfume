import { useRef } from 'react'
import { perfumes } from '../data/perfumes'
import useReveal from '../lib/useReveal'
import flyToCart from '../lib/flyToCart'
import { scrollToSection } from '../lib/useLenis'
import { useCart } from '../store/CartContext'
import './BestSellers.css'

const MIST = [0, 1, 2, 3, 4]

const BestSellers = () => {
  const sectionRef = useReveal([
    { selector: '.bestsellers-top', y: 30, duration: 0.7 },
    { selector: '.bs-card', y: 60, scale: 0.94, duration: 0.7, stagger: 0.1, start: 'top 80%' },
  ])
  const { addItem, openQuickView } = useCart()
  const imgRefs = useRef({})

  const buy = (p) => {
    flyToCart(imgRefs.current[p.id])
    addItem(p.id)
  }

  return (
    <section className="bestsellers" id="best-sellers" ref={sectionRef}>
      <div className="bestsellers-top">
        <h2>Best Sellers</h2>
        <a
          href="#quiz"
          className="bestsellers-viewall"
          onClick={(e) => {
            e.preventDefault()
            scrollToSection('#quiz')
          }}
        >
          Find your scent <span aria-hidden="true">→</span>
        </a>
      </div>

      <div className="bestsellers-grid">
        {perfumes.map((p) => (
          <article className="bs-card" key={p.id} style={{ '--bs-accent': p.bgColor }}>
            <button
              className="bs-card-media"
              onClick={() => openQuickView(p.id)}
              aria-label={`Quick view ${p.name}`}
            >
              <span className="bs-card-mist" aria-hidden="true">
                {MIST.map((i) => (
                  <i key={i} style={{ '--i': i }} />
                ))}
              </span>
              <img
                src={p.bottle}
                alt=""
                className="bs-card-img"
                data-perfume-id={p.id}
                ref={(el) => (imgRefs.current[p.id] = el)}
              />
            </button>

            <div className="bs-card-info">
              <p className="bs-card-rating">
                <span aria-hidden="true">★</span> {p.rating}{' '}
                <span className="bs-card-reviews">({p.reviews})</span>
              </p>
              <p className="bs-card-price">${p.price}.00</p>
              <button className="bs-card-name" onClick={() => openQuickView(p.id)}>
                {p.name}
              </button>
              <ul className="bs-card-notes" aria-label="Key notes">
                {p.notes.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
              <div className="bs-card-actions">
                <button className="bs-card-add" onClick={() => buy(p)}>
                  Buy Now
                </button>
                <button className="bs-card-quick" onClick={() => openQuickView(p.id)} aria-label={`Quick view ${p.name}`}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinejoin="round"
                    />
                    <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.7" />
                  </svg>
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default BestSellers
