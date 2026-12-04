import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, LayoutGroup, motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { categories, cover, projects } from '../data/projects'
import { ArrowUpRight, Reveal } from './bits'

// 12-column bento rhythm: wide, narrow, narrow, wide, full …
const SPANS = ['md:col-span-7', 'md:col-span-5', 'md:col-span-5', 'md:col-span-7']

function Card({ p, i, span }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])
  const rx = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 })
  const ry = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 })

  return (
    <motion.article ref={ref} layout
      initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1], delay: Math.min(i, 4) * 0.05 }}
      className={`col-span-12 ${span}`} style={{ perspective: 1200 }}>
      <Link to={`/work/${p.slug}`} data-cursor="View" className="group block"
        onPointerMove={(e) => {
          if (e.pointerType !== 'mouse') return
          const r = e.currentTarget.getBoundingClientRect()
          ry.set(((e.clientX - r.left) / r.width - 0.5) * 6)
          rx.set(-((e.clientY - r.top) / r.height - 0.5) * 6)
        }}
        onPointerLeave={() => { rx.set(0); ry.set(0) }}>
        <motion.div style={{ rotateX: rx, rotateY: ry, backgroundColor: p.accent }}
          className="relative overflow-hidden rounded-[22px] [transform-style:preserve-3d]">
          <div className={`${span.includes('12') ? 'aspect-[21/9]' : span.includes('7') ? 'aspect-[16/11]' : 'aspect-[5/5]'} overflow-hidden`}>
            <motion.img src={cover(p.cover)} alt={`${p.name}: ${p.kind}`} loading="lazy" style={{ y, scale: 1.14 }}
              className="h-full w-full object-cover transition-[filter] duration-700 group-hover:brightness-[1.04]" />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-black/0 to-black/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[13px] font-medium text-[#16181d] backdrop-blur">{p.category}</span>
          {p.stat && (
            <span className="absolute right-4 top-4 rounded-full bg-signal px-3 py-1 text-[13px] font-semibold text-white">{p.stat.value} {p.stat.label.split(' ')[0]}</span>
          )}
        </motion.div>
        <div className="mt-4 flex items-start justify-between gap-4 px-1">
          <div>
            <h3 className="text-[clamp(22px,2.4vw,30px)] tracking-[-.03em]">{p.name}</h3>
            <p className="mt-1 text-[15px] text-mute">{p.kind}{p.year ? ` · ${p.year}` : ''}</p>
          </div>
          <span className="mt-1 grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line transition-all duration-500 group-hover:rotate-45 group-hover:border-signal group-hover:bg-signal group-hover:text-white">
            <ArrowUpRight />
          </span>
        </div>
      </Link>
    </motion.article>
  )
}

export default function WorkGrid() {
  const [cat, setCat] = useState('All')
  const list = projects.filter((p) => cat === 'All' || p.category === cat)

  return (
    <section id="work" className="py-[clamp(64px,9vw,128px)]">
      <div className="wrap">
        <Reveal className="mb-[clamp(28px,4vw,48px)] flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="text-[clamp(34px,4.6vw,56px)]">Selected work</h2>
            <p className="mt-3 max-w-[46ch] text-mute">Ten projects across food, fintech, health, commerce and events. Open any of them for the full case study.</p>
          </div>
          <LayoutGroup id="filters">
            <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-1.5">
              {categories.map((c) => {
                const n = c === 'All' ? projects.length : projects.filter((p) => p.category === c).length
                const on = c === cat
                return (
                  <button key={c} aria-pressed={on} onClick={() => setCat(c)} className={`chip relative ${on ? 'border-ink text-canvas' : 'hover:text-ink'}`}>
                    {on && <motion.span layoutId="chipbg" className="absolute inset-0 rounded-full bg-ink" transition={{ type: 'spring', stiffness: 450, damping: 35 }} />}
                    <span className="relative">{c}<sup className="ml-0.5 text-[11px] opacity-70">{n}</sup></span>
                  </button>
                )
              })}
            </div>
          </LayoutGroup>
        </Reveal>

        <motion.div layout className="grid grid-cols-12 gap-x-5 gap-y-12">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => {
              const span = list.length === 1 ? 'md:col-span-12' : i === list.length - 1 && list.length % 2 === 1 ? 'md:col-span-12' : SPANS[i % 4]
              return <Card key={p.slug} p={p} i={i} span={span} />
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
