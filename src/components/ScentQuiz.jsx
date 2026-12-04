import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FaSun, FaMoon, FaCalendarDay, FaGlassCheers, FaWind, FaFire, FaSpa, FaFeather, FaBolt, FaLeaf, FaGem, FaHeart } from 'react-icons/fa'
import { getPerfume, perfumes } from '../data/perfumes'
import { useCart } from '../store/CartContext'
import flyToCart from '../lib/flyToCart'
import useReveal from '../lib/useReveal'
import './ScentQuiz.css'

// Each answer gives points to the fragrances it fits. Highest total wins;
// ties go to the scent the "feel" question (Q2) pointed at most strongly.
const QUESTIONS = [
  {
    q: 'When will you wear it most?',
    answers: [
      { label: 'Sunny days', icon: FaSun, points: { 'blue-wave': 2, 'lavender-blossom': 1 }, why: 'made for daytime' },
      { label: 'Evenings out', icon: FaMoon, points: { 'oud-wood': 2, 'ruby-passion': 1 }, why: 'made for evenings' },
      { label: 'Every day', icon: FaCalendarDay, points: { 'lavender-blossom': 2, 'blue-wave': 1 }, why: 'easy to wear every day' },
      { label: 'Special occasions', icon: FaGlassCheers, points: { 'ruby-passion': 2, 'oud-wood': 1 }, why: 'made for big moments' },
    ],
  },
  {
    q: 'Which feels most like you?',
    answers: [
      { label: 'Fresh & airy', icon: FaWind, points: { 'blue-wave': 3, 'lavender-blossom': 1 }, why: 'fresh and airy' },
      { label: 'Warm & cosy', icon: FaFire, points: { 'oud-wood': 3, 'ruby-passion': 1 }, why: 'warm and cosy' },
      { label: 'Floral & romantic', icon: FaHeart, points: { 'ruby-passion': 3, 'lavender-blossom': 1 }, why: 'floral and romantic' },
      { label: 'Calm & soft', icon: FaSpa, points: { 'lavender-blossom': 3, 'blue-wave': 1 }, why: 'calm and soft' },
    ],
  },
  {
    q: 'How should it come across?',
    answers: [
      { label: 'Bold & noticed', icon: FaBolt, points: { 'oud-wood': 2, 'ruby-passion': 1 }, why: 'bold enough to be noticed' },
      { label: 'Soft & close', icon: FaFeather, points: { 'lavender-blossom': 2, 'blue-wave': 1 }, why: 'soft and close to the skin' },
      { label: 'Clean & confident', icon: FaLeaf, points: { 'blue-wave': 2, 'lavender-blossom': 1 }, why: 'clean and confident' },
      { label: 'Sweet & seductive', icon: FaGem, points: { 'ruby-passion': 2, 'oud-wood': 1 }, why: 'sweet and seductive' },
    ],
  },
]

const scoreAnswers = (picks) => {
  const totals = Object.fromEntries(perfumes.map((p) => [p.id, 0]))
  picks.forEach((a) => Object.entries(a.points).forEach(([id, n]) => (totals[id] += n)))
  const feelFavourite = Object.entries(picks[1].points).sort((a, b) => b[1] - a[1])[0][0]
  const best = Object.entries(totals).sort(
    (a, b) => b[1] - a[1] || (b[0] === feelFavourite) - (a[0] === feelFavourite)
  )[0][0]
  return getPerfume(best)
}

