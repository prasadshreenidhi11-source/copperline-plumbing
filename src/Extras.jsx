import { useEffect, useMemo, useRef, useState } from 'react'
import { useTweenedNumber } from './hooks.js'

// Everything below is placeholder content for a demo brand.
const clamp = (v, a, b) => Math.min(Math.max(v, a), b)
const money = (n) => `$${n.toLocaleString('en-US')}`
const Arrow = () => <span aria-hidden="true">→</span>
const rand = (i) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453
  return x - Math.floor(x)
}

function Eyebrow({ children, light }) {
  return <p className={`eyebrow ${light ? 'eyebrow-light' : ''}`}>{children}</p>
}

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

const SERVICES = [
  ['Emergency Plumbing', 'Fast response, 24/7 support', '#price', 'M3 11h9a5 5 0 015 5v2h-3.500v-2a1.500 1.500 0 00-1.500-1.500H3zM7.500 11V7M4.500 7h6M18.500 19.500v1.500'],
  ['Hot Water Systems', 'Install, repair and maintain', '#hot-water', 'M8 3h8a1 1 0 011 1v15a1 1 0 01-1 1H8a1 1 0 01-1-1V4a1 1 0 011-1zM10 7.500h4M12 12.500a2 2 0 100 4 2 2 0 000-4zM9.500 20v1.500M14.500 20v1.500'],
  ['Drainage Solutions', 'Keep things flowing', '#diagnose', 'M5 4v8a4 4 0 008 0v-1a3 3 0 016 0v3M3 4h4M17 14h4M5 8h0'],
  ['General Plumbing', 'For every home and business', '#price', 'M3.500 11.500L12 4l8.500 7.500M5.500 10v10h13V10M10 20v-6h4v6'],
]

