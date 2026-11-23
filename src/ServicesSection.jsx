import { useState, useEffect, useRef } from 'react'
import {
  Pipette,
  Bath,
  GitCommit,
  Flame,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Wrench
} from 'lucide-react'
import './ServicesSection.css'

const SERVICES = [
  {
    id: 'tap',
    number: '01',
    title: 'Tap installation and repair',
    category: 'PRECISION FITTING & HYDRO-CONTROL',
    overview:
      'From precision ceramic-disc tap fittings to high-pressure fixture retrofits, we eliminate leaks and restore optimal water flow.',
    pills: ['Ceramic Cartridge Fit', 'High-Pressure Aerators', 'Drip-Stop Calibration'],
    specTitle: 'Architectural Tapware & Mixer Calibration',
    specDesc:
      'Zero-drip seating, thermostatic temperature balancing, and concealed fixture alignment engineered for lifelong smooth flow.',
    image: '/services/tap.webp',
    video: '/videos/tap.mp4',
    icon: (
      <svg
        viewBox="0 0 24 24"
        width="22"
        height="22"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 2v4M8 6h8M6 10h12v3a6 6 0 0 1-6 6 6 6 0 0 1-6-6v-3z" />
        <path d="M12 19v3" />
      </svg>
    ),
  },
  {
    id: 'bathtub',
    number: '02',
    title: 'Bathtub installation and repair',
    category: 'SANITARY ARCHITECTURE',
    overview:
      'Enjoy complete comfort with professionally installed and repaired bathtubs, engineered with watertight seals.',
    pills: ['Freestanding Tub Rough-In', 'Concealed Floor Fillers', 'Overflow & Drain Sealing'],
    specTitle: 'Freestanding & Alcove Sanctuary Engineering',
    specDesc:
      'Sub-floor trap alignment & high-flow tub filler integration with 100% moisture barrier insulation.',
    image: '/services/bathtub.webp',
    video: '/videos/bathtub.mp4',
    icon: (
      <svg
        viewBox="0 0 24 24"
        width="22"
        height="22"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M4 12h16a1 1 0 0 1 1 1v3a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-3a1 1 0 0 1 1-1z" />
        <path d="M6 12V5a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v2" />
        <path d="M6 20v2M18 20v2" />
      </svg>
    ),
  },
  {
    id: 'pipe',
    number: '03',
    title: 'Pipe installation and repair',
    category: 'CONDUIT & INFRASTRUCTURE',
    overview:
      'Dependable whole-home copper and multilayer piping, eliminating hidden pressure drops and structural leaks.',
    pills: ['Acoustic Pipe Lagging', 'Hydrostatic Pressure Testing', 'Corrosion-Proof Solder'],
    specTitle: 'High-Volume Pressure & Drain Network Topology',
    specDesc:
      'Precision jointing, thermal expansion loops, and acoustic damping for silent, burst-resistant domestic lines.',
    image: '/services/pipe.webp',
    video: '/videos/pipe.mp4',
    icon: (
      <svg
        viewBox="0 0 24 24"
        width="22"
        height="22"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="4" width="18" height="5" rx="1.5" />
        <path d="M7 9v11" />
        <path d="M17 9v6h-5" />
      </svg>
    ),
  },
  {
    id: 'geyser',
    number: '04',
    title: 'Geyser installation and repair',
    category: 'THERMAL WATER SYSTEMS',
    overview:
      'Safe, energy-efficient thermal water heating solutions calibrated for continuous hot water delivery.',
    pills: ['Pressure Valve Calibration', 'Titanium Anode Upgrade', 'Thermostat Safety Rig'],
    specTitle: 'High-Efficiency Thermal Storage & Safety Matrix',
    specDesc:
      'Dual-element fail-safe wiring, expansion relief routing, and rapid heat retention jacket setup.',
    image: '/services/geyser.webp',
    video: '/videos/geyser.mp4',
    icon: (
      <svg
        viewBox="0 0 24 24"
        width="22"
        height="22"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="5" y="3" width="14" height="18" rx="4" />
        <circle cx="12" cy="11" r="3" />
        <path d="M12 17v2" />
        <path d="M9 21h6" />
      </svg>
    ),
  },
]

