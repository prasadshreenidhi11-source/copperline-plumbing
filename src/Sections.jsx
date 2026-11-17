import { useEffect, useMemo, useRef, useState } from 'react'
import { useTweenedNumber } from './hooks.js'


// Everything below is placeholder content for a demo brand.
const PHONE = '0000 000 000'
const money = (n) => `$${n.toLocaleString('en-US')}`

const Arrow = () => <span aria-hidden="true">→</span>

function Eyebrow({ children, light }) {
  return <p className={`eyebrow ${light ? 'eyebrow-light' : ''}`}>{children}</p>
}

/* ------------------------------------------------------------------ */
/* 1. Price and book                                                   */
/* ------------------------------------------------------------------ */

const JOBS = {
  repair: { label: 'Repair', sub: 'taps, toilets, leaks', base: 149, hours: 1, tile: ['Same plumber', 'every visit'] },
  drain: { label: 'Blocked drain', sub: 'jet or eel clear', base: 229, hours: 1.5, tile: ['Camera report', 'sent after the job'] },
  hot: { label: 'Hot water', sub: 'repair or service', base: 289, hours: 2.5, tile: ['Parts on the van', 'for most systems'] },
}

const WHEN = {
  week: { label: 'This week', sub: 'save 10%', short: 'this week' },
  tomorrow: { label: 'Tomorrow', sub: 'standard', short: 'tomorrow' },
  today: { label: 'Today', sub: '+$40', short: 'today' },
  now: { label: 'Right now', sub: 'after hours', short: 'urgent callout' },
}

const EXTRAS = [
  { id: 'cctv', label: 'CCTV drain camera', price: 129 },
  { id: 'washers', label: 'New tap washers throughout', price: 59 },
  { id: 'flush', label: 'Hot water system flush', price: 89 },
  { id: 'pressure', label: 'Whole-home pressure test', price: 69 },
  { id: 'valve', label: 'Fit an isolation valve', price: 45 },
  { id: 'gutter', label: 'Clear a downpipe', price: 99 },
]

const SLOTS = ['7 to 9 am', '9 to 11 am', '12 to 2 pm', '3 to 5 pm']

function Stepper({ label, value, min, max, onChange }) {
  return (
    <div className="stepper">
      <span>{label}</span>
      <button type="button" aria-label={`Fewer ${label}`} disabled={value <= min} onClick={() => onChange(value - 1)}>
        −
      </button>
      <strong aria-live="polite">{value}</strong>
      <button type="button" aria-label={`More ${label}`} disabled={value >= max} onClick={() => onChange(value + 1)}>
        +
      </button>
    </div>
  )
}

