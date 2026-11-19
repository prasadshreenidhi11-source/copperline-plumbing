import React, { useRef, useEffect } from 'react'
import './WhyCopperline.css'

export default function WhyCopperline() {
  const sectionRef = useRef(null)
  const videoRef  = useRef(null)

  /* ── Scroll-triggered playback + copy reveal ── */
  useEffect(() => {
    const video   = videoRef.current
    const section = sectionRef.current
    if (!video || !section) return

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          /*
           * Restart from the beginning every time the section enters view
           * so the copper-pipe water intro always plays fresh.
           */
          video.currentTime = 0
          video.play().catch(() => {})
          /* Trigger copy reveal */
          section.classList.add('wc-visible')
        } else {
          video.pause()
        }
      },
      {
        /*
         * Two thresholds:
         *  0.15 — section considered "in view" (start playing)
         *  0.05 — section considered "out of view" (pause)
         * The browser picks whichever threshold is crossed first.
         */
        threshold: [0.05, 0.15],
      }
    )

    io.observe(section)
    return () => io.disconnect()
  }, [])

  return (
    <section className="wc-section" id="why" ref={sectionRef} aria-label="Why Copperline">

      {/* ── FULL-SECTION VIDEO BACKGROUND ── */}
      <video
        ref={videoRef}
        className="wc-video"
        src="/videos/secsection.mp4"
        muted
        playsInline
        loop
        preload="metadata"
        aria-hidden="true"
      />

      {/* ── SUBTLE LEFT-SIDE VEIL so text stays legible over the video ── */}
      <div className="wc-veil" aria-hidden="true" />

      {/* ── CONTENT ── */}
      <div className="wc-inner">
        <div className="wc-copy">

          {/* Eyebrow */}
          <p className="wc-eyebrow">
            <span className="wc-eyebrow__line" aria-hidden="true" />
            WHY COPPERLINE
            <span className="wc-eyebrow__line" aria-hidden="true" />
          </p>

          {/* Heading */}
          <h2 className="wc-heading">
            Your Trusted Partner<br />
            for{' '}
            <span className="wc-heading__copper">Plumbing Solutions</span>
          </h2>

          {/* Description */}
          <p className="wc-desc">
            From small repairs to complex installations, we're committed
            to&nbsp;delivering reliable, high&#8209;quality plumbing services&nbsp;—&nbsp;always.
          </p>

          {/* Feature pills */}
          <ul className="wc-features" aria-label="Key features">

            <li className="wc-feat">
              {/* Shield / Expert icon */}
              <span className="wc-feat__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none"
                  stroke="currentColor" strokeWidth="1.7"
                  strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2L4 6v6c0 5.25 3.5 10.15 8 11.4C17.5 22.15 21 17.25 21 12V6L12 2z" />
                  <polyline points="9 12 11 14 15 10" />
                </svg>
              </span>
              <div>
                <strong>Expert Technicians</strong>
                <span>Skilled &amp; Certified</span>
              </div>
            </li>

            <li className="wc-feat">
              {/* Clock icon */}
              <span className="wc-feat__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none"
                  stroke="currentColor" strokeWidth="1.7"
                  strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </span>
              <div>
                <strong>On-Time Service</strong>
                <span>When You Need Us</span>
              </div>
            </li>

            <li className="wc-feat">
              {/* Tag / pricing icon */}
              <span className="wc-feat__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none"
                  stroke="currentColor" strokeWidth="1.7"
                  strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z" />
                  <line x1="7" y1="7" x2="7.01" y2="7" />
                </svg>
              </span>
              <div>
                <strong>Transparent Pricing</strong>
                <span>No Hidden Costs</span>
              </div>
            </li>

            <li className="wc-feat">
              {/* Award / satisfaction icon */}
              <span className="wc-feat__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none"
                  stroke="currentColor" strokeWidth="1.7"
                  strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="8" r="6" />
                  <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
                  <polyline points="10 8 12 10 14 7" />
                </svg>
              </span>
              <div>
                <strong>100% Satisfaction Guaranteed</strong>
                <span>Your Comfort, Our Priority</span>
              </div>
            </li>

          </ul>

          {/* CTA */}
          <a className="wc-btn" href="#how">
            Learn More <span aria-hidden="true">→</span>
          </a>

        </div>
      </div>

    </section>
  )
}
