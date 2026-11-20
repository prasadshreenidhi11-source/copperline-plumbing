
import { useEffect, useRef, useState } from 'react'
import './ServicesSection.css'

const SERVICE_ITEMS = [
  {
    id: 'tap',
    number: '01',
    name: 'TAP',
    image: '/tap.png',
    video: '/videos/tap.mp4',
    heading: 'Tap Installation & Repair',
    description:
      'From dripping taps to modern faucet installations, our expert technicians deliver reliable repairs and precision fitting to keep your water flowing perfectly.',
  },
  {
    id: 'bathtub',
    number: '02',
    name: 'BATHTUB',
    image: '/bathtub.png',
    video: '/videos/bathtub.mp4',
    heading: 'Bathtub Installation & Repair',
    description:
      'Enjoy complete comfort with professionally installed and maintained bathtubs. We handle plumbing connections, repairs, and installations with precision.',
  },
  {
    id: 'pipe',
    number: '03',
    name: 'PIPE',
    image: '/pipe.png',
    video: '/videos/pipe.mp4',
    heading: 'Pipe Installation & Repair',
    description:
      'From leaking pipes to complete plumbing installations, we provide dependable solutions designed to protect your property and maintain smooth water flow.',
  },
  {
    id: 'geyser',
    number: '04',
    name: 'GEYSER',
    image: '/geyser.png',
    video: '/videos/geyser.mp4',
    heading: 'Geyser Installation & Repair',
    description:
      'Get reliable hot water with expert geyser installation, maintenance, and repair services. Our technicians ensure safe connections and efficient performance.',
  },
]

