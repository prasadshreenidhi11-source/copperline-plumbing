import React, { useRef, useEffect, useState } from 'react'
import './HeroSection.css'

export default function HeroSection({ isReady }) {
  const videoRef = useRef(null)
  const [menuOpen, setMenuOpen] = useState(false)

  // Phones and small tablets get a still photo, so the video is never downloaded there
  const [isMobile, setIsMobile] = useState(() => window.matchMedia('(max-width: 768px)').matches)

  useEffect(() => {
    const query = window.matchMedia('(max-width: 768px)')
    const update = () => setIsMobile(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {})
    }
  }, [isMobile])

  // Close menu on outside click
  useEffect(() => {
    if (!menuOpen) return
    const handler = (e) => {
      if (!e.target.closest('.hero-nav-mobile-menu') && !e.target.closest('.hero-nav-hamburger')) {
        setMenuOpen(false)
      }
    }
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('click', handler)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('click', handler)
      document.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  return (
    <section className={`cl-hero ${isReady ? 'is-ready' : ''}`} id="top">

      {/* ── HERO MEDIA: video background on desktop, still photo on mobile ── */}
      <div className="cl-hero__video-wrap" aria-hidden="true">
        {isMobile ? (
          <img src="/hero-mobile.webp" alt="" width="1280" height="720" className="cl-hero__video" />
        ) : (
          <video
            ref={videoRef}
            src="/videos/hero.mp4"
            autoPlay
            muted
            loop
            playsInline
            className="cl-hero__video"
          />
        )}
        {/*
          Smooth multi-layer gradient:
          - Bottom radial: warms up bottom corners so badges blend
          - Left side: very soft warm-ivory wash for text legibility, fades out by ~52%
          - Top strip: gentle top darkening so header text is always readable
          NO solid white half. NO hard vertical edge. Just a gentle luminous veil.
        */}
        <div className="cl-hero__blend" />
      </div>

      {/* ── HEADER ── */}
      <header className="cl-hero__header">
        <div className="cl-hero__header-inner">
          {/* Logo */}
          <a className="cl-logo" href="#top" aria-label="Copperline home">
            copperline
          </a>

          {/* Desktop Nav */}
          <nav className="cl-nav" aria-label="Main navigation">
            <a href="#why">Why us</a>
            <a href="#services">Services</a>
            <a href="#contact">Contact</a>
          </nav>

          {/* Right: phone + CTA */}
          <div className="cl-header-actions">
            <a className="cl-phone" href="tel:0000000000" aria-label="Call us">
              {/* Phone icon */}
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6.5 3.5h3l1.5 4-2 1.5a12 12 0 006 6l1.5-2 4 1.5v3a2 2 0 01-2 2A16 16 0 014.5 5.5a2 2 0 012-2z" />
              </svg>
              0000 000 000
            </a>
            <a className="cl-btn-cta" href="#contact">
              Book a service <span aria-hidden="true">→</span>
            </a>
          </div>

          {/* Hamburger (mobile only) */}
          <button
            className="hero-nav-hamburger"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span /><span /><span />
          </button>
        </div>

        {/* Mobile slide-down menu */}
        {menuOpen && (
          <nav className="hero-nav-mobile-menu" aria-label="Mobile navigation">
            <a href="#why" onClick={() => setMenuOpen(false)}>Why us</a>
            <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
            <a className="cl-btn-cta cl-btn-cta--mobile" href="#contact" onClick={() => setMenuOpen(false)}>
              Book a service →
            </a>
          </nav>
        )}
      </header>

      {/* ── HERO BODY ── */}
      <div className="cl-hero__body">
        <div className="cl-hero__content">

          {/* Eyebrow */}
          <p className="cl-eyebrow">
            <span className="cl-eyebrow__line" aria-hidden="true" />
            PLUMBING SOLUTIONS &nbsp;•&nbsp; EXPERTLY DELIVERED
          </p>

          {/* Main Heading */}
          <h1 className="cl-heading">
            <span className="cl-heading__navy">Precision in<br />every detail.</span>
            <span className="cl-heading__copper">
              Comfort in every home.
              {/* Curved underline SVG */}
              <svg className="cl-heading__swoosh" viewBox="0 0 320 18" fill="none" aria-hidden="true" preserveAspectRatio="none">
                <path
                  d="M4 13 C60 4, 160 4, 316 13"
                  stroke="#D88926"
                  strokeWidth="3"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </span>
          </h1>

          {/* Description */}
          <p className="cl-description">
            From seamless installations to complex plumbing repairs, we deliver expertly
            crafted solutions that keep your home running effortlessly.
          </p>

          {/* CTA row */}
          <div className="cl-cta-row">
            <a className="cl-btn-primary" href="#contact">
              Book a service <span aria-hidden="true">→</span>
            </a>
          </div>

        </div>
      </div>

      {/* ── BOTTOM TRUST BADGE ── */}
      <div className="cl-service-badge" aria-label="Service highlights">
        <div className="cl-badge-item">
          {/* Wrench icon */}
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#102D50" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" />
          </svg>
          <div className="cl-badge-text">
            <strong>Expert Technicians</strong>
          </div>
        </div>

        <span className="cl-badge-sep" aria-hidden="true" />

        <div className="cl-badge-item">
          {/* Clock icon */}
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#102D50" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
          <div className="cl-badge-text">
            <strong>On-Time Service</strong>
          </div>
        </div>

        <span className="cl-badge-sep" aria-hidden="true" />

        <div className="cl-badge-item">
          {/* House icon */}
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#102D50" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
          </svg>
          <div className="cl-badge-text">
            <strong>Clean, Tidy Work</strong>
          </div>
        </div>
      </div>

    </section>
  )
}