export default function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(1) // Default to Bathtub (02) as in reference screenshot
  const [videoPlaying, setVideoPlaying] = useState(false)
  const [autoCycle, setAutoCycle] = useState(false)

  const videoRef = useRef(null)
  const timerRef = useRef(null)
  const autoCycleTimerRef = useRef(null)

  const currentService = SERVICES[activeIndex]

  // Handle switching active service
  const handleSelectService = (index) => {
    if (index === activeIndex) return
    setActiveIndex(index)
  }

  // Handle 2-second delay before playing video
  useEffect(() => {
    // Reset video playing state immediately when active service changes
    setVideoPlaying(false)
    if (timerRef.current) {
      clearTimeout(timerRef.current)
    }

    if (videoRef.current) {
      videoRef.current.pause()
      videoRef.current.currentTime = 0
    }

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (calm) return

    // Exactly 2 seconds delay
    timerRef.current = setTimeout(() => {
      setVideoPlaying(true)
      if (videoRef.current) {
        const playPromise = videoRef.current.play()
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            // Graceful fallback: stays as image if video autoplay fails
            setVideoPlaying(false)
          })
        }
      }
    }, 2000)

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current)
      }
    }
  }, [activeIndex])

  // Optional auto-cycle behavior (can be toggled by the pill)
  useEffect(() => {
    if (!autoCycle) {
      if (autoCycleTimerRef.current) clearInterval(autoCycleTimerRef.current)
      return
    }

    autoCycleTimerRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SERVICES.length)
    }, 6000)

    return () => {
      if (autoCycleTimerRef.current) clearInterval(autoCycleTimerRef.current)
    }
  }, [autoCycle])

  const handlePrev = (e) => {
    e.stopPropagation()
    setActiveIndex((prev) => (prev - 1 + SERVICES.length) % SERVICES.length)
  }

  const handleNext = (e) => {
    e.stopPropagation()
    setActiveIndex((prev) => (prev + 1) % SERVICES.length)
  }

  return (
    <section className="cl-copperline-section" id="services" aria-labelledby="copperline-services-title">
      {/* Subtle decorative background water arc lines matching reference */}
      <div className="cl-bg-lines" aria-hidden="true">
        <svg viewBox="0 0 1440 900" fill="none" preserveAspectRatio="none">
          <circle cx="200" cy="500" r="380" stroke="rgba(216, 137, 38, 0.12)" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="200" cy="500" r="540" stroke="rgba(16, 45, 80, 0.06)" strokeWidth="1" />
          <path d="M700 -50 C 900 150, 1100 50, 1440 300" stroke="rgba(216, 137, 38, 0.14)" strokeWidth="1.2" />
          <path d="M650 -100 C 850 200, 1150 100, 1480 340" stroke="rgba(16, 45, 80, 0.05)" strokeWidth="1" />
        </svg>
      </div>

      <div className="cl-section-inner">
        {/* Top Control Eyebrows */}
        <div className="cl-top-bar">
          <div className="cl-index-pill">
            <span className="cl-dot cl-dot--copper" />
            <span className="cl-pill-text">SERVICE INDEX // 01 — 04</span>
          </div>

          <button
            type="button"
            className={`cl-autocycle-btn ${autoCycle ? 'is-active' : ''}`}
            onClick={() => setAutoCycle(!autoCycle)}
            aria-label="Toggle auto-cycle services"
          >
            <span className={`cl-dot ${autoCycle ? 'cl-dot--green' : 'cl-dot--dim'}`} />
            <span>Auto-Cycle: {autoCycle ? 'On' : 'Off'}</span>
          </button>
        </div>

        {/* Two-Column Layout */}
        <div className="cl-services-grid">
          {/* LEFT SIDE: Interactive Service Accordion */}
          <div className="cl-accordion-col" role="tablist" aria-label="Plumbing Services Accordion">
            {SERVICES.map((item, index) => {
              const isExpanded = activeIndex === index
              return (
                <div
                  key={item.id}
                  className={`cl-service-item ${isExpanded ? 'is-expanded' : 'is-collapsed'}`}
                  onMouseEnter={() => handleSelectService(index)}
                  onClick={() => handleSelectService(index)}
                  role="tab"
                  aria-selected={isExpanded}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      handleSelectService(index)
                    }
                  }}
                >
                  {/* Service Row Header */}
                  <div className="cl-service-header">
                    <span className={`cl-number-badge ${isExpanded ? 'cl-number-badge--active' : ''}`}>
                      {item.number}
                    </span>
                    <h3 className="cl-service-title">{item.title}</h3>
                    <div className={`cl-icon-box ${isExpanded ? 'cl-icon-box--active' : ''}`}>
                      {item.icon}
                    </div>
                  </div>

                  {/* Expanded Content Drawer */}
                  <div className="cl-service-drawer">
                    <div className="cl-drawer-inner">
                      <p className="cl-service-desc">{item.overview}</p>

                      {/* Technical Detail Pills */}
                      <div className="cl-service-pills">
                        {item.pills.map((pill, pIdx) => (
                          <span key={pIdx} className="cl-spec-pill">
                            {pill}
                          </span>
                        ))}
                      </div>

                      {/* Bottom Action Row inside card */}
                      <div className="cl-drawer-footer">
                        <a href="#contact" className="cl-card-cta" onClick={(e) => e.stopPropagation()}>
                          <span>Learn more</span>
                          <span className="cl-cta-circle">
                            <ArrowUpRight size={14} />
                          </span>
                        </a>
                        <span className="cl-spec-tag">SPEC 0{index + 1}/04</span>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* RIGHT SIDE: Dynamic Media Display */}
          <div className="cl-media-col">
            <div className="cl-media-viewport">
              {/* Top Badges overlaying media */}
              <div className="cl-media-topbar">
                <div className="cl-spec-pill-badge">
                  <span className="cl-dot cl-dot--copper" />
                  <span>PRECISION SPEC // {currentService.number}</span>
                </div>
                <div className="cl-watertight-badge">
                  <CheckCircle2 size={13} className="cl-badge-icon" />
                  <span>WATERTIGHT TESTED</span>
                </div>
              </div>

              {/* Media Container: Image with crossfade to Video */}
              <div className="cl-media-stack">
                <img
                  key={`img-${currentService.id}`}
                  src={currentService.image}
                  alt={currentService.title}
                  className={`cl-media-img ${videoPlaying ? 'is-faded' : 'is-visible'}`}
                  loading="eager"
                  decoding="async"
                />

                <video
                  ref={videoRef}
                  key={`vid-${currentService.id}`}
                  src={currentService.video}
                  className={`cl-media-video ${videoPlaying ? 'is-visible' : 'is-faded'}`}
                  muted
                  loop
                  playsInline
                  preload="auto"
                  aria-hidden="true"
                  tabIndex={-1}
                />
              </div>

              {/* Bottom Information Card Overlay (Matching reference) */}
              <div className="cl-media-bottom-card">
                <div className="cl-bottom-card-content">
                  <span className="cl-bottom-category">{currentService.category}</span>
                  <h4 className="cl-bottom-title">{currentService.specTitle}</h4>
                  <p className="cl-bottom-desc">{currentService.specDesc}</p>
                </div>

                {/* Navigation Arrows on the bottom right of the card */}
                <div className="cl-nav-arrows">
                  <button
                    type="button"
                    className="cl-nav-btn cl-nav-btn--prev"
                    onClick={handlePrev}
                    aria-label="Previous service"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    className="cl-nav-btn cl-nav-btn--next"
                    onClick={handleNext}
                    aria-label="Next service"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