const slide = {
  enter: (dir) => ({ x: dir * 60, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir) => ({ x: dir * -60, opacity: 0 }),
}

const ScentQuiz = () => {
  // step: -1 intro, 0..2 questions, 3 result
  const [[step, dir], setStep] = useState([-1, 1])
  const [picks, setPicks] = useState([])
  const { addItem, openQuickView } = useCart()
  const sectionRef = useReveal([{ selector: '.quiz-card', y: 60, scale: 0.97, duration: 0.8 }])

  const go = (next) => setStep([next, next > step ? 1 : -1])

  const choose = (answer) => {
    const nextPicks = [...picks.slice(0, step), answer]
    setPicks(nextPicks)
    go(step + 1)
  }

  const restart = () => {
    setPicks([])
    go(0)
  }

  const result = step === QUESTIONS.length ? scoreAnswers(picks) : null

  return (
    <section className="quiz" id="quiz" ref={sectionRef}>
      <div className="quiz-card" style={result ? { '--quiz-accent': result.bgColor } : undefined}>
        {step >= 0 && step < QUESTIONS.length && (
          <div className="quiz-progress" aria-hidden="true">
            {QUESTIONS.map((_, i) => (
              <span key={i} className={i <= step ? 'is-done' : ''} />
            ))}
          </div>
        )}

        <AnimatePresence mode="wait" custom={dir} initial={false}>
          {step === -1 && (
            <motion.div key="intro" className="quiz-intro" custom={dir} variants={slide} initial="enter" animate="center" exit="exit">
              <div className="quiz-intro-bottles" aria-hidden="true">
                {perfumes.map((p, i) => (
                  <img key={p.id} src={p.bottle} alt="" className="bottle-crop" style={{ '--i': i }} />
                ))}
              </div>
              <span className="quiz-kicker">30-second scent quiz</span>
              <h2>Not sure which one is you?</h2>
              <p>Answer three quick questions and we’ll match you with your Fruitivo signature.</p>
              <button className="quiz-btn" onClick={() => go(0)}>
                Start the quiz →
              </button>
            </motion.div>
          )}

          {step >= 0 && step < QUESTIONS.length && (
            <motion.div key={`q${step}`} className="quiz-step" custom={dir} variants={slide} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }}>
              <p className="quiz-count">
                Question {step + 1} of {QUESTIONS.length}
              </p>
              <h3>{QUESTIONS[step].q}</h3>
              <div className="quiz-answers">
                {QUESTIONS[step].answers.map((a, i) => {
                  const Icon = a.icon
                  const picked = picks[step] === a
                  return (
                    <motion.button
                      key={a.label}
                      className={`quiz-answer ${picked ? 'is-picked' : ''}`}
                      onClick={() => choose(a)}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.05 * i }}
                      whileTap={{ scale: 0.96 }}
                    >
                      <span className="quiz-answer-icon">
                        <Icon size={18} />
                      </span>
                      {a.label}
                    </motion.button>
                  )
                })}
              </div>
              <button className="quiz-back" onClick={() => go(step - 1)}>
                ← Back
              </button>
            </motion.div>
          )}

          {result && (
            <motion.div key="result" className="quiz-result" custom={dir} variants={slide} initial="enter" animate="center" exit="exit">
              <div className="quiz-result-stage" style={{ background: result.bgColor }}>
                <div className="quiz-result-glow" style={{ background: result.circleColor }} />
                <motion.img
                  src={result.bottle}
                  className="bottle-crop"
                  alt={result.name}
                  initial={{ y: 60, rotate: -12, opacity: 0 }}
                  animate={{ y: 0, rotate: 0, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 120, damping: 14, delay: 0.15 }}
                />
              </div>
              <div className="quiz-result-text">
                <span className="quiz-kicker">Your Fruitivo match</span>
                <h3>{result.name}</h3>
                <p className="quiz-result-why">
                  You want something {picks[1].why}, {picks[2].why}, and {picks[0].why}. {result.description}
                </p>
                <ul className="quiz-result-notes">
                  {result.notes.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
                <div className="quiz-result-actions">
                  <button
                    className="quiz-btn quiz-btn--accent"
                    onClick={(e) => {
                      flyToCart(e.currentTarget.closest('.quiz-result').querySelector('.quiz-result-stage img'))
                      addItem(result.id)
                    }}
                  >
                    Add to Bag · ${result.price}
                  </button>
                  <button className="quiz-btn quiz-btn--ghost" onClick={() => openQuickView(result.id)}>
                    See details
                  </button>
                </div>
                <button className="quiz-back" onClick={restart}>
                  ↺ Retake the quiz
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

export default ScentQuiz
