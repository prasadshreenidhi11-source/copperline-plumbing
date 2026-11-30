import { useState } from 'react'
import { MapPin, ArrowRight, ShieldCheck, Headphones, Handshake, ChevronRight } from 'lucide-react';
import AustraliaMap from './AustraliaMap';
import './BranchesSection.css'

const BRANCHES = [
  {
    id: 'nsw',
    state: 'New South Wales',
    city: 'Sydney',
    address: 'Sydney, New South Wales, Australia',
    description: 'Professional plumbing solutions across NSW.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQyLwVBKOg2etOV7-LFzc3V7VVxaAgI2Ko8LoEF0iA-w&s',
    // Hotspot coordinates matching branch.png map (Sydney: SE coast, NSW)
    pinLeft: 78.5,
    pinTop: 51.5,
    tagLabel: null, // NSW shows detail popup in reference
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sydney+NSW+Australia'
  },
  {
    id: 'vic',
    state: 'Victoria',
    city: 'Melbourne',
    address: 'Melbourne, Victoria, Australia',
    description: 'Trusted plumbing repairs & installation in Victoria.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfQqXaD9FGrIlrCLYcDWRDmk6UIjUjKY1YpJAeO7Lk&s',
    // Hotspot coordinates (Melbourne: south of NSW / Port Phillip)
    pinLeft: 72.5,
    pinTop: 65.5,
    tagLabel: 'Victoria (Melbourne)',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Melbourne+VIC+Australia'
  },
  {
    id: 'sa',
    state: 'South Australia',
    city: 'Adelaide',
    address: 'Adelaide, South Australia, Australia',
    description: 'Expert plumbing services throughout South Australia.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJBkY5PARz_9cIbnRAJkFfWVWhfjXb3i7k9eT39APWuA&s=10',
    // Hotspot coordinates (Adelaide: central-south coast of SA)
    pinLeft: 63.0,
    pinTop: 60.5,
    tagLabel: 'South Australia (Adelaide)',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Adelaide+SA+Australia'
  },
  {
    id: 'wa',
    state: 'Western Australia',
    city: 'Perth',
    address: 'Perth, Western Australia, Australia',
    description: 'Certified plumbers serving Perth and Western Australia.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSs9FGMu7j0sSwR1hZA9COR1gh0XJeIt_5_Uny9yi2EYA&s=10',
    // Hotspot coordinates (Perth: SW coast of WA)
    pinLeft: 45.2,
    pinTop: 50.2,
    tagLabel: 'Western Australia (Perth)',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Perth+WA+Australia'
  }
]

