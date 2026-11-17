import { useEffect, useRef, useState } from 'react'

// "Dirty glass" preloader, matched to the reference reel:
// a grime film (with soap bubbles on it) covers the page and a T-shaped
// squeegee wipes it off in six continuous strokes with crisp edges:
//   1. straight down the left column
//   2. a windscreen-wiper arc pivoting on the left edge
//   3. left to right across the top band
//   4. right to left through the upper middle
//   5. left to right through the lower middle
//   6. right to left along the bottom
// The badge counts 0 to 100 linearly over the whole wipe.

const WIPE_MS = 2150
const BLADE = 0.42 // blade length as a fraction of viewport height
const BOUNDS = [0, 0.14, 0.25, 0.39, 0.64, 0.8, 1]

const lerp = (a, b, t) => a + (b - a) * t
const sineInOut = (t) => 0.5 - Math.cos(Math.PI * t) / 2
const sineOut = (t) => Math.sin((Math.PI * t) / 2)
const smooth = (t) => t * t * (3 - 2 * t)
const rad = (d) => (d * Math.PI) / 180

// Each stroke returns the blade centre and the travel heading (radians,
// screen coords). The blade is always perpendicular to the heading and the
// handle trails behind.
const STROKES = [
  (t, W, H) => ({ x: 0.21 * H, y: lerp(-0.14 * H, 1.06 * H, sineInOut(t)), h: Math.PI / 2 }),
  (t, W, H) => {
    const th = rad(lerp(75, -90, sineInOut(t)))
    return {
      x: 0.52 * H * Math.cos(th),
      y: 0.52 * H + 0.52 * H * Math.sin(th),
      h: Math.atan2(-Math.cos(th), Math.sin(th)),
    }
  },
  (t, W, H) => ({ x: lerp(0.3 * H, W + 0.16 * H, sineOut(t)), y: 0.21 * H, h: 0 }),
  (t, W, H) => ({ x: lerp(W + 0.16 * H, -0.16 * H, sineInOut(t)), y: 0.4 * H, h: Math.PI }),
  (t, W, H) => ({ x: lerp(-0.16 * H, W + 0.16 * H, sineInOut(t)), y: 0.6 * H, h: 0 }),
  (t, W, H) => ({ x: lerp(W + 0.16 * H, -0.16 * H, sineInOut(t)), y: 0.82 * H, h: Math.PI }),
]

function pose(p, W, H) {
  let i = 0
  while (i < STROKES.length - 1 && p > BOUNDS[i + 1]) i++
  const raw = Math.min(Math.max((p - BOUNDS[i]) / (BOUNDS[i + 1] - BOUNDS[i]), 0), 1)
  return { i, raw, ...STROKES[i](raw, W, H) }
}

const lerpAngle = (a, b, t) => {
  let d = (b - a) % (Math.PI * 2)
  if (d > Math.PI) d -= Math.PI * 2
  if (d < -Math.PI) d += Math.PI * 2
  return a + d * t
}

