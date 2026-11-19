import { useEffect, useRef, useState } from 'react'
import Preloader from './Preloader.jsx'
import HeroSection from './HeroSection.jsx'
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
            </nav>
            <div className="nav-actions">
              <a className="nav-phone" href="tel:0000000000">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6.500 3.500h3l1.500 4-2 1.500a12 12 0 006 6l1.500-2 4 1.500v3a2 2 0 01-2 2A16 16 0 014.500 5.500a2 2 0 012-2z" />
                </svg>
                0000 000 000
              </a>
              <a className="btn btn-yellow btn-sm" href="#price">
                Get my price <span aria-hidden="true">→</span>
              </a>
            </div>
          </header>
        </div>

        {/* REDESIGNED LUXURY HERO SECTION */}
        <HeroSection isReady={ready} />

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
