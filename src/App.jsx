import { useEffect, useRef, useState } from 'react'
import Preloader from './Preloader.jsx'
import HeroSection from './HeroSection.jsx'
import WhyCopperline from './WhyCopperline.jsx'
import { Areas, Commercial, Faq, Flow, Footer, HomeCheck, PriceBook, WhyUs } from './Sections.jsx'
import { House, HotWater, Services, Spot, Tape } from './Extras.jsx'
import ServicesSection from './ServicesSection.jsx'
import TestimonialsSection from "./TestimonialsSection";
import CTASection from "./CTASection";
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
  useRevealOnScroll()

  // no scrolling under the preloader
  useEffect(() => {
    document.documentElement.style.overflow = ready ? '' : 'hidden'
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [ready])

  return (
    <>
      <Preloader onDone={() => setReady(true)} />

      <div className={`page ${ready ? 'is-ready' : ''}`}>
        {/* REDESIGNED COPPERLINE HERO SECTION — header is embedded inside */}
        <HeroSection isReady={ready} />

        
        {/* CONTINUOUS STATIC BACKGROUND — SECOND SECTION TO CTA */}
        <main className="copperline-background">
          <WhyCopperline />
          <ServicesSection />
          <TestimonialsSection />
          <CTASection />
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
