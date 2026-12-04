import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { cover, projects } from '../data/projects'

/* Two rows of real project covers drifting in opposite directions, tilted
   slightly by scroll. Hover pauses; click opens the case study. */
export default function Filmstrip() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const rotate = useTransform(scrollYProgress, [0, 1], [-4, 2])
  const shift = useTransform(scrollYProgress, [0, 1], ['4%', '-6%'])
  const rows = [projects.slice(0, 5), projects.slice(5)]

  return (
    <section ref={ref} aria-label="Project covers" className="overflow-hidden py-[clamp(56px,8vw,110px)]">
      <motion.div style={{ rotate, x: shift }} className="flex flex-col gap-4">
        {rows.map((row, r) => (
          <div key={r} className="marquee-wrap flex overflow-hidden">
            <div className="marquee flex w-max gap-4 pr-4" style={{ '--dur': r ? '55s' : '48s', animationDirection: r ? 'reverse' : 'normal' }}>
              {[...row, ...row, ...row].map((p, i) => (
                <Link key={p.slug + i} to={`/work/${p.slug}`} data-cursor="View" tabIndex={i < row.length ? 0 : -1} aria-hidden={i >= row.length}
                  className="group relative block w-[clamp(220px,26vw,360px)] shrink-0 overflow-hidden rounded-2xl">
                  <img src={cover(p.cover)} alt={i < row.length ? `${p.name}: ${p.kind}` : ''} loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]" />
                  <span className="absolute inset-x-3 bottom-3 translate-y-2 rounded-full bg-white/90 px-3 py-1.5 text-sm font-medium text-[#16181d] opacity-0 backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    {p.name} · {p.kind}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  )
}
