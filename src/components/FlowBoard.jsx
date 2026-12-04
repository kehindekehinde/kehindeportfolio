import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { cover, projects } from '../data/projects'

const STEPS = [
  { id: 'discover', t: 'Discover', d: 'Talk to 50 people before drawing one screen.', badge: '1' },
  { id: 'ideate', t: 'Ideate', d: 'Journeys and flows, argued over on a canvas.', badge: '2' },
  { id: 'design', t: 'Design', d: 'Figma, components, real copy.', badge: '3' },
  { id: 'test', t: 'Test', d: 'Prototype in hand, watch, fix.', badge: '4' },
  { id: 'ship', t: 'Ship', d: 'Build it, measure it, go again.', badge: '✓' },
]
const FRAMES = ['telwell', 'savetown', 'eventverse'].map((s) => projects.find((p) => p.slug === s))

// Positions as % of the board. Frames are Figma-style artboards showing real work.
const LAYOUT = {
  wide: {
    discover: [2.5, 8], ideate: [21, 60], design: [41, 8], test: [60, 58], ship: [79.5, 10],
    telwell: [22.4, 6], savetown: [2, 60], eventverse: [80, 58],
  },
  narrow: { discover: [3, 2], ideate: [40, 20.5], design: [3, 39], test: [40, 57.5], ship: [14, 77] },
}

