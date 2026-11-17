import { useEffect, useRef, useState } from 'react'
import Preloader from './Preloader.jsx'
import { Areas, Commercial, Faq, Flow, Footer, HomeCheck, PriceBook, WhyUs } from './Sections.jsx'
import { House, HotWater, Spot, Tape } from './Extras.jsx'
import { useRevealOnScroll } from './hooks.js'

// Placeholder stock photo (Unsplash). Swap for the client's own job photo.
const HERO_PHOTO = 'https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1500&q=80'

// All business details below are placeholders for a demo brand.
const STATS = [
  { value: 2340, suffix: '', label: 'jobs completed in the last 12 months' },
  { value: 97, suffix: '%', label: 'of customers book us again' },
  { value: 14, suffix: '', label: 'licensed plumbers on the road' },
  { value: 9, suffix: ' yrs', label: 'looking after local homes' },
]

const TICKS = [
  'Licensed, insured plumbers',
  'Fixed upfront pricing',
  '12-month workmanship guarantee',
  'On time, or the callout is free',
]

const clamp = (v, a, b) => Math.min(Math.max(v, a), b)

function CountUp({ to, suffix, run }) {
  const [n, setN] = useState(0)
  const raf = useRef(0)
  useEffect(() => {
    if (!run) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setN(to)
      return
    }
    let start = 0
    const dur = 1700
    const tick = (now) => {
      if (!start) start = now
      const p = Math.min((now - start) / dur, 1)
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf.current)
  }, [run, to])
  return (
    <>
      {n.toLocaleString('en-US')}
      {suffix}
    </>
  )
}

const Star = () => (
  <svg viewBox="0 0 20 20" width="15" height="15" aria-hidden="true">
    <path d="M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.6 7.7l5.8-.8z" fill="#F5C518" />
  </svg>
)

const Check = () => (
  <span className="tick-ico" aria-hidden="true">
    <svg viewBox="0 0 16 16" width="11" height="11">
      <path d="M3 8.5l3.2 3L13 4.8" fill="none" stroke="#161B30" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </span>
)

// Hero picture: a photo with a draggable before/after divider.
function BeforeAfter() {
  const [pos, setPos] = useState(0.62)
  const card = useRef(null)
  const dragging = useRef(false)
  const fromEvent = (e) => {
    const r = card.current.getBoundingClientRect()
    setPos(clamp((e.clientX - r.left) / r.width, 0.06, 0.94))
  }

  return (
    <div
      className="art-card"
      ref={card}
    >
      <img className="ba-img" src={HERO_PHOTO} alt="A bright, finished bathroom with a freestanding bath and wall tapware" draggable="false" />

      <div className="ba-before" style={{ left: `${pos * 100}%` }} aria-hidden="true" />
      <span className="ba-tag ba-tag-after">After</span>
      <span className="ba-tag ba-tag-before">Before</span>

      <button
        type="button"
        className="ba-handle"
        style={{ left: `${pos * 100}%` }}
        role="slider"
        aria-label="Drag to compare before and after"
        aria-valuemin={6}
        aria-valuemax={94}
        aria-valuenow={Math.round(pos * 100)}
        onPointerDown={(e) => {
          dragging.current = true
          e.currentTarget.setPointerCapture(e.pointerId)
        }}
        onPointerMove={(e) => dragging.current && fromEvent(e)}
        onPointerUp={() => (dragging.current = false)}
        onPointerCancel={() => (dragging.current = false)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') setPos((p) => clamp(p - 0.04, 0.06, 0.94))
          if (e.key === 'ArrowRight') setPos((p) => clamp(p + 0.04, 0.06, 0.94))
        }}
      >
        <span className="ba-grip" aria-hidden="true" />
      </button>
    </div>
  )
}

export default function App() {
  const [ready, setReady] = useState(false)
  const [stuck, setStuck] = useState(false)
  const bar = useRef(null)
  useRevealOnScroll()

  // no scrolling under the preloader
  useEffect(() => {
    document.documentElement.style.overflow = ready ? '' : 'hidden'
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [ready])

  useEffect(() => {
    const on = () => {
      setStuck(window.scrollY > 8)
      const max = document.documentElement.scrollHeight - window.innerHeight
      bar.current?.style.setProperty('--scroll', max > 0 ? (window.scrollY / max).toFixed(4) : 0)
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <>
      <Preloader onDone={() => setReady(true)} />

      <div className={`page ${ready ? 'is-ready' : ''}`}>
        <div className={`nav-bar ${stuck ? 'is-stuck' : ''}`} ref={bar}>
          <span className="nav-progress" aria-hidden="true" />
          <header className="nav wrap">
            <a className="logo" href="#top" aria-label="Copperline home">
              copperline
            </a>
            <nav className="nav-links" aria-label="Main">
              <a href="#price">Pricing</a>
              <a href="#how">How it works</a>
              <a href="#diagnose">Diagnose</a>
              <a href="#hot-water">Hot water</a>
              <a href="#commercial">Commercial</a>
              <a href="#areas">Areas</a>
              <a href="#faq">FAQ</a>
              <a className="nav-phone" href="tel:0000000000">
                0000 000 000
              </a>
            </nav>
            <a className="btn btn-yellow btn-sm" href="#price">
              Get my price
            </a>
          </header>
        </div>

        <div className="first-screen">
          <main id="top" className="hero wrap">
            <div className="hero-copy">
              <p className="rating">
                <span className="stars">
                  <Star />
                  <Star />
                  <Star />
                  <Star />
                  <Star />
                </span>
                4.9 from 212 Google reviews
              </p>

              <h1>
                Plumbing and hot water, <span className="mark">priced in 30 seconds.</span>
              </h1>

              <p className="lede">
                Pick the job, tell us the fixture, see the exact price and book a time. The same licensed plumber
                every visit, bringing everything needed and on site within 60 minutes. Upfront, and tidy too.
              </p>

              <div className="cta-row">
                <a className="btn btn-dark" href="#price">
                  See my price <span aria-hidden="true">→</span>
                </a>
                <a className="btn btn-line" href="#commercial">
                  Running a business? Site plans
                </a>
              </div>

              <ul className="ticks">
                {TICKS.map((t) => (
                  <li key={t}>
                    <Check />
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <div className="hero-art">
              <BeforeAfter />

              <div className="art-float">
                <span className="float-dot" aria-hidden="true">
                  <svg viewBox="0 0 16 16" width="12" height="12">
                    <path d="M3 8.5l3.2 3L13 4.8" fill="none" stroke="#161B30" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <div>
                  <strong>Sam is 20 min away</strong>
                  <span>Tue, 9:14 am · tap repair</span>
                </div>
              </div>

              <p className="art-caption">
                <span>Bathroom refit, before and after</span>
                <span>Drag the handle ↔</span>
              </p>
            </div>
          </main>

          <section className="stats" aria-label="Key numbers">
            <div className="wrap stats-grid">
              {STATS.map((s) => (
                <div className="stat" key={s.label}>
                  <strong>
                    <CountUp to={s.value} suffix={s.suffix} run={ready} />
                  </strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        <PriceBook />
        <Flow />
        <Tape />
        <Spot />
        <House />
        <HomeCheck />
        <HotWater />
        <WhyUs />
        <Commercial />
        <Areas />
        <Faq />
        <Footer />

      </div>
    </>
  )
}
