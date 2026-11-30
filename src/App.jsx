import { useEffect, useState } from 'react'
import Preloader from './Preloader.jsx'
import HeroSection from './HeroSection.jsx'
import WhyChooseUs from './WhyChooseUs.jsx';
import WhyCopperline from './WhyCopperline.jsx';
import ServicesSection from './ServicesSection.jsx'
import BranchesSection from './BranchesSection.jsx'
import CTASection from './CTASection.jsx'
import Footer from './Footer.jsx'

// All business details below are placeholders for a demo brand.
export default function App() {
  const [ready, setReady] = useState(false)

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
        {/* 1 */}
        <HeroSection isReady={ready} />

        <main className="copperline-background">
          {/* 2 */}
          <WhyCopperline />
          {/* 3 */}
          <ServicesSection />
          <WhyChooseUs/>
          {/* 4 */}
          <BranchesSection />
          {/* TestimonialsSection.jsx is switched off until there are real reviews and figures */}
          {/* 5 */}
          <CTASection />
        </main>

        {/* 6 */}
        <Footer />
      </div>
    </>
  )
}

