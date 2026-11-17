import { useEffect, useRef, useState } from 'react'
import Preloader from './Preloader.jsx'
import { Areas, Commercial, Faq, Flow, Footer, HomeCheck, PriceBook, WhyUs } from './Sections.jsx'
import { House, HotWater, Services, Spot, Tape } from './Extras.jsx'
import { useRevealOnScroll } from './hooks.js'


// All business details below are placeholders for a demo brand.
const STATS = [
  { value: 2340, suffix: '', label: 'jobs completed in the last 12 months' },
  { value: 97, suffix: '%', label: 'of customers book us again' },
  { value: 14, suffix: '', label: 'licensed plumbers on the road' },
  { value: 9, suffix: ' yrs', label: 'looking after local homes' },
]

const ICONS = {
  shield: <path d="M12 3l7 3v5.5c0 4.2-2.9 7.6-7 9.5-4.1-1.9-7-5.3-7-9.5V6l7-3zm-3 9l2.2 2.2L15.5 10" />,
  calendar: <path d="M5 6h14v14H5zM5 10h14M9 3.5v4M15 3.5v4M9 14h.01M12 14h.01M15 14h.01M9 17h.01M12 17h.01" />,
  dollar: <path d="M12 3v18M16 7.5c-.6-1.3-2-2-4-2-2.3 0-3.8 1.1-3.8 2.9 0 4.2 8 2.200 8 6.500 0 1.900-1.700 3.100-4.200 3.100-2.200 0-3.800-.900-4.300-2.500" />,
  clock: <path d="M12 21a9 9 0 100-18 9 9 0 000 18zM12 7.500V12l3 2" />,
}

const HERO_TICKS = [
  ['shield', 'Licensed,', 'insured plumbers'],
  ['calendar', '12-month', 'workmanship guarantee'],
  ['dollar', 'Fixed upfront', 'pricing'],
  ['clock', 'On time, or', 'the callout is free'],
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
    <path d="M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.6 7.7l5.8-.8z" fill="#E3A93F" />
  </svg>
)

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
                <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6.500 3.500h3l1.500 4-2 1.500a12 12 0 006 6l1.500-2 4 1.500v3a2 2 0 01-2 2A16 16 0 014.500 5.500a2 2 0 012-2z" />
                </svg>
                0000 000 000
              </a>
            </nav>
            <a className="btn btn-yellow btn-sm" href="#price">
              Get my price <span aria-hidden="true">→</span>
            </a>
          </header>
        </div>

        <div className="hx">
          <div className="hx-media">
            <img className="hx-bg" src="/hero.jpg" alt="Water pouring from a brass tap into a round stone basin" draggable="false" />
            <div className="hx-pill">
              <span className="hx-faces" aria-hidden="true">
                <i>S</i>
                <i>J</i>
                <i>A</i>
              </span>
              <span>
                <strong>
                  <b aria-hidden="true" /> Sam is 20 min away
                </strong>
                <small>Tue, 9:14 am · tap repair</small>
              </span>
            </div>
          </div>
          <div className="hx-fade" aria-hidden="true" />

          <main id="top" className="wrap hx-inner">
            <div className="hx-copy">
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

              <h1 className="hx-title">
                Plumbing and
                <br />
                hot water,
                <br />
                <em>
                  priced in{' '}
                  <span>
                    30 seconds.
                    <svg className="hx-swoosh" viewBox="0 0 300 18" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M3 10 C 70 3, 190 2, 297 13 C 200 6, 90 6, 3 10 Z" />
                    </svg>
                  </span>
                </em>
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

              <ul className="hx-ticks">
                {HERO_TICKS.map(([icon, a, b]) => (
                  <li key={a}>
                    <span aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                        {ICONS[icon]}
                      </svg>
                    </span>
                    <p>
                      {a}
                      <br />
                      {b}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </main>
        </div>

        <Services />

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