function paintGrime(ctx, W, H) {
  const u = H / 800

  // concrete-like base film
  ctx.fillStyle = 'rgba(150, 141, 133, 0.9)'
  ctx.fillRect(0, 0, W, H)

  // mottling, light and dark
  for (let i = 0; i < 70; i++) {
    const x = Math.random() * W
    const y = Math.random() * H
    const r = (60 + Math.random() * 220) * u
    const dark = Math.random() > 0.45
    const g = ctx.createRadialGradient(x, y, 0, x, y, r)
    g.addColorStop(0, dark ? 'rgba(96, 84, 74, 0.2)' : 'rgba(205, 198, 190, 0.16)')
    g.addColorStop(1, dark ? 'rgba(96, 84, 74, 0)' : 'rgba(205, 198, 190, 0)')
    ctx.fillStyle = g
    ctx.fillRect(x - r, y - r, r * 2, r * 2)
  }

  // fine grit
  for (let i = 0; i < 3200; i++) {
    const x = Math.random() * W
    const y = Math.random() * H
    ctx.fillStyle = Math.random() > 0.4 ? 'rgba(70, 60, 52, 0.22)' : 'rgba(255, 255, 255, 0.12)'
    ctx.fillRect(x, y, 1 + Math.random() * 1.6 * u, 1 + Math.random() * 1.6 * u)
  }

  // thin dark drip lines that end in a drop
  ctx.lineCap = 'round'
  for (let i = 0; i < 44; i++) {
    const x = Math.random() * W
    const y0 = Math.random() * H * 0.7
    const len = H * (0.08 + Math.random() * 0.4)
    const w = (1.2 + Math.random() * 1.6) * u
    const g = ctx.createLinearGradient(0, y0, 0, y0 + len)
    g.addColorStop(0, 'rgba(72, 56, 44, 0)')
    g.addColorStop(0.25, 'rgba(72, 56, 44, 0.5)')
    g.addColorStop(1, 'rgba(60, 46, 36, 0.7)')
    ctx.strokeStyle = g
    ctx.lineWidth = w
    ctx.beginPath()
    ctx.moveTo(x, y0)
    ctx.lineTo(x + (Math.random() - 0.5) * 4 * u, y0 + len)
    ctx.stroke()
    ctx.fillStyle = 'rgba(60, 46, 36, 0.6)'
    ctx.beginPath()
    ctx.arc(x, y0 + len, w * 1.5, 0, Math.PI * 2)
    ctx.fill()
  }

  // soap bubbles sit on the film and are wiped off with it
  const ring = (x, y, r, a) => {
    ctx.strokeStyle = `rgba(255, 255, 255, ${a})`
    ctx.lineWidth = Math.max(1, 1.3 * u)
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.stroke()
    ctx.fillStyle = 'rgba(255, 255, 255, 0.07)'
    ctx.fill()
  }
  for (let i = 0; i < 300; i++) {
    const x = Math.random() * W
    const y = H * (0.4 + 0.62 * Math.pow(Math.random(), 0.75))
    ring(x, y, (3 + Math.random() * 7.5) * u, 0.55 + Math.random() * 0.3)
  }
  for (let i = 0; i < 70; i++) {
    ring(Math.random() * W, Math.random() * H * 0.45, (2.5 + Math.random() * 5) * u, 0.3 + Math.random() * 0.25)
  }
}