export function PriceBook() {
  const [job, setJob] = useState('repair')
  const [fixtures, setFixtures] = useState(1)
  const [storeys, setStoreys] = useState(1)
  const [when, setWhen] = useState('week')
  const [extras, setExtras] = useState([])
  const [step, setStep] = useState(0)
  const [day, setDay] = useState(0)
  const [slot, setSlot] = useState(1)
  const [sent, setSent] = useState(false)

  const days = useMemo(() => {
    const out = []
    const d = new Date()
    for (let i = 0; i < 5; i++) {
      const x = new Date(d.getFullYear(), d.getMonth(), d.getDate() + i + 1)
      out.push({
        dow: x.toLocaleDateString('en-US', { weekday: 'short' }),
        date: x.toLocaleDateString('en-US', { day: 'numeric', month: 'short' }),
      })
    }
    return out
  }, [])

  const j = JOBS[job]
  const sizeCost = (fixtures - 1) * 45 + (storeys - 1) * 30
  const picked = EXTRAS.filter((e) => extras.includes(e.id))
  const extrasCost = picked.reduce((a, e) => a + e.price, 0)
  const subtotal = j.base + sizeCost + extrasCost
  const adj = when === 'week' ? -Math.round(subtotal * 0.1) : when === 'today' ? 40 : when === 'now' ? 90 : 0
  const total = subtotal + adj
  const shown = useTweenedNumber(total)
  const hours = j.hours + (fixtures - 1) * 0.5 + picked.length * 0.5

  const toggle = (id) => setExtras((x) => (x.includes(id) ? x.filter((i) => i !== id) : [...x, id]))

  return (
    <section className="sec" id="price">
      <div className="wrap">
        <div className="sec-head rv">
          <div>
            <Eyebrow>Price and book</Eyebrow>
            <h2>
              Your exact price, <em>then pick a time.</em>
            </h2>
          </div>
          <p className="sec-note">
            No "from" prices and no quote visit for homes. The price you see is what you pay, including GST, parts
            and the callout.
          </p>
        </div>

        <div className="pb rv">
          <div className="pb-form">
            <ol className="pb-steps">
              {['Your job', 'Date and time', 'Details'].map((s, i) => (
                <li key={s} className={i === step ? 'on' : i < step ? 'done' : ''}>
                  <button type="button" onClick={() => i < step && setStep(i)} disabled={i > step}>
                    {i + 1}. {s}
                  </button>
                </li>
              ))}
            </ol>

            {step === 0 && (
              <div className="pb-pane" key="s0">
                <h3 className="pb-label">Type of job</h3>
                <div className="chips">
                  {Object.entries(JOBS).map(([k, v]) => (
                    <button type="button" key={k} className={`chip ${job === k ? 'on' : ''}`} aria-pressed={job === k} onClick={() => setJob(k)}>
                      <strong>{v.label}</strong>
                      <span>{v.sub}</span>
                    </button>
                  ))}
                </div>

                <h3 className="pb-label">Size of job</h3>
                <div className="steppers">
                  <Stepper label="Fixtures" value={fixtures} min={1} max={6} onChange={setFixtures} />
                  <Stepper label="Storeys" value={storeys} min={1} max={3} onChange={setStoreys} />
                </div>

                <h3 className="pb-label">
                  How soon? <small>flexible bookings save</small>
                </h3>
                <div className="chips">
                  {Object.entries(WHEN).map(([k, v]) => (
                    <button type="button" key={k} className={`chip chip-sm ${when === k ? 'on' : ''}`} aria-pressed={when === k} onClick={() => setWhen(k)}>
                      <strong>{v.label}</strong>
                      <span>{v.sub}</span>
                    </button>
                  ))}
                </div>
                <p className="pb-hint">Skip or move a booking with 2 hours notice, no fee. Cancel any time.</p>

                <h3 className="pb-label">Extras</h3>
                <div className="extras">
                  {EXTRAS.map((e) => {
                    const on = extras.includes(e.id)
                    return (
                      <label key={e.id} className={`extra ${on ? 'on' : ''}`}>
                        <input type="checkbox" checked={on} onChange={() => toggle(e.id)} />
                        <span className="box" aria-hidden="true" />
                        <span className="extra-name">{e.label}</span>
                        <span className="extra-price">+{money(e.price)}</span>
                      </label>
                    )
                  })}
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="pb-pane" key="s1">
                <h3 className="pb-label">Pick a day</h3>
                <div className="chips">
                  {days.map((d, i) => (
                    <button type="button" key={d.date} className={`chip chip-sm ${day === i ? 'on' : ''}`} aria-pressed={day === i} onClick={() => setDay(i)}>
                      <strong>{d.dow}</strong>
                      <span>{d.date}</span>
                    </button>
                  ))}
                </div>
                <h3 className="pb-label">Arrival window</h3>
                <div className="chips">
                  {SLOTS.map((s, i) => (
                    <button type="button" key={s} className={`chip chip-sm ${slot === i ? 'on' : ''}`} aria-pressed={slot === i} onClick={() => setSlot(i)}>
                      <strong>{s}</strong>
                      <span>text 20 min out</span>
                    </button>
                  ))}
                </div>
                <p className="pb-hint">Your plumber texts when they are 20 minutes away, so you are not waiting in all day.</p>
              </div>
            )}

            {step === 2 && (
              <div className="pb-pane" key="s2">
                <h3 className="pb-label">Your details</h3>
                <div className="fields">
                  <label>
                    Name
                    <input type="text" autoComplete="name" placeholder="Your name" />
                  </label>
                  <label>
                    Mobile
                    <input type="tel" autoComplete="tel" placeholder="For the 20 minute text" />
                  </label>
                  <label className="wide">
                    Address
                    <input type="text" autoComplete="street-address" placeholder="Street and suburb" />
                  </label>
                </div>
                <p className={`pb-hint ${sent ? 'pb-sent' : ''}`} role="status">
                  {sent
                    ? 'This is a demo site, so no booking was sent.'
                    : `${days[day].dow} ${days[day].date}, ${SLOTS[slot]}. Card is charged after the job.`}
                </p>
              </div>
            )}

            <div className="pb-actions">
              {step > 0 && (
                <button type="button" className="btn btn-line btn-sm" onClick={() => { setStep(step - 1); setSent(false) }}>
                  Back
                </button>
              )}
              {step < 2 ? (
                <button type="button" className="btn btn-dark btn-sm" onClick={() => setStep(step + 1)}>
                  {step === 0 ? 'Choose a time' : 'Your details'} <Arrow />
                </button>
              ) : (
                <button type="button" className="btn btn-dark btn-sm" onClick={() => setSent(true)}>
                  Confirm booking <Arrow />
                </button>
              )}
            </div>
          </div>

          <aside className="pb-card" aria-label="Your price">
            <p className="pb-card-label">
              {j.label}, {WHEN[when].short}
            </p>
            <p className="pb-price">
              <strong>{money(shown)}</strong>
              {adj < 0 && <s>{money(subtotal)}</s>}
            </p>
            <p className="pb-price-note">fixed price, inc GST</p>

            <ul className="pb-lines">
              <li>
                <span>
                  {j.label}, {fixtures} {fixtures === 1 ? 'fixture' : 'fixtures'}, {storeys} {storeys === 1 ? 'storey' : 'storeys'}
                </span>
                <span>{money(j.base + sizeCost)}</span>
              </li>
              {picked.map((e) => (
                <li key={e.id}>
                  <span>{e.label}</span>
                  <span>{money(e.price)}</span>
                </li>
              ))}
              {adj !== 0 && (
                <li className={adj < 0 ? 'save' : ''}>
                  <span>{adj < 0 ? 'Flexible booking saving' : when === 'now' ? 'After-hours callout' : 'Same-day priority'}</span>
                  <span>
                    {adj < 0 ? '−' : '+'}
                    {money(Math.abs(adj))}
                  </span>
                </li>
              )}
            </ul>

            <div className="pb-tiles">
              <div>
                <strong>{hours} hrs</strong>
                <span>one licensed plumber</span>
              </div>
              <div>
                <strong>{j.tile[0]}</strong>
                <span>{j.tile[1]}</span>
              </div>
            </div>

            <p className="pb-foot">Card charged after the job, not before. If the job turns out bigger, we stop and re-quote before doing anything.</p>
          </aside>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 2. Whole-home check                                                 */
/* ------------------------------------------------------------------ */

const ROOMS = [
  { name: 'Kitchen', items: ['Mixer tap and spout seals', 'Under-sink waste and trap', 'Dishwasher inlet hose', 'Isolation valves turn freely', 'Water pressure at the tap'] },
  { name: 'Bathrooms', items: ['Toilet cistern and inlet valve', 'Shower mixer and rose', 'Basin waste and trap', 'Floor waste drains freely', 'Silicone and seals'] },
  { name: 'Laundry', items: ['Washing machine hoses', 'Trough tap and waste', 'Floor waste drains freely', 'Tap washers', 'Isolation valves'] },
  { name: 'Hot water', items: ['Pressure relief valve', 'Tempering valve temperature', 'Tank and anode condition', 'Pipe lagging', 'Gas or electrical isolation'] },
  { name: 'Outside', items: ['Garden taps and backflow', 'Stormwater grates', 'Downpipes connected', 'Water meter leak test', 'Sewer inspection point'] },
]

export function HomeCheck() {
  const [room, setRoom] = useState(0)
  const [ticks, setTicks] = useState(() => ROOMS.map((r) => r.items.map(() => false)))

  const flip = (ri, ii) => setTicks((t) => t.map((row, r) => (r === ri ? row.map((v, i) => (i === ii ? !v : v)) : row)))
  const tickRoom = (ri) => setTicks((t) => t.map((row, r) => (r === ri ? row.map(() => !row.every(Boolean)) : row)))
  const count = (ri) => ticks[ri].filter(Boolean).length

  return (
    <section className="sec sec-check" id="check">
      <div className="wrap hc">
        <div className="hc-copy rv">
          <Eyebrow>Every visit</Eyebrow>
          <h2>
            Built around a <em>whole-home check.</em>
          </h2>
          <p className="sec-text">
            Plumbers usually fix the one thing and leave. Ours tick through the rest of the house, room by room. It
            is the report we text you after the visit, with photos, so small leaks never become big bills.
          </p>

          <div className="hc-prices">
            <div>
              <span>Tap or toilet repair</span>
              <strong>$149</strong>
            </div>
            <div>
              <span>Blocked drain</span>
              <strong>$229</strong>
            </div>
            <div>
              <span>Hot water service</span>
              <strong>$289</strong>
            </div>
          </div>

          <div className="hc-guarantee">
            <span className="hc-badge" aria-hidden="true">
              <strong>12</strong>
              <small>months</small>
            </span>
            <div>
              <h3>The 12 month workmanship guarantee</h3>
              <p>
                If anything we fixed fails within 12 months, text us a photo. We are back within 24 hours to put it
                right, at no charge, as many times as it takes.
              </p>
            </div>
          </div>
        </div>

        <div className="hc-card rv">
          <div className="hc-tabs" role="tablist" aria-label="Rooms">
            {ROOMS.map((r, i) => (
              <button type="button" role="tab" key={r.name} aria-selected={room === i} className={room === i ? 'on' : ''} onClick={() => setRoom(i)}>
                {r.name} <span>{count(i)}/5</span>
              </button>
            ))}
          </div>
          <div className="hc-panel" role="tabpanel">
            <div className="hc-panel-head">
              <div>
                <h3>{ROOMS[room].name}</h3>
                <p>Checked on every visit, at no extra cost</p>
              </div>
              <span className="hc-count">{count(room)}/5</span>
            </div>
            <ul key={room}>
              {ROOMS[room].items.map((it, i) => (
                <li key={it}>
                  <label className={ticks[room][i] ? 'on' : ''}>
                    <input type="checkbox" checked={ticks[room][i]} onChange={() => flip(room, i)} />
                    <span className="box" aria-hidden="true" />
                    <span>{it}</span>
                    <span className="hc-line" aria-hidden="true" />
                  </label>
                </li>
              ))}
            </ul>
            <div className="hc-panel-foot">
              <span>{ticks.flat().filter(Boolean).length} of 25 checked</span>
              <button type="button" onClick={() => tickRoom(room)}>
                Tick this room
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 3. Why us                                                           */
/* ------------------------------------------------------------------ */

const WHY = [
  ['The same plumber', 'Not whoever is free. Your plumber learns your house, your pipes and which tap always sticks.'],
  ['A text 20 minutes out', 'With the plumber’s name and a link to see where they are. No waiting in from 8 until 4.'],
  ['Employed, not subcontracted', 'Licensed, insured and on our payroll. If something goes wrong it is our problem, not yours.'],
  ['Parts on the van', 'Stocked for the common jobs, so most repairs are finished in one visit instead of three.'],
]

export function WhyUs() {
  return (
    <section className="sec sec-why" id="why">
      <div className="wrap">
        <div className="sec-head rv">
          <div>
            <Eyebrow>Regular clients</Eyebrow>
            <h2>
              What you get that the <em>cheap quote doesn’t.</em>
            </h2>
          </div>
          <p className="sec-note">
            Most of our clients came to us after a cheaper quote grew on the day. These are the four things they
            tell us they would pay for again.
          </p>
        </div>
        <ol className="why-grid">
          {WHY.map(([t, d], i) => (
            <li key={t} className="rv" style={{ transitionDelay: `${i * 80}ms` }}>
              <span className="why-num">0{i + 1}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 4. Commercial                                                       */
/* ------------------------------------------------------------------ */

const SITES = {
  office: ['Office', 190],
  medical: ['Medical or dental', 260],
  childcare: ['Childcare', 240],
  cafe: ['Cafe or restaurant', 280],
  strata: ['Strata common areas', 220],
}
const VISITS = { 1: 0, 2: 0.05, 4: 0.1, 12: 0.18 }

export function Commercial() {
  const [site, setSite] = useState('office')
  const [fixtures, setFixtures] = useState(20)
  const [visits, setVisits] = useState(4)

  const raw = (SITES[site][1] + fixtures * 3.2) * (1 - VISITS[visits])
  const price = Math.round(raw / 5) * 5
  const shown = useTweenedNumber(price)
  const pct = ((fixtures - 5) / (120 - 5)) * 100

  const rings = useMemo(
    () =>
      Array.from({ length: 14 }, () => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 14 + Math.random() * 26,
        dur: 7 + Math.random() * 8,
        delay: Math.random() * -12,
      })),
    []
  )

  return (
    <section className="sec sec-com" id="commercial">
      <div className="wrap">
        <div className="com rv">
          <div className="com-rings" aria-hidden="true">
            {rings.map((r, i) => (
              <span key={i} style={{ left: `${r.left}%`, top: `${r.top}%`, width: r.size, height: r.size, animationDuration: `${r.dur}s`, animationDelay: `${r.delay}s` }} />
            ))}
          </div>

          <div className="com-left">
            <Eyebrow light>Commercial</Eyebrow>
            <h2>
              Cafes, clinics and strata, <em>serviced after hours.</em>
            </h2>

            <h3 className="com-label">Type of site</h3>
            <div className="com-pills">
              {Object.entries(SITES).map(([k, [label]]) => (
                <button type="button" key={k} className={site === k ? 'on' : ''} aria-pressed={site === k} onClick={() => setSite(k)}>
                  {label}
                </button>
              ))}
            </div>

            <h3 className="com-label" id="com-fix">
              Fixtures on site
            </h3>
            <div className="com-slider">
              <input type="range" min="5" max="120" step="5" value={fixtures} aria-labelledby="com-fix" style={{ '--pct': `${pct}%` }} onChange={(e) => setFixtures(+e.target.value)} />
              <output>{fixtures} fixtures</output>
            </div>

            <h3 className="com-label">Visits a year</h3>
            <div className="com-visits">
              {Object.keys(VISITS).map((v) => (
                <button type="button" key={v} className={visits === +v ? 'on' : ''} aria-pressed={visits === +v} onClick={() => setVisits(+v)}>
                  {v}
                </button>
              ))}
            </div>
          </div>

          <div className="com-right">
            <p className="com-note">
              Get a ballpark now. We firm it up after a free 20 minute site walk, and the price is locked in for 12
              months.
            </p>
            <div className="com-card">
              <p className="com-card-label">Ballpark per visit</p>
              <p className="com-price">
                <strong>{money(shown)}</strong>
                <span>/visit</span>
              </p>
              <p className="com-card-sub">
                {SITES[site][0]}, {fixtures} fixtures, {visits} {visits === 1 ? 'visit' : 'visits'} a year. Ex GST.
              </p>
              <ul>
                <li>Backflow and tempering valve testing</li>
                <li>Out-of-hours visits, no downtime</li>
                <li>One named plumber for your site</li>
                <li>Report and paperwork after every visit</li>
              </ul>
              <a className="btn btn-dark btn-sm" href="#footer-cta">
                Book a free site walk <Arrow />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 5. Areas and reviews                                                */
/* ------------------------------------------------------------------ */

const SUBURBS = ['Riverside', 'Hillcrest', 'Eastgate', 'Westbrook', 'Lakeview', 'Parkside', 'Northfield', 'Southbank']

export function Areas() {
  const [q, setQ] = useState('')
  const [res, setRes] = useState(null)

  const check = (name) => {
    const v = (name ?? q).trim()
    if (!v) return
    const hit = SUBURBS.find((s) => s.toLowerCase() === v.toLowerCase())
    setRes(hit ? { ok: true, text: `Yes, we cover ${hit}. Next slot: today, 2:30 pm.` } : { ok: false, text: `Not in ${v} yet. Ring ${PHONE} and we will tell you who we trust nearby.` })
  }

  return (
    <section className="sec sec-areas" id="areas">
      <div className="wrap areas">
        <div className="areas-left rv">
          <Eyebrow>Where we work</Eyebrow>
          <h2>
            Are we in <em>your street?</em>
          </h2>
          <p className="sec-text">Type your suburb. If we cover it, you will see how soon a plumber can be there.</p>

          <form
            className="areas-form"
            onSubmit={(e) => {
              e.preventDefault()
              check()
            }}
          >
            <label htmlFor="suburb">Your suburb</label>
            <div>
              <input id="suburb" type="text" value={q} placeholder="Start typing a suburb" autoComplete="address-level2" onChange={(e) => setQ(e.target.value)} />
              <button type="submit" className="btn btn-dark btn-sm">
                Check
              </button>
            </div>
          </form>
          <p className={`areas-res ${res ? (res.ok ? 'ok' : 'no') : ''}`} role="status">
            {res ? res.text : ' '}
          </p>

          <div className="areas-chips">
            {SUBURBS.map((s) => (
              <button
                type="button"
                key={s}
                onClick={() => {
                  setQ(s)
                  check(s)
                }}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="areas-right rv">
          <article className="review">
            <p className="review-tag">Sample review</p>
            <p className="review-stars" aria-label="5 out of 5">
              ★★★★★
            </p>
            <p>“Priced it online in under a minute, and the plumber arrived inside the window. The price on the day was the price on the screen.”</p>
            <footer>Placeholder name, Riverside</footer>
          </article>
          <article className="review">
            <p className="review-tag">Sample review</p>
            <p className="review-stars" aria-label="5 out of 5">
              ★★★★★
            </p>
            <p>“Fixed the tap, then found a slow leak under the laundry trough during the home check. Saved us a cabinet.”</p>
            <footer>Placeholder name, Hillcrest</footer>
          </article>
          <a className="review-link" href="#top">
            Had a job with us? Leave a Google review <Arrow />
          </a>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 6. FAQ                                                              */
/* ------------------------------------------------------------------ */

const FAQS = [
  ['Do I need to be home?', 'Someone over 18 needs to let us in and show us the problem. After that you can leave us to it. We text photos and the home check report when we are done.'],
  ['What if the price is wrong for my home?', 'If the job is what you described, the price does not move. If we find something different, we stop, show you, and give you a new fixed price before doing any more work.'],
  ['Is the fixed price guaranteed?', 'Yes. It includes GST, the callout, labour and standard parts. There are no hourly rates and no surprises on the invoice.'],
  ['Do you work on gas and hot water?', 'Yes. Our plumbers are licensed for gas fitting and for electric, gas and heat pump hot water systems.'],
  ['How do I pay?', 'By card, after the job is finished and you are happy with it. We never take payment up front for home jobs.'],
]

export function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section className="sec sec-faq" id="faq">
      <div className="wrap faq">
        <div className="faq-left rv">
          <Eyebrow>Questions</Eyebrow>
          <h2>
            Before <em>you book.</em>
          </h2>
          <p className="sec-text">
            Or ring us on <a href="tel:0000000000">{PHONE}</a>, Mon to Fri 7am to 6pm, and Saturday mornings.
          </p>
        </div>
        <div className="faq-list rv">
          {FAQS.map(([qn, a], i) => {
            const on = open === i
            return (
              <div className={`faq-item ${on ? 'on' : ''}`} key={qn}>
                <h3>
                  <button type="button" aria-expanded={on} aria-controls={`faq-${i}`} onClick={() => setOpen(on ? -1 : i)}>
                    {qn}
                    <span className="faq-plus" aria-hidden="true" />
                  </button>
                </h3>
                <div className="faq-body" id={`faq-${i}`} role="region">
                  <div>
                    <p>{a}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Scroll-scrubbed journey: cards travel sideways as you scroll        */
/* ------------------------------------------------------------------ */

const clamp01 = (v) => Math.min(Math.max(v, 0), 1)

const Tick = () => (
  <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
    <path d="M3 8.5l3.2 3L13 4.8" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const JOURNEY = [
  {
    tone: 'white',
    title: 'Price it online',
    text: 'Pick the job and see the exact figure in about 30 seconds. No quote visit, no "from" prices.',
    mock: (
      <div className="jr-mock jr-mock-price">
        <span>Tap repair, this week</span>
        <strong>$134</strong>
        <em>fixed, inc GST</em>
      </div>
    ),
  },
  {
    tone: 'yellow',
    title: 'A text 20 minutes out',
    text: 'Your plumber texts their name and a live link, so you are not waiting in from 8 until 4.',
    mock: (
      <div className="jr-mock jr-mock-sms">
        <p>Hi, it is Sam from Copperline. I am 20 minutes away.</p>
        <span>9:14 am · delivered</span>
      </div>
    ),
  },
  {
    tone: 'white',
    title: 'Fixed on the first visit',
    text: 'The van carries parts for the common jobs, so most repairs are finished in one visit, not three.',
    mock: (
      <ul className="jr-mock jr-mock-list">
        {['Problem found', 'Part on the van', 'Fixed and tested'].map((x) => (
          <li key={x}>
            <i>
              <Tick />
            </i>
            {x}
          </li>
        ))}
      </ul>
    ),
  },
  {
    tone: 'navy',
    title: 'Home check, then you pay',
    text: 'We tick through the rest of the house, text you the report, and only then charge your card.',
    mock: (
      <div className="jr-mock jr-mock-report">
        <div>
          <span>Home check</span>
          <strong>25 / 25</strong>
        </div>
        <div>
          <span>Paid after the job</span>
          <strong>$134</strong>
        </div>
      </div>
    ),
  },
]

export function Flow() {
  const track = useRef(null)
  const rail = useRef(null)
  const [step, setStep] = useState(0)

  useEffect(() => {
    let raf = 0
    let x = 0
    let target = 0
    const measure = () => {
      const r = track.current.getBoundingClientRect()
      const p = clamp01(-r.top / (r.height - window.innerHeight))
      const max = Math.max(0, rail.current.scrollWidth - window.innerWidth)
      target = -p * max
      track.current.style.setProperty('--p', p.toFixed(4))
      setStep(Math.min(JOURNEY.length - 1, Math.round(p * (JOURNEY.length - 1))))
    }
    const tick = () => {
      x += (target - x) * 0.12
      if (Math.abs(target - x) < 0.05) x = target
      rail.current.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`
      raf = requestAnimationFrame(tick)
    }
    measure()
    x = target
    raf = requestAnimationFrame(tick)
    window.addEventListener('scroll', measure, { passive: true })
    window.addEventListener('resize', measure)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', measure)
      window.removeEventListener('resize', measure)
    }
  }, [])

  return (
    <section className="jr" id="how" aria-label="How a visit works">
      <div className="jr-track" ref={track}>
        <div className="jr-stage">
          <div className="wrap jr-head">
            <div>
              <Eyebrow>How a visit works</Eyebrow>
              <h2>
                From first tap to <em>fixed tap.</em>
              </h2>
            </div>
            <p className="jr-count" aria-hidden="true">
              <span>0{step + 1}</span> / 04
            </p>
          </div>

          <ol className="jr-rail" ref={rail}>
            {JOURNEY.map((j, i) => (
              <li key={j.title} className={`jr-card jr-${j.tone} ${i === step ? 'on' : ''}`}>
                <span className="jr-num">0{i + 1}</span>
                <h3>{j.title}</h3>
                <p>{j.text}</p>
                {j.mock}
              </li>
            ))}
          </ol>

          <div className="wrap">
            <div className="jr-line" aria-hidden="true">
              <span />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 7. Footer                                                           */
/* ------------------------------------------------------------------ */

export function Footer() {
  const rings = useMemo(
    () => Array.from({ length: 12 }, () => ({ left: Math.random() * 100, top: Math.random() * 60, size: 16 + Math.random() * 44, dur: 7 + Math.random() * 8, delay: Math.random() * -12 })),
    []
  )

  return (
    <>
      <section className="cta" id="footer-cta">
        <img className="cta-bg" src="/cta.jpg" alt="" loading="lazy" draggable="false" />
        <div className="cta-fade" aria-hidden="true" />
        <div className="wrap cta-inner">
  <div className="ft-top rv">
            <p className="ft-live">
              <i aria-hidden="true" /> Next slot: today, 2:30 pm
            </p>
            <h2>
              Your price is <em>30 seconds</em> away.
            </h2>
            <div className="ft-cta-btns">
              <a className="btn btn-dark" href="#price">
                See my price <Arrow />
              </a>
              <a className="btn btn-line" href="tel:0000000000">
                Call {PHONE}
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="ft">
      <div className="com-rings" aria-hidden="true">
        {rings.map((r, i) => (
          <span key={i} style={{ left: `${r.left}%`, top: `${r.top}%`, width: r.size, height: r.size, animationDuration: `${r.dur}s`, animationDelay: `${r.delay}s` }} />
        ))}
      </div>

      <div className="wrap ft-inner">
        <div className="ft-grid">
          <div className="ft-brand">
            <p className="ft-logo">
              copperline
              <small>Plumbing Co.</small>
            </p>
            <address>
              Unit 0, 00 Example Street
              <br />
              Your Suburb 0000
              <br />
              Mon to Fri 7am to 6pm, Sat 8am to 12pm
            </address>
          </div>
          <nav aria-label="Homes">
            <h3>Homes</h3>
            <a href="#price">Tap and toilet repairs</a>
            <a href="#price">Blocked drains</a>
            <a href="#hot-water">Hot water</a>
            <a href="#check">Whole-home check</a>
          </nav>
          <nav aria-label="Business">
            <h3>Business</h3>
            <a href="#commercial">Offices</a>
            <a href="#commercial">Medical and dental</a>
            <a href="#commercial">Childcare</a>
            <a href="#commercial">Strata</a>
          </nav>
          <nav aria-label="Contact">
            <h3>Contact</h3>
            <a href="tel:0000000000">{PHONE}</a>
            <a href="mailto:hello@example.com">hello@example.com</a>
            <a href="#areas">Areas we cover</a>
            <a href="#faq">Questions</a>
          </nav>
        </div>

        <p className="ft-legal">
          <span>© 2026 Copperline Plumbing Co. Licence no. 000000.</span>
          <span>Demo site. All business details are placeholders.</span>
          <a href="#top">Back to top ↑</a>
        </p>
      </div>

      <p className="ft-word" aria-hidden="true">
        copperline
      </p>
    </footer>
    </>
  )
}
