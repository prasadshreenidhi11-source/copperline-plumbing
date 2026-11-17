import React, { useState, useRef, useEffect, useCallback } from 'react'
import './HeroSection.css'

const SERVICES = [
  {
    id: 'tap-repair',
    name: 'Tap Repair',
    desc: 'Precision fixture fixes & leaks',
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2v4M12 6c-3 0-5 2-5 5v3h10v-3c0-3-2-5-5-5zM6 14h12v3a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4v-3z" />
        <path d="M12 18v3" />
      </svg>
    ),
    video: '/videos/tap-repair.mp4',
  },
  {
    id: 'drainage',
    name: 'Drainage Solutions',
    desc: 'Blockages, CCTV & jetting',
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3v18M3 12h18" />
        <path d="m4.93 4.93 14.14 14.14M19.07 4.93 4.93 19.07" strokeOpacity="0.4" />
      </svg>
    ),
    video: '/videos/drainage.mp4',
  },
  {
    id: 'general',
    name: 'General Plumbing',
    desc: 'Repipes, toilets & maintenance',
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
    video: '/videos/general.mp4',
  },
  {
    id: 'hot-water',
    name: 'Hot Water Systems',
    desc: 'Heat pumps, solar & gas units',
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2v8M4.93 10.93a10 10 0 1 0 14.14 0" />
        <path d="M12 12c-1.5 1.5-2 3-1 4.5 1 1.5 2 1.5 2 3" strokeWidth="1.5" />
      </svg>
    ),
    video: '/videos/hot-water.mp4',
  }
]

export default function HeroSection({ isReady }) {
  const [activeService, setActiveService] = useState(null)
  const videoRefs = useRef({})
  const heroBgVideoRef = useRef(null)
  const leaveTimer = useRef(null)

  // Hero background video
  useEffect(() => {
    if (heroBgVideoRef.current) {
      heroBgVideoRef.current.play().catch(() => {})
    }
  }, [])

  // Play / pause service videos on active change
  useEffect(() => {
    SERVICES.forEach(({ id }) => {
      const v = videoRefs.current[id]
      if (!v) return
      if (id === activeService) {
        v.currentTime = 0
        v.play().catch(() => {})
      } else {
        v.pause()
        v.currentTime = 0
      }
    })
  }, [activeService])

  const handleEnter = useCallback((id) => {
    clearTimeout(leaveTimer.current)
    setActiveService(id)
  }, [])

  const handleLeave = useCallback(() => {
    leaveTimer.current = setTimeout(() => setActiveService(null), 80)
  }, [])

  const handleClick = useCallback((id) => {
    clearTimeout(leaveTimer.current)
    setActiveService(prev => (prev === id ? null : id))
  }, [])

  useEffect(() => () => clearTimeout(leaveTimer.current), [])

  const currentService = SERVICES.find(s => s.id === activeService)
  const isActive = !!activeService

  return (
    <section className={`luxury-hero ${isReady ? 'is-ready' : ''}`}>

      {/* ── FULL BACKGROUND VIDEO ── */}
      <div className="hero-video-bg-container" aria-hidden="true">
        <video
          ref={heroBgVideoRef}
          src="/videos/hero.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="hero-bg-video"
        />
        <div className="hero-video-overlay" />
      </div>

      <div className="wrap luxury-hero-container">

        {/* ── LEFT COLUMN ── */}
        <div className="luxury-hero-copy">

          <div className="luxury-eyebrow">
            <span className="eyebrow-drop" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
              </svg>
            </span>
            <span className="eyebrow-text">Our Services</span>
          </div>

          <h1 className="luxury-hero-heading">
            Expert Plumbing
            <br />
            Solutions for
            <br />
            <em className="luxury-serif-highlight">Every Need.</em>
          </h1>

          <p className="luxury-hero-desc">
            From quick fixes to complete installations, we've got you covered with upfront pricing and master craftsmanship.
          </p>

          <div className="luxury-cta-group">
            <a className="luxury-btn-primary" href="#price">
              <span>Explore Services</span>
              <span className="btn-icon-circle" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </span>
            </a>

            <a className="luxury-btn-secondary" href="#commercial">
              <span className="btn-play-circle" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
              <span className="btn-secondary-label">Watch Our Work</span>
            </a>
          </div>

          {/* Service Cards */}
          <div className="hero-services-nav">
            <div className="services-nav-header">
              <span className="services-nav-caption">Hover or tap a service to inspect:</span>
              {activeService && (
                <span className="services-nav-active-pill">{currentService?.name}</span>
              )}
            </div>

            <div className="hero-services-grid" role="tablist">
              {SERVICES.map((srv) => {
                const isSrvActive = activeService === srv.id
                return (
                  <button
                    key={srv.id}
                    type="button"
                    role="tab"
                    aria-selected={isSrvActive}
                    className={`service-card-item ${isSrvActive ? 'is-active' : ''}`}
                    onMouseEnter={() => handleEnter(srv.id)}
                    onMouseLeave={handleLeave}
                    onClick={() => handleClick(srv.id)}
                    onFocus={() => handleEnter(srv.id)}
                    onBlur={handleLeave}
                  >
                    <div className="service-icon-box">{srv.icon}</div>
                    <div className="service-text-box">
                      <strong className="service-name">{srv.name}</strong>
                      <span className="service-subtext">{srv.desc}</span>
                    </div>
                    <span className="service-active-indicator" aria-hidden="true" />
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* ── RIGHT COLUMN: BATHTUB + EMERGING VIDEO ── */}
        <div className="luxury-hero-stage">
          {/*
            STRUCTURE (bottom → top in z-index):
              1. tub-scene wrapper (positions everything)
              2. .tub-video-layer  — all 4 videos stacked, clipped so they sit inside the tub
              3. .tub-front-image  — the bathtub PNG overlaid ON TOP to mask the lower portion
              4. .tub-steam        — decorative steam above the rim
          */}
          <div className="tub-scene">

            {/* VIDEO LAYER: emerges from tub interior */}
            <div className={`tub-video-layer ${isActive ? 'tub-video-active' : ''}`}>
              {SERVICES.map((srv) => (
                <video
                  key={srv.id}
                  ref={el => (videoRefs.current[srv.id] = el)}
                  src={srv.video}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  className={`tub-service-video ${activeService === srv.id ? 'vid-visible' : ''}`}
                />
              ))}
            </div>

            {/* BATHTUB IMAGE — sits ON TOP, masks the lower portion of video */}
            <img
              src="/tub-front.png"
              alt=""
              aria-hidden="true"
              className="tub-front-img"
            />

            {/* STEAM: visible when any service is active */}
            <div className={`tub-steam ${isActive ? 'steam-on' : ''}`} aria-hidden="true">
              <span className="steam-p s1" />
              <span className="steam-p s2" />
              <span className="steam-p s3" />
              <span className="steam-p s4" />
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
