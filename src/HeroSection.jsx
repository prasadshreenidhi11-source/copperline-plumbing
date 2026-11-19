import React, { useRef, useEffect } from 'react'
import './HeroSection.css'

export default function HeroSection({ isReady }) {
  const videoRef = useRef(null)

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {})
    }
  }, [])

  return (
    <section className={`premium-hero ${isReady ? 'is-ready' : ''}`} id="top">
      {/* ── 1. FULL-SCREEN CINEMATIC VIDEO BACKGROUND WITH PREMIUM BORDER RADIUS ── */}
      <div className="hero-video-wrapper" aria-hidden="true">
        <video
          ref={videoRef}
          src="/videos/hero.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="hero-video-el"
        />
        {/* Subtle cinematic dark gradient overlay to ensure contrast and readability */}
        <div className="hero-cinematic-overlay" />
      </div>

      {/* ── 2. HERO FOREGROUND CONTENT ── */}
      <div className="wrap hero-content-container">
        {/* Top supporting statement (refined luxury copy, right-aligned) */}
        <div className="hero-top-statement-bar">
          <div className="hero-statement-card">
            <h2 className="hero-lead-quote">
              Precision in every detail. Comfort in every home.
            </h2>
            <p className="hero-sub-description">
              From seamless installations to complex plumbing repairs, we deliver expertly crafted solutions that keep your home running effortlessly.
            </p>
          </div>
        </div>

        {/* Lower Content: Customer Trust Element + Split Brand Typography */}
        <div className="hero-bottom-stage">
          {/* 3. Customer Trust Element */}
          <div className="hero-trust-badge">
            <div className="trust-avatars" aria-hidden="true">
              <span className="avatar-circle av-1">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                </svg>
              </span>
              <span className="avatar-circle av-2">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                </svg>
              </span>
              <span className="avatar-circle av-3">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                </svg>
              </span>
            </div>
            <div className="trust-details">
              <strong className="trust-count">120K+</strong>
              <span className="trust-label">Trusted Customer Experiences</span>
            </div>
          </div>

          {/* 4. Split Brand Typography: DANIEL (Left) and FLEXFLOW (Right) */}
          <div className="hero-brand-typography-wrapper">
            <h1 className="hero-brand-name" aria-label="Daniel Flexflow">
              <span className="brand-word brand-word-left">DANIEL</span>
              <span className="brand-word brand-word-right">FLEXFLOW</span>
            </h1>
          </div>
        </div>
      </div>

      {/* ── 5. UNIQUE CURVED SECTION DIVIDER (Preserved Reference 2) ── */}
      <div className="hero-curved-divider-container" aria-hidden="true">
        <svg
          className="hero-curved-svg"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
        >
          <path
            d="M 0,120
               L 0,68
               C 320,68 530,68 600,68
               C 645,68 670,12 720,12
               C 770,12 795,68 840,68
               C 910,68 1120,68 1440,68
               L 1440,120
               Z"
            fill="#f8f4ec"
          />
        </svg>
      </div>

      {/* ── 6. CENTRAL CIRCULAR BOOKING CTA (Elevated outside divider to avoid overflow clipping) ── */}
      <div className="hero-central-booking-anchor">
        <a
          href="#price"
          className="hero-circular-cta-btn"
          aria-label="Book Service Now - Get a Free Quote"
        >
          <svg
            className="circular-text-svg"
            viewBox="0 0 160 160"
            aria-hidden="true"
          >
            <defs>
              <path
                id="circlePathTop"
                d="M 24,80 A 56,56 0 1,1 136,80"
              />
              <path
                id="circlePathBottom"
                d="M 136,80 A 56,56 0 1,1 24,80"
              />
            </defs>
            <text className="curved-text-top">
              <textPath href="#circlePathTop" startOffset="50%" textAnchor="middle">
                BOOK SERVICE NOW
              </textPath>
            </text>
            <text className="curved-text-bottom">
              <textPath href="#circlePathBottom" startOffset="50%" textAnchor="middle">
                GET A FREE QUOTE
              </textPath>
            </text>
          </svg>

          <span className="cta-diagonal-arrow" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="7" y1="17" x2="17" y2="7" />
              <polyline points="7 7 17 7 17 17" />
            </svg>
          </span>
        </a>
      </div>
    </section>
  )
}