export default function ServicesSection() {
  const sectionRef = useRef(null)
  const backgroundRef = useRef(null)
  const serviceVideoRef = useRef(null)
  const imageRefs = useRef({})
  const panelRef = useRef(null)

  const [activeId, setActiveId] = useState(null)
  const [hoveredId, setHoveredId] = useState(null)
  const [linePath, setLinePath] = useState('')
  const [lineKey, setLineKey] = useState(0)
  const [sectionVisible, setSectionVisible] = useState(false)

  const activeService = SERVICE_ITEMS.find(
    (service) => service.id === activeId
  )

  // Play the background video only while this section is visible.
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setSectionVisible(entry.isIntersecting)
      },
      { threshold: 0.12 }
    )

    observer.observe(section)

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const background = backgroundRef.current
    const serviceVideo = serviceVideoRef.current

    if (sectionVisible) {
      background?.play().catch(() => {})
      serviceVideo?.play().catch(() => {})
    } else {
      background?.pause()
      serviceVideo?.pause()
    }
  }, [sectionVisible, activeId])

  // Draw the connecting line from the selected service image
  // to the service presentation panel.
  const activateService = (service) => {
    const section = sectionRef.current
    const image = imageRefs.current[service.id]
    const panel = panelRef.current

    if (!section || !image || !panel) {
      setActiveId(service.id)
      return
    }

    const sectionRect = section.getBoundingClientRect()
    const imageRect = image.getBoundingClientRect()
    const panelRect = panel.getBoundingClientRect()

    const startX = imageRect.right - sectionRect.left
    const startY = imageRect.top + imageRect.height / 2 - sectionRect.top

    const endX = panelRect.left - sectionRect.left
    const endY = panelRect.top + panelRect.height * 0.48 - sectionRect.top

    const distance = endX - startX
    const controlX = startX + distance * 0.52

    const path = `M ${startX} ${startY}
      C ${controlX} ${startY},
        ${controlX} ${endY},
        ${endX} ${endY}`

    setActiveId(service.id)
    setLinePath(path)
    setLineKey((previous) => previous + 1)
  }

  // Recalculate the connecting line when the viewport changes.
  useEffect(() => {
    if (!activeId) return

    const timer = requestAnimationFrame(() => {
      const service = SERVICE_ITEMS.find((item) => item.id === activeId)
      if (service) {
        activateService(service)
      }
    })

    return () => cancelAnimationFrame(timer)
    // Only recalculate on viewport resize.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeId])

  return (
    <section
      className="service-experience"
      id="services"
      ref={sectionRef}
    >
      {/* Full-section background video */}
      <video
        ref={backgroundRef}
        className="service-background"
        src="/videos/third.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />

      <div className="service-background-overlay" />

      <div className="service-container">

        {/* Section heading */}
        <div className="service-heading">
          <span className="service-eyebrow">
            COPPERLINE / WHAT WE DO
          </span>

          <h2>
            Precision in every
            <span> plumbing detail.</span>
          </h2>

          <p>
            Explore our specialist services. Select a solution
            to discover how we keep your home running perfectly.
          </p>
        </div>

        {/* Main interactive area */}
        <div className="service-interactive">

          {/* LEFT: Service selection */}
          <div className="service-list">

            {SERVICE_ITEMS.map((service) => {
              const isActive = activeId === service.id
              const isHovered = hoveredId === service.id

              return (
                <div
                  className={`service-item ${
                    isActive ? 'service-active' : ''
                  } ${isHovered ? 'service-hovered' : ''}`}
                  key={service.id}
                  onMouseEnter={() => setHoveredId(service.id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  <span className="service-number">
                    {service.number}
                  </span>

                  <span className="service-name">
                    {service.name}
                  </span>

                  <button
                    type="button"
                    className="service-image-button"
                    ref={(element) => {
                      imageRefs.current[service.id] = element
                    }}
                    onClick={() => activateService(service)}
                    aria-label={`Explore ${service.name} service`}
                    aria-pressed={isActive}
                    tabIndex={0}
                  >
                    <img
                      src={service.image}
                      alt={`${service.name} plumbing service`}
                      draggable="false"
                    />
                    <span className="service-image-arrow">
                      ↗
                    </span>
                  </button>

                  <span className="service-item-indicator">
                    {isActive ? 'SELECTED' : 'EXPLORE'}
                  </span>
                </div>
              )
            })}

          </div>

          {/* Animated SVG connecting line */}
          <svg
            className="service-connection"
            viewBox={`0 0 ${
              sectionRef.current?.clientWidth || 1200
            } ${
              sectionRef.current?.clientHeight || 800
            }`}
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {linePath && (
              <>
                <path
                  key={lineKey}
                  className="service-connection-path"
                  d={linePath}
                />
                <circle
                  className="service-connection-end"
                  r="5"
                >
                  <animateMotion
                    key={`motion-${lineKey}`}
                    dur="0.85s"
                    fill="freeze"
                    path={linePath}
                  />
                </circle>
              </>
            )}
          </svg>

          {/* RIGHT: Selected service presentation */}
          <div
            className={`service-display ${
              activeService ? 'service-display-active' : ''
            }`}
            ref={panelRef}
          >
            {activeService ? (
              <div
                className="service-detail"
                key={activeService.id}
              >
                <div className="service-video-frame">
                  <video
                    ref={serviceVideoRef}
                    src={activeService.video}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className="service-detail-video"
                  />

                  <span className="service-video-label">
                    COPPERLINE / {activeService.name}
                  </span>
                </div>

                <div className="service-detail-content">
                  <span className="service-detail-eyebrow">
                    0{SERVICE_ITEMS.indexOf(activeService) + 1}
                    {' / '}OUR SERVICES
                  </span>

                  <h3>{activeService.heading}</h3>

                  <p>{activeService.description}</p>

                  <a
                    href="#price"
                    className="service-detail-link"
                  >
                    Get my price <span>↗</span>
                  </a>
                </div>
              </div>
            ) : (
              <div className="service-empty">
                <span className="service-empty-icon">↗</span>

                <span className="service-empty-label">
                  EXPLORE OUR EXPERTISE
                </span>

                <h3>
                  Every detail.
                  <br />
                  <em>Perfectly handled.</em>
                </h3>

                <p>
                  Select one of the four services to discover
                  our installation and repair solutions.
                </p>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  )
}