export default function BranchesSection() {
  const [activeBranchId, setActiveBranchId] = useState('nsw')

  const activeBranch = BRANCHES.find((b) => b.id === activeBranchId) || BRANCHES[0]

  const handleOpenMaps = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <section className="cl-branches-section" id="branches" aria-labelledby="branches-title">
      <div className="cl-branches-container">
        {/* Section Header */}
        <div className="cl-branches-header">
          <p className="cl-branches-eyebrow">
            <span>OUR BRANCHES</span>
          </p>
          <h2 className="cl-branches-title" id="branches-title">
            Across Australia
          </h2>
          <p className="cl-branches-subtitle">
            Four branches. Nationwide support. Always nearby.
          </p>
        </div>

        {/* Interactive Main Area: Cards on Left, Map Canvas on Right */}
        <div className="cl-branches-content">
          {/* Branch Cards List (Left Side) */}
          <div className="cl-branches-list" role="list">
            {BRANCHES.map((branch) => {
              const isActive = branch.id === activeBranchId
              return (
                <div
                  key={branch.id}
                  className={`cl-branch-card ${isActive ? 'is-active' : ''}`}
                  onMouseEnter={() => setActiveBranchId(branch.id)}
                  onClick={() => setActiveBranchId(branch.id)}
                  role="listitem"
                  tabIndex={0}
                  onFocus={() => setActiveBranchId(branch.id)}
                  aria-label={`${branch.state}, ${branch.city}`}
                >
                  <div className="cl-branch-card__thumb-wrap">
                    <img
                      src={branch.image}
                      alt={branch.city}
                      className="cl-branch-card__thumb"
                      loading="lazy"
                    />
                  </div>

                  <div className="cl-branch-card__info">
                    <h3 className="cl-branch-card__name">{branch.state}</h3>
                    <p className="cl-branch-card__city">
                      <MapPin className="cl-branch-card__pin-icon" size={14} aria-hidden="true" />
                      <span>{branch.city}</span>
                    </p>

                  </div>

                  <button
                    type="button"
                    className="cl-branch-card__arrow-btn"
                    onClick={(e) => {
                      e.stopPropagation()
                      handleOpenMaps(branch.mapsUrl)
                    }}
                    title={`View ${branch.city} branch in Google Maps`}
                    aria-label={`View ${branch.city} in Google Maps`}
                  >
                    <ArrowRight size={16} aria-hidden="true" />
                  </button>
                </div>
              )
            })}
          </div>

          {/* Map Interactive Canvas (Right Side with natural aspect ratio background) */}
          <div className="cl-branches-map-stage" aria-label="Australia branch locations map">
            <div className="cl-branches-map-canvas">
          <AustraliaMap />

              {/* Hotspots Overlay placed according to branch coordinates */}
              {BRANCHES.map((branch) => {
                const isActive = branch.id === activeBranchId
                return (
                  <div
                    key={branch.id}
                    className={`cl-map-hotspot ${isActive ? 'is-active' : ''}`}
                    style={{
                      left: `${branch.pinLeft}%`,
                      top: `${branch.pinTop}%`
                    }}
                    onMouseEnter={() => setActiveBranchId(branch.id)}
                    onClick={() => setActiveBranchId(branch.id)}
                  >
                    {/* Glowing highlight ripple for active pin */}
                    {isActive && <span className="cl-map-hotspot__pulse" aria-hidden="true" />}

                    {/* Pin button / badge */}
                    <div className="cl-map-hotspot__pin" role="button" aria-label={`Select ${branch.state} branch`}>
                      <MapPin size={16} className="cl-map-hotspot__icon" />
                    </div>

                    {/* Non-active static label pill (as shown in reference for Perth, Brisbane, Melbourne) */}
                    {!isActive && branch.tagLabel && (
                      <div className="cl-map-hotspot__pill-label">
                        {branch.tagLabel}
                      </div>
                    )}
                  </div>
                )
              })}

              {/* Detail Popup Card for Active Branch */}
              {activeBranch && (
                <div
                  className="cl-map-popup"
                  style={{
                    left: `${Math.min(Math.max(activeBranch.pinLeft + 4, 52), 76)}%`,
                    top: `${Math.min(Math.max(activeBranch.pinTop - 6, 20), 54)}%`
                  }}
                >
                  <div className="cl-map-popup__connector" aria-hidden="true" />
                  <div className="cl-map-popup__inner">
                    <p className="cl-map-popup__eyebrow">OUR BRANCH</p>
                    <h4 className="cl-map-popup__state">{activeBranch.state}</h4>
                    <p className="cl-map-popup__city">
                      <MapPin size={14} className="cl-map-popup__pin-icon" aria-hidden="true" />
                      <span>{activeBranch.city}</span>
                    </p>
                    <p className="cl-map-popup__desc">{activeBranch.description}</p>
                    <button
                      type="button"
                      className="cl-map-popup__btn"
                      onClick={() => handleOpenMaps(activeBranch.mapsUrl)}
                    >
                      <span>Get Location</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Trust/Feature Banner Bar from Reference */}
        <div className="cl-branches-banner">
          <div className="cl-branches-banner__item">
            <div className="cl-branches-banner__icon-wrap">
              <ShieldCheck size={18} aria-hidden="true" />
            </div>
            <span className="cl-branches-banner__arrow">
              <ChevronRight size={14} />
            </span>
            <span className="cl-branches-banner__text">Trusted Across Australia</span>
          </div>

          <div className="cl-branches-banner__divider" aria-hidden="true" />

          <div className="cl-branches-banner__item">
            <div className="cl-branches-banner__icon-wrap">
              <Headphones size={18} aria-hidden="true" />
            </div>
            <span className="cl-branches-banner__text">Local Support in Every State</span>
          </div>

          <div className="cl-branches-banner__divider" aria-hidden="true" />

          <div className="cl-branches-banner__item">
            <div className="cl-branches-banner__icon-wrap">
              <Handshake size={18} aria-hidden="true" />
            </div>
            <span className="cl-branches-banner__arrow">
              <ChevronRight size={14} />
            </span>
            <span className="cl-branches-banner__text">Reliable &amp; Professional Service</span>
          </div>
        </div>
      </div>
    </section>
  )
}