export function Services() {
  return (
    <section className="sv" id="services">
      <img className="sv-bg" src="/services.jpg" alt="" loading="lazy" draggable="false" />
      <div className="sv-fade" aria-hidden="true" />
      <div className="wrap sv-inner">
        <div className="sv-copy rv">
          <p className="sv-eyebrow">Our Services</p>
          <h2>
            Complete Plumbing
            <br />
            Solutions for <em>Your Home</em>
          </h2>
          <p>From urgent repairs to full installations, we deliver reliable, high-quality plumbing services, every time.</p>
          <a className="btn btn-dark" href="#price">
            Explore Services <Arrow />
          </a>
        </div>

        <ul className="sv-cards rv">
          {SERVICES.map(([title, sub, href, icon]) => (
            <li key={title}>
              <a className="sv-card" href={href}>
                <span className="sv-ico" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.400" strokeLinecap="round" strokeLinejoin="round">
                    <path d={icon} />
                  </svg>
                </span>
                <strong>{title}</strong>
                <small>{sub}</small>
                <span className="sv-arrow" aria-hidden="true">
                  →
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Trust tape                                                          */
/* ------------------------------------------------------------------ */

const TAPE = ['Fixed price', 'Licensed and insured', 'Same plumber every visit', 'Text 20 minutes out', '12 month guarantee', 'Pay after the job']

export function Tape() {
  const row = (hidden) => (
    <div className="tape-row" aria-hidden={hidden}>
      {TAPE.map((t) => (
        <span key={t}>
          {t}
          <i aria-hidden="true" />
        </span>
      ))}
    </div>
  )
  return (
    <div className="tape">
      <div className="tape-move">
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Point to the problem                                                */
/* ------------------------------------------------------------------ */

// Generated with Google Flow. Swap for the client's own photo when there is one.
const SPOT_PHOTO = '/bathroom.jpg'

const SPOTS = [
  {
    id: 'shower',
    name: 'Shower',
    x: 28,
    y: 21,
    issues: [
      ['Weak pressure', 'Usually a scaled-up shower rose or a tired mixer cartridge. We clean or replace it and test the pressure.', 'Shower repair', 149],
      ['Goes hot then cold', 'The mixer cartridge or tempering valve is no longer balancing the two supplies. We replace the failing part.', 'Mixer or valve repair', 189],
      ['Drips after turning off', 'Worn seals inside the mixer are letting water past. New seals or a cartridge stop it.', 'Shower repair', 149],
    ],
  },
  {
    id: 'bath',
    name: 'Bath taps',
    x: 7,
    y: 56,
    issues: [
      ['Dripping spout', 'A worn washer or ceramic cartridge. Left alone it stains the bath and adds to the water bill.', 'Tap repair', 149],
      ['Stiff or squeaky handle', 'The spindle is dry or corroded. We service it, or fit a new one if it is past saving.', 'Tap repair', 149],
      ['Damp wall or floor nearby', 'Could be a leak behind the wall. We pressure test and trace it before opening anything up.', 'Leak detection', 219],
    ],
  },
  {
    id: 'toilet',
    name: 'Toilet',
    x: 58,
    y: 66,
    issues: [
      ['Keeps running', 'The cistern inlet or outlet valve is letting water slip past, so it never stops topping up.', 'Toilet repair', 149],
      ['Weak or double flush', 'A worn flush valve or a partial blockage in the pan. We find which and fix it.', 'Toilet repair', 169],
      ['Water around the base', 'The seal between the pan and the waste pipe has failed. We reseat and reseal the pan.', 'Pan reseal', 199],
    ],
  },
  {
    id: 'basin',
    name: 'Basin and vanity',
    x: 84,
    y: 54,
    issues: [
      ['Dripping tap', 'Almost always a tired washer or cartridge inside the mixer.', 'Tap repair', 149],
      ['Slow to drain', 'Hair and soap build up in the trap under the basin. We strip, clear and refit it.', 'Trap clear', 129],
      ['Leak inside the cabinet', 'A loose trap, a failed flexi hose or a weeping valve. Flexi hoses are the one to fix quickly.', 'Leak repair', 169],
    ],
  },
  {
    id: 'drain',
    name: 'Floor drain',
    x: 34.500,
    y: 89,
    issues: [
      ['Water pooling', 'The drain is partly blocked further down the line. We clear it with a jet or an eel.', 'Blocked drain clear', 229],
      ['Bad smell', 'The trap has dried out or failed, so sewer air is getting back in. A simple fix.', 'Trap repair', 149],
      ['Gurgling', 'Air is being pulled through the trap because water cannot get away cleanly. A blockage is forming.', 'Blocked drain clear', 229],
    ],
  },
]

export function Spot() {
  const [id, setId] = useState('toilet')
  const [pick, setPick] = useState(0)
  const spot = SPOTS.find((x) => x.id === id)
  const [label, text, job, price] = spot.issues[pick]
  const shown = useTweenedNumber(price)

  return (
    <section className="sec sec-spot" id="diagnose">
      <div className="wrap">
        <div className="sec-head rv">
          <div>
            <Eyebrow>Diagnose it</Eyebrow>
            <h2>
              Point to <em>the problem.</em>
            </h2>
          </div>
          <p className="sec-note">
            Tap whatever is playing up in the photo, pick what it is doing, and see the likely cause and the fixed
            price before you ring anyone.
          </p>
        </div>

        <div className="sp rv">
          <div className="sp-photo">
            <img src={SPOT_PHOTO} alt="A cream bathroom with a shower, freestanding bath, toilet and vanity" loading="lazy" draggable="false" />
            {SPOTS.map((x, i) => (
              <button
                type="button"
                key={x.id}
                className={`sp-dot ${id === x.id ? 'on' : ''}`}
                style={{ left: `${x.x}%`, top: `${x.y}%`, animationDelay: `${i * 0.35}s` }}
                aria-pressed={id === x.id}
                aria-label={x.name}
                onClick={() => {
                  setId(x.id)
                  setPick(0)
                }}
              >
                <span className="sp-plus" aria-hidden="true" />
                <span className="sp-name">{x.name}</span>
              </button>
            ))}
            <p className="sp-hint">Tap a glowing point</p>
          </div>

          <div className="sp-card" aria-live="polite">
            <p className="sp-card-label">You picked</p>
            <h3 key={spot.id}>{spot.name}</h3>

            <p className="sp-ask">What is it doing?</p>
            <div className="sp-issues" key={`${spot.id}-i`}>
              {spot.issues.map(([l], i) => (
                <button type="button" key={l} className={pick === i ? 'on' : ''} aria-pressed={pick === i} onClick={() => setPick(i)}>
                  {l}
                </button>
              ))}
            </div>

            <div className="sp-answer" key={`${spot.id}-${pick}`}>
              <strong>{label}</strong>
              <p>{text}</p>
            </div>

            <div className="sp-price">
              <div>
                <span>{job}, fixed price</span>
                <strong>{money(shown)}</strong>
              </div>
              <a className="btn btn-yellow btn-sm" href="#price">
                Book this fix <Arrow />
              </a>
            </div>
            <p className="sp-foot">A guide, not a diagnosis. If we find something different on the day, we stop and re-quote first.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Scroll-driven house cutaway                                         */
/* ------------------------------------------------------------------ */

const HOUSE = [
  ['Mains and garden', 'Meter leak test, garden taps, backflow and the line in from the street.'],
  ['Kitchen', 'Mixer tap, under-sink trap, dishwasher hose and isolation valves.'],
  ['Laundry', 'Washing machine hoses, trough tap, floor waste.'],
  ['Hot water', 'Relief valve, tempering valve, tank and anode condition.'],
  ['Bathroom', 'Cistern valve, shower mixer, basin trap, seals and silicone.'],
]

export function House() {
  const track = useRef(null)
  const [step, setStep] = useState(0)

  useEffect(() => {
    const on = () => {
      const el = track.current
      const r = el.getBoundingClientRect()
      const p = clamp(-r.top / (r.height - window.innerHeight), 0, 1)
      for (let i = 0; i < HOUSE.length; i++) {
        el.style.setProperty(`--l${i}`, clamp(p * HOUSE.length * 1.04 - i, 0, 1).toFixed(3))
      }
      el.style.setProperty('--p', p.toFixed(4))
      setStep(Math.min(HOUSE.length - 1, Math.floor(p * HOUSE.length)))
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => {
      window.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
    }
  }, [])

  return (
    <section className="hs" id="house" aria-label="What we check in your home">
      <div className="hs-track" ref={track}>
        <div className="hs-stage">
          <div className="wrap hs-grid">
            <div className="hs-copy">
              <Eyebrow light>Inside your walls</Eyebrow>
              <h2>
                Every pipe in the house, <em>on one visit.</em>
              </h2>
              <ol className="hs-list">
                {HOUSE.map(([t, d], i) => (
                  <li key={t} className={i === step ? 'on' : i < step ? 'done' : ''}>
                    <span className="hs-dot" aria-hidden="true" />
                    <div>
                      <h3>{t}</h3>
                      <div className="hs-desc">
                        <p>{d}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="hs-art" aria-hidden="true">
              <svg viewBox="0 0 800 580" className="hs-svg">
                <rect className="hs-room hs-0" x="40" y="500" width="720" height="62" rx="8" />
                <rect className="hs-room hs-1" x="160" y="350" width="170" height="150" />
                <rect className="hs-room hs-2" x="330" y="350" width="170" height="150" />
                <rect className="hs-room hs-3" x="500" y="350" width="140" height="150" />
                <rect className="hs-room hs-4" x="160" y="200" width="240" height="150" />

                <g className="hs-line">
                  <path d="M130 200 L400 70 L670 200" />
                  <path d="M160 200 V500 M640 200 V500 M160 350 H640 M400 200 V350 M330 350 V500 M500 350 V500" />
                  <path d="M40 500 H760" />
                  {/* bath, basin, bed */}
                  <path d="M190 300 h120 v18 a14 14 0 0 1 -14 14 h-92 a14 14 0 0 1 -14 -14 z" />
                  <path d="M340 290 h40 M346 290 a14 12 0 0 0 28 0 M360 302 V350" />
                  <path d="M440 320 h150 v30 M440 300 v50 M455 320 v-12 h40 v12" />
                  {/* kitchen bench and tap */}
                  <path d="M180 440 h130 v60 M180 440 v60 M215 440 v-16 q0 -10 12 -10 h8" />
                  {/* washing machine */}
                  <rect x="380" y="430" width="70" height="70" rx="6" />
                  <circle cx="415" cy="468" r="20" />
                  {/* hot water tank */}
                  <rect x="545" y="390" width="50" height="110" rx="18" />
                  {/* garden tap and meter */}
                  <path d="M700 500 V455 h-14 M693 455 v-8 M686 455 v10" />
                  <rect x="70" y="474" width="34" height="26" rx="4" />
                  <circle cx="87" cy="487" r="6" />
                </g>

                <g className="hs-pipe">
                  <path className="hs-0" pathLength="1" d="M87 500 V540 H700 V500" />
                  <path className="hs-1" pathLength="1" d="M245 540 V440" />
                  <path className="hs-2" pathLength="1" d="M352 540 V452 H380" />
                  <path className="hs-3" pathLength="1" d="M570 540 V498" />
                  <path className="hs-4" pathLength="1" d="M595 420 H620 V341 H250 V333" />
                </g>

                <g className="hs-tags">
                  <text x="172" y="224">Bathroom</text>
                  <text x="172" y="374">Kitchen</text>
                  <text x="342" y="374">Laundry</text>
                  <text x="512" y="374">Hot water</text>
                  <text x="52" y="462">Mains</text>
                  <text x="676" y="436">Garden</text>
                </g>
              </svg>
              <p className="hs-count">
                <span>0{step + 1}</span> / 05
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Hot water dial                                                      */
/* ------------------------------------------------------------------ */

const MIN_T = 36
const MAX_T = 66
const SWEEP = 135

const zone = (t) => {
  if (t < 42) return ['Lukewarm', 'Fine for a baby’s bath, a bit sad for a shower.', 'cool']
  if (t < 48) return ['A comfortable shower', 'Where most people set the mixer. Warm, safe, and no surprises when someone flushes.', 'ok']
  if (t <= 50) return ['The limit at the tap', 'In Australia, new bathroom outlets should deliver no more than 50°. A tempering valve does that job.', 'ok']
  if (t < 60) return ['Scald territory', 'Too hot for skin. At 60° a serious scald takes about a second, so this should never reach a tap.', 'hot']
  return ['Tank temperature', 'Stored water should sit at 60° or more to stop bacteria such as legionella, then be tempered down before the tap.', 'hot']
}

export function HotWater() {
  const [temp, setTemp] = useState(50)
  const dial = useRef(null)
  const dragging = useRef(false)
  const shown = useTweenedNumber(temp, 260)
  const k = (temp - MIN_T) / (MAX_T - MIN_T)
  const [title, text, tone] = zone(temp)

  const fromEvent = (e) => {
    const r = dial.current.getBoundingClientRect()
    const dx = e.clientX - (r.left + r.width / 2)
    const dy = e.clientY - (r.top + r.height / 2)
    const deg = clamp((Math.atan2(dx, -dy) * 180) / Math.PI, -SWEEP, SWEEP)
    setTemp(Math.round(MIN_T + ((deg + SWEEP) / (SWEEP * 2)) * (MAX_T - MIN_T)))
  }

  const streams = useMemo(() => Array.from({ length: 11 }, (_, i) => ({ left: 14 + i * 7.2, delay: -rand(i + 3) * 1.2, dur: 0.7 + rand(i + 9) * 0.5 })), [])

  return (
    <section className="sec sec-hw" id="hot-water">
      <div className="wrap hw" style={{ '--t': k.toFixed(3) }}>
        <div className="hw-copy rv">
          <Eyebrow>Hot water</Eyebrow>
          <h2>
            Turn the dial. <em>Feel the difference.</em>
          </h2>
          <p className="sec-text">
            Most hot water complaints come down to one small valve and the number it is set to. Drag the dial to see
            what each temperature really means at your tap.
          </p>

          <div className={`hw-read hw-${tone}`} aria-live="polite">
            <h3>{title}</h3>
            <p>{text}</p>
          </div>

          <a className="btn btn-dark btn-sm" href="#price">
            Book a hot water service, $289 <Arrow />
          </a>
        </div>

        <div className="hw-stage rv">
          <div className="hw-scene" aria-hidden="true">
            <div className="hw-head" />
            {streams.map((s, i) => (
              <i key={i} className="hw-stream" style={{ left: `${s.left}%`, animationDelay: `${s.delay}s`, animationDuration: `${s.dur}s` }} />
            ))}
            <span className="hw-steam hw-steam-1" />
            <span className="hw-steam hw-steam-2" />
            <span className="hw-steam hw-steam-3" />
          </div>

          <div
            className="hw-dial"
            ref={dial}
            role="slider"
            tabIndex={0}
            aria-label="Water temperature"
            aria-valuemin={MIN_T}
            aria-valuemax={MAX_T}
            aria-valuenow={temp}
            aria-valuetext={`${temp} degrees, ${title}`}
            onPointerDown={(e) => {
              dragging.current = true
              e.currentTarget.setPointerCapture(e.pointerId)
              fromEvent(e)
            }}
            onPointerMove={(e) => dragging.current && fromEvent(e)}
            onPointerUp={() => (dragging.current = false)}
            onPointerCancel={() => (dragging.current = false)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') setTemp((t) => clamp(t - 1, MIN_T, MAX_T))
              if (e.key === 'ArrowRight' || e.key === 'ArrowUp') setTemp((t) => clamp(t + 1, MIN_T, MAX_T))
            }}
          >
            <svg viewBox="0 0 200 200" className="hw-ring">
              <circle cx="100" cy="100" r="92" pathLength="360" className="hw-ring-bg" />
              <circle cx="100" cy="100" r="92" pathLength="360" className="hw-ring-fill" style={{ strokeDasharray: `${k * SWEEP * 2} 360` }} />
            </svg>
            <div className="hw-knob" style={{ transform: `rotate(${-SWEEP + k * SWEEP * 2}deg)` }}>
              <span />
            </div>
            <div className="hw-num">
              <strong>{shown}°</strong>
              <small>drag to turn</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