export default function Preloader({ onDone }) {
  const canvasRef = useRef(null)
  const toolRef = useRef(null)
  const [pct, setPct] = useState(0)
  const [phase, setPhase] = useState('wipe') // wipe -> done -> out -> gone

  useEffect(() => {
    document.documentElement.classList.add('is-loading')
    const timers = []
    let raf = 0

    const finish = () => {
      setPct(100)
      setPhase('done')
      document.documentElement.classList.remove('is-loading')
      timers.push(setTimeout(() => setPhase('out'), 160))
      timers.push(setTimeout(() => onDone && onDone(), 320))
      timers.push(setTimeout(() => setPhase('gone'), 900))
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      timers.push(setTimeout(finish, 300))
      return () => timers.forEach(clearTimeout)
    }

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    const W = window.innerWidth
    const H = window.innerHeight
    canvas.width = Math.round(W * dpr)
    canvas.height = Math.round(H * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    paintGrime(ctx, W, H)

    const L = BLADE * H
    const half = L / 2
    const tool = toolRef.current
    tool.style.height = `${L}px`
    tool.style.width = `${L * (300 / 420)}px`

    const ends = (s) => {
      const dx = -Math.sin(s.h) * half
      const dy = Math.cos(s.h) * half
      return [s.x - dx, s.y - dy, s.x + dx, s.y + dy]
    }

    // Wipe the film between two progress values, in small steps so the arc
    // stays round and no stroke can be skipped.
    const wipe = (p0, p1) => {
      const steps = Math.max(2, Math.ceil((p1 - p0) / 0.004))
      ctx.globalCompositeOperation = 'destination-out'
      ctx.fillStyle = '#000'
      let a = pose(p0, W, H)
      for (let k = 1; k <= steps; k++) {
        const b = pose(lerp(p0, p1, k / steps), W, H)
        if (a.i === b.i) {
          const ea = ends(a)
          const eb = ends(b)
          ctx.beginPath()
          ctx.moveTo(ea[0], ea[1])
          ctx.lineTo(ea[2], ea[3])
          ctx.lineTo(eb[2], eb[3])
          ctx.lineTo(eb[0], eb[1])
          ctx.closePath()
          ctx.fill()
        }
        a = b
      }
      ctx.globalCompositeOperation = 'source-over'
    }

    let last = 0
    let elapsed = 0
    let prevP = 0
    const frame = (now) => {
      // a stall pauses the wipe for at most 120ms of catch-up per frame
      if (last) elapsed += Math.min(now - last, 120)
      last = now
      const p = Math.min(elapsed / WIPE_MS, 1)

      if (p > prevP) wipe(prevP, p)
      prevP = p

      // Draw the squeegee. Ease from the previous stroke's end pose so the
      // turn between strokes is a quick swing, not a jump.
      const s = pose(p, W, H)
      let x = s.x
      let y = s.y
      let h = s.h
      if (s.i > 0 && s.raw < 0.16) {
        const e = STROKES[s.i - 1](1, W, H)
        const k = smooth(s.raw / 0.16)
        x = lerp(e.x, s.x, k)
        y = lerp(e.y, s.y, k)
        h = lerpAngle(e.h, s.h, k)
      }
      const deg = (h * 180) / Math.PI
      tool.style.transform = `translate(${x}px, ${y}px) rotate(${deg}deg) translate(-97.3%, -50%)`
      tool.style.opacity = '1'

      setPct(Math.round(p * 100))
      if (p < 1) raf = requestAnimationFrame(frame)
      else finish()
    }
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      timers.forEach(clearTimeout)
      document.documentElement.classList.remove('is-loading')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (phase === 'gone') return null

  const ring = 2 * Math.PI * 34

  return (
    <div className={`pl pl-${phase}`} aria-hidden="true">
      <canvas ref={canvasRef} className="pl-grime" />

      {/* drawn for travel to the right: blade on the right, handle trailing */}
      <div ref={toolRef} className="pl-tool">
        <svg viewBox="0 0 300 420" preserveAspectRatio="none">
          <defs>
            <linearGradient id="plBlade" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#E9B40C" />
              <stop offset="0.35" stopColor="#FFDC4A" />
              <stop offset="1" stopColor="#F2BE12" />
            </linearGradient>
            <linearGradient id="plGrip" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#3a3a44" />
              <stop offset="0.5" stopColor="#1b1b22" />
              <stop offset="1" stopColor="#0f0f14" />
            </linearGradient>
            <linearGradient id="plBand" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#FFE36A" />
              <stop offset="1" stopColor="#E3A90A" />
            </linearGradient>
          </defs>
          {/* striped grip */}
          <rect x="52" y="194" width="170" height="32" rx="16" fill="url(#plGrip)" />
          <rect x="84" y="194" width="15" height="32" fill="url(#plBand)" />
          <rect x="114" y="194" width="15" height="32" fill="url(#plBand)" />
          <rect x="144" y="194" width="15" height="32" fill="url(#plBand)" />
          {/* neck */}
          <rect x="206" y="184" width="50" height="52" rx="9" fill="#20202a" />
          {/* blade bar and rubber edge */}
          <rect x="248" y="0" width="38" height="420" rx="7" fill="url(#plBlade)" />
          <rect x="255" y="8" width="6" height="404" rx="3" fill="rgba(255,255,255,0.45)" />
          <rect x="284" y="3" width="13" height="414" rx="3" fill="#17171d" />
        </svg>
      </div>

      <div className="pl-badge">
        <svg viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="38.6" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="0.8" />
          <circle cx="40" cy="40" r="34" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="2.6" />
          <circle
            cx="40"
            cy="40"
            r="34"
            fill="none"
            stroke="#FFCE2E"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeDasharray={ring}
            strokeDashoffset={ring * (1 - pct / 100)}
            transform="rotate(-90 40 40)"
          />
        </svg>
        <div className="pl-badge-text">
          <strong>{pct}%</strong>
          <span>Loading</span>
        </div>
      </div>
    </div>
  )
}