export default function FlowBoard() {
  const board = useRef(null)
  const els = useRef({})
  const [pos, setPos] = useState(null)
  const [narrow, setNarrow] = useState(false)
  const [mate, setMate] = useState(0)
  const [, force] = useState(0)
  const lastTouch = useRef(0)
  const drag = useRef(null)
  const navigate = useNavigate()

  const ids = narrow ? STEPS.map((s) => s.id) : [...STEPS.map((s) => s.id), ...FRAMES.map((f) => f.slug)]

  const clamp = useCallback((id, p) => {
    const b = board.current, el = els.current[id]
    if (!b || !el) return p
    return {
      x: Math.max(8, Math.min(b.clientWidth - el.offsetWidth - 8, p.x)),
      y: Math.max(8, Math.min(b.clientHeight - el.offsetHeight - 8, p.y)),
    }
  }, [])

  const place = useCallback(() => {
    const b = board.current
    if (!b) return
    const n = b.clientWidth < 640
    setNarrow(n)
    const L = LAYOUT[n ? 'narrow' : 'wide']
    const next = {}
    Object.entries(L).forEach(([id, [x, y]]) => { next[id] = { x: (x / 100) * b.clientWidth, y: (y / 100) * b.clientHeight } })
    setPos(next)
    requestAnimationFrame(() => setPos((p) => { const c = {}; Object.keys(p).forEach((id) => (c[id] = clamp(id, p[id]))); return c }))
  }, [clamp])

  useLayoutEffect(() => {
    place()
    const ro = new ResizeObserver(() => place())
    ro.observe(board.current)
    return () => ro.disconnect()
  }, [place])

  // Re-render once node sizes are known so wires attach to real edges.
  useEffect(() => { const t = setTimeout(() => force((n) => n + 1), 60); return () => clearTimeout(t) }, [narrow])

  // Teammate cursor visits each step while the visitor is not dragging.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => { if (Date.now() - lastTouch.current > 4000) setMate((m) => (m + 1) % STEPS.length) }, 2200)
    return () => clearInterval(t)
  }, [])

  const down = (id) => (e) => {
    if (e.button !== undefined && e.button !== 0) return
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { id, ox: e.clientX - pos[id].x, oy: e.clientY - pos[id].y, sx: e.clientX, sy: e.clientY, moved: false }
    lastTouch.current = Date.now()
  }
  const move = (id) => (e) => {
    const d = drag.current
    if (!d || d.id !== id) return
    if (Math.abs(e.clientX - d.sx) + Math.abs(e.clientY - d.sy) > 4) d.moved = true
    setPos((p) => ({ ...p, [id]: clamp(id, { x: e.clientX - d.ox, y: e.clientY - d.oy }) }))
  }
  const up = (id, onClick) => () => {
    const d = drag.current
    drag.current = null
    if (d && d.id === id && !d.moved && onClick) onClick()
  }
  const key = (id) => (e) => {
    const m = { ArrowLeft: [-16, 0], ArrowRight: [16, 0], ArrowUp: [0, -16], ArrowDown: [0, 16] }[e.key]
    if (!m) return
    e.preventDefault()
    lastTouch.current = Date.now()
    setPos((p) => ({ ...p, [id]: clamp(id, { x: p[id].x + m[0], y: p[id].y + m[1] }) }))
  }

  const wire = (a, b) => {
    const A = pos[a], B = pos[b], ea = els.current[a], eb = els.current[b]
    if (!A || !B || !ea || !eb) return null
    const aw = ea.offsetWidth, ah = ea.offsetHeight, bw = eb.offsetWidth, bh = eb.offsetHeight
    let x1, y1, x2, y2, h = true
    if (B.x > A.x + aw + 24) [x1, y1, x2, y2] = [A.x + aw, A.y + ah / 2, B.x, B.y + bh / 2]
    else if (B.x + bw < A.x - 24) [x1, y1, x2, y2] = [A.x, A.y + ah / 2, B.x + bw, B.y + bh / 2]
    else { h = false; [x1, y1, x2, y2] = B.y > A.y ? [A.x + aw / 2, A.y + ah, B.x + bw / 2, B.y] : [A.x + aw / 2, A.y, B.x + bw / 2, B.y + bh] }
    let d
    if (h) { const dx = Math.max(40, Math.abs(x2 - x1) * 0.5) * Math.sign(x2 - x1 || 1); d = `M${x1} ${y1} C${x1 + dx} ${y1} ${x2 - dx} ${y2} ${x2} ${y2}` }
    else { const dy = Math.max(30, Math.abs(y2 - y1) * 0.5) * Math.sign(y2 - y1 || 1); d = `M${x1} ${y1} C${x1} ${y1 + dy} ${x2} ${y2 - dy} ${x2} ${y2}` }
    return { d, x1, y1, x2, y2 }
  }

  const mateStep = STEPS[mate].id
  const mp = pos?.[mateStep], me = els.current[mateStep]

  return (
    <div ref={board} aria-label="Interactive flow of Kenny's design process. Drag the cards to rearrange; frames open case studies."
      className="dotgrid relative h-[820px] overflow-hidden rounded-[22px] border border-line bg-panel sm:h-[clamp(480px,50vw,620px)] sm:rounded-[28px]">
      {/* frames */}
      {!narrow && FRAMES.map((p, i) => (
        <motion.div key={p.slug} ref={(el) => (els.current[p.slug] = el)} tabIndex={0} role="button"
          aria-label={`${p.name} frame. Press Enter to open the case study, arrow keys to move.`}
          data-cursor="Drag"
          onKeyDown={(e) => { if (e.key === 'Enter') navigate('/work/' + p.slug); else key(p.slug)(e) }}
          onPointerDown={down(p.slug)} onPointerMove={move(p.slug)} onPointerUp={up(p.slug, () => navigate('/work/' + p.slug))} onPointerCancel={up(p.slug)}
          className="absolute left-0 top-0 z-[1] w-[clamp(150px,14vw,190px)] cursor-grab touch-none select-none active:cursor-grabbing"
          style={{ x: pos?.[p.slug]?.x ?? 0, y: pos?.[p.slug]?.y ?? 0 }}
          initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: pos ? 1 : 0, scale: 1 }}
          transition={{ opacity: { delay: 0.9 + i * 0.12, duration: 0.6 }, scale: { delay: 0.9 + i * 0.12, duration: 0.6 } }}
          whileHover={{ rotate: i % 2 ? 1.5 : -1.5 }}>
          <p className="mb-1.5 flex items-center gap-1.5 text-[12.5px] text-mute">
            <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M3 1v10M9 1v10M1 3h10M1 9h10" /></svg>
            {p.name} / Cover
          </p>
          <div className="overflow-hidden rounded-xl shadow-[0_18px_40px_-22px_rgb(20_24_40/.55)] ring-1 ring-line">
            <img src={cover(p.cover)} alt={`${p.name} cover`} draggable="false" className="aspect-[4/3] w-full object-cover" />
          </div>
        </motion.div>
      ))}

      <svg className="pointer-events-none absolute inset-0 z-[2] h-full w-full" aria-hidden>
        {pos && STEPS.slice(0, -1).map((s, i) => {
          const w = wire(s.id, STEPS[i + 1].id)
          if (!w) return null
          return (
            <g key={s.id}>
              <path d={w.d} fill="none" stroke="rgb(var(--signal))" strokeOpacity=".16" strokeWidth="6" strokeLinecap="round" />
              <motion.path d={w.d} fill="none" stroke="rgb(var(--signal))" strokeWidth="1.6" strokeLinecap="round"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.2, delay: 0.5 + i * 0.18, ease: [0.2, 0.8, 0.2, 1] }} />
              <path d={w.d} fill="none" stroke="rgb(var(--signal))" strokeWidth="1.6" className="wire-flow" opacity=".9" />
              <circle cx={w.x1} cy={w.y1} r="4.5" fill="rgb(var(--card))" stroke="rgb(var(--signal))" strokeWidth="2" />
              <circle cx={w.x2} cy={w.y2} r="4.5" fill="rgb(var(--card))" stroke="rgb(var(--signal))" strokeWidth="2" />
            </g>
          )
        })}
      </svg>

      {STEPS.map((s, i) => {
        const ship = s.id === 'ship'
        const visited = mateStep === s.id
        return (
          <motion.div key={s.id} ref={(el) => (els.current[s.id] = el)} tabIndex={0}
            aria-label={`${s.t}: ${s.d} Use arrow keys to move.`} data-cursor="Drag"
            onKeyDown={key(s.id)} onPointerDown={down(s.id)} onPointerMove={move(s.id)} onPointerUp={up(s.id)} onPointerCancel={up(s.id)}
            className={`absolute left-0 top-0 z-[3] w-[min(190px,62vw)] cursor-grab touch-none select-none rounded-2xl border p-4 shadow-[0_12px_30px_-18px_rgb(20_24_40/.4)] transition-colors active:cursor-grabbing sm:w-[clamp(160px,16vw,205px)] ${ship ? 'border-signal bg-signal text-white' : 'bg-card hover:border-signal'} ${visited && !ship ? 'border-mate' : !ship ? 'border-line' : ''}`}
            style={{ x: pos?.[s.id]?.x ?? 0, y: pos?.[s.id]?.y ?? 0 }}
            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: pos ? 1 : 0, scale: 1 }}
            whileTap={{ scale: 1.04, boxShadow: '0 0 0 4px rgb(var(--tint)), 0 30px 50px -24px rgb(20 24 40 / .45)' }}
            transition={{ opacity: { delay: 0.2 + i * 0.11, duration: 0.6 }, scale: { delay: 0.2 + i * 0.11, duration: 0.6 } }}>
            <small className={`flex items-center gap-2 text-[13px] ${ship ? 'text-white/80' : 'text-mute'}`}>
              <i className={`grid h-[18px] w-[18px] place-items-center rounded-md text-[11px] font-bold not-italic ${ship ? 'bg-white/15 text-white' : 'bg-tint text-signal'}`}>{s.badge}</i>
              {ship ? 'Done' : `Step ${i + 1}`}
            </small>
            <h3 className="mb-1 mt-2 text-[19px] tracking-[-.02em]">{s.t}</h3>
            <p className={`text-[13.5px] leading-snug ${ship ? 'text-white/80' : 'text-mute'}`}>{s.d}</p>
          </motion.div>
        )
      })}

      {mp && me && (
        <motion.div aria-hidden className="pointer-events-none absolute left-0 top-0 z-[4]"
          initial={false} animate={{ x: mp.x + me.offsetWidth * 0.62, y: mp.y + me.offsetHeight * 0.72 }}
          transition={{ duration: 1.4, ease: [0.2, 0.8, 0.2, 1] }}>
          <svg viewBox="0 0 18 18" className="block h-[18px] w-[18px]"><path d="M2 1.5 15 8 9 9.5 6.5 15.5Z" fill="#ff5b8a" stroke="#fff" strokeWidth="1.2" /></svg>
          <span className="ml-3.5 mt-0.5 inline-block whitespace-nowrap rounded-[7px_7px_7px_2px] bg-mate px-2 py-0.5 text-xs font-semibold text-white">Kenny</span>
        </motion.div>
      )}

      <div className="absolute bottom-4 left-4 right-4 z-[5] flex justify-between gap-3 text-[13px] text-mute sm:right-auto">
        <span className="rounded-full border border-line bg-card px-3 py-1.5">✥ Drag the cards. The flow follows.</span>
      </div>
      <span className="absolute bottom-4 right-4 z-[5] hidden rounded-full border border-line bg-card px-3 py-1.5 text-[13px] text-mute sm:block">Frame: How I work · 100%</span>
    </div>
  )
}
