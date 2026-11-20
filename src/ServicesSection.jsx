import { useEffect, useRef } from 'react'
import './ServicesSection.css'

const SERVICES = [
  {
    id: 'tap',
    number: '01',
    title: 'Tap installation and repair',
    text: 'From dripping taps to modern faucet installations, our expert technicians deliver reliable repairs and precision fitting to keep your water flowing perfectly.',
    image: '/services/tap.webp',
    video: '/videos/tap.mp4',
  },
  {
    id: 'bathtub',
    number: '02',
    title: 'Bathtub installation and repair',
    text: 'Enjoy complete comfort with professionally installed and maintained bathtubs. We handle plumbing connections, repairs and installations with precision.',
    image: '/services/bathtub.webp',
    video: '/videos/bathtub.mp4',
  },
  {
    id: 'pipe',
    number: '03',
    title: 'Pipe installation and repair',
    text: 'From leaking pipes to complete plumbing installations, we provide dependable solutions designed to protect your property and maintain smooth water flow.',
    image: '/services/pipe.webp',
    video: '/videos/pipe.mp4',
  },
  {
    id: 'geyser',
    number: '04',
    title: 'Geyser installation and repair',
    text: 'Get reliable hot water with expert geyser installation, maintenance and repair. Our technicians ensure safe connections and efficient performance.',
    image: '/services/geyser.webp',
    video: '/videos/geyser.mp4',
  },
]

const prefersCalm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function ServiceCard({ service, index }) {
  const cardRef = useRef(null)
  const videoRef = useRef(null)

  // Fade each card up once as it scrolls into view.
  useEffect(() => {
    const card = cardRef.current
    if (!card) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          card.classList.add('is-in')
          io.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    io.observe(card)
    return () => io.disconnect()
  }, [])

  // Touch screens have no hover, so the clip plays while the card is mostly on screen.
  useEffect(() => {
    const card = cardRef.current
    const video = videoRef.current
    if (!card || !video) return
    if (!window.matchMedia('(hover: none)').matches || prefersCalm()) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {})
        else video.pause()
      },
      { threshold: 0.6 }
    )
    io.observe(card)
    return () => io.disconnect()
  }, [])

  const play = () => {
    if (!prefersCalm()) videoRef.current?.play().catch(() => {})
  }
  const stop = () => videoRef.current?.pause()

  return (
    <li
      ref={cardRef}
      className="svc-card"
      style={{ '--i': index }}
      onMouseEnter={play}
      onMouseLeave={stop}
      onFocus={play}
      onBlur={stop}
    >
      <a className="svc-card__link" href="#contact">
        <div className="svc-card__media">
          <img src={service.image} alt="" width="1280" height="720" loading="lazy" decoding="async" draggable="false" />
          <video
            ref={videoRef}
            src={service.video}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
            tabIndex={-1}
            onPlaying={() => cardRef.current?.classList.add('is-playing')}
            onPause={() => cardRef.current?.classList.remove('is-playing')}
          />
          <span className="svc-card__num">{service.number}</span>
        </div>

        <div className="svc-card__body">
          <h3>{service.title}</h3>
          <p>{service.text}</p>
          <span className="svc-card__cta">
            Book this service <span aria-hidden="true">↗</span>
          </span>
        </div>
      </a>
    </li>
  )
}

export default function ServicesSection() {
  return (
    <section className="svc" id="services" aria-labelledby="services-title">
      <div className="svc__inner">
        <header className="svc__head">
          <p className="ds-eyebrow">
            <span aria-hidden="true" />
            Copperline / What we do
            <span aria-hidden="true" />
          </p>
          <h2 id="services-title" className="ds-h2">
            Precision in every <em>plumbing detail.</em>
          </h2>
          <p className="ds-lead">
            Four specialist services for every part of your home, each one installed and repaired with care.
          </p>
        </header>

        <ul className="svc__grid">
          {SERVICES.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </ul>
      </div>
    </section>
  )
}
