import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { contact, cover, jobs, projects, skills, steps, tools } from '../data/projects'
import { Arrow, ArrowUpRight, Magnetic, Reveal } from './bits'
import { useUI } from '../ui'

const ease = [0.2, 0.8, 0.2, 1]

export function Marquee() {
  const words = ['User research', 'Flows & journeys', 'Interaction design', 'Design systems', 'Prototyping', 'Usability testing', 'Front-end build']
  return (
    <div aria-hidden className="marquee-wrap overflow-hidden border-y border-line py-[18px]">
      <ul className="marquee flex w-max gap-14 text-[clamp(20px,2.4vw,30px)] font-medium tracking-[-.02em]" style={{ '--dur': '40s' }}>
        {[...words, ...words].map((w, i) => (
          <li key={i} className="flex items-center gap-14 whitespace-nowrap">
            {w}<span className="h-2.5 w-2.5 rotate-45 rounded-[3px] bg-signal" />
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Process() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] })
  const fill = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  return (
    <section id="process" className="pb-[clamp(64px,9vw,128px)]">
      <div className="wrap">
        <Reveal className="mb-[clamp(28px,4vw,48px)] flex flex-wrap items-end justify-between gap-6">
          <h2 className="text-[clamp(34px,4.6vw,56px)]">How a project moves</h2>
          <p className="max-w-[46ch] text-mute">The same four stages you can drag around at the top of the page, in the order I run them.</p>
        </Reveal>
        <div ref={ref} className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          <div className="absolute inset-x-0 top-0 h-px bg-line" />
          <motion.div className="absolute left-0 top-0 h-[2px] bg-signal" style={{ width: fill }} />
          {steps.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.08} className={`relative pt-7 pb-2 lg:pr-6 ${i ? 'lg:border-l lg:border-line lg:pl-6' : ''} ${i % 2 ? 'sm:border-l sm:border-line sm:pl-6 lg:pl-6' : ''}`}>
              <span className="text-sm font-semibold text-signal">Stage {i + 1}</span>
              <h3 className="mb-2.5 mt-2.5 text-2xl">{t}</h3>
              <p className="text-[15.5px] text-mute">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Experience() {
  const [open, setOpen] = useState(0)
  return (
    <section id="experience" className="pb-[clamp(64px,9vw,128px)]">
      <div className="wrap">
        <Reveal className="mb-[clamp(28px,4vw,48px)] flex flex-wrap items-end justify-between gap-6">
          <h2 className="text-[clamp(34px,4.6vw,56px)]">Experience</h2>
          <p className="max-w-[46ch] text-mute">Remote and hybrid roles across Nigeria’s fintech, food and edtech scene. Open a role for the details.</p>
        </Reveal>
        <Reveal className="border-t border-line">
          {jobs.map((j, i) => {
            const on = open === i
            const p = j.slug && projects.find((x) => x.slug === j.slug)
            return (
              <div key={j.company} className="border-b border-line">
                <button aria-expanded={on} onClick={() => setOpen(on ? -1 : i)}
                  className="grid w-full grid-cols-[minmax(0,1fr)_28px] items-center gap-x-5 gap-y-1 px-1 py-6 text-left md:grid-cols-[150px_minmax(0,1fr)_minmax(0,1fr)_28px]">
                  <span className="whitespace-nowrap text-[14.5px] tabular-nums text-mute">{j.years}</span>
                  <h3 className="col-start-1 text-[clamp(20px,2.2vw,26px)] tracking-[-.025em] md:col-start-auto">
                    {j.company}
                    <span className="ml-2 inline-block rounded-full bg-tint px-2.5 py-0.5 align-middle text-[13px] font-medium tracking-normal text-signal">{j.mode}</span>
                  </h3>
                  <span className="col-start-1 text-mute md:col-start-auto">{j.role}</span>
                  <span className="relative col-start-2 row-span-3 row-start-1 h-7 w-7 md:col-start-auto md:row-span-1 md:row-start-auto">
                    <span className="absolute inset-x-1.5 top-[13px] h-0.5 rounded bg-ink" />
                    <motion.span animate={{ rotate: on ? 0 : 90 }} transition={{ duration: 0.4, ease }} className="absolute inset-x-1.5 top-[13px] h-0.5 rounded bg-ink" />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease }} className="overflow-hidden">
                      <div className="flex flex-wrap items-start gap-6 px-1 pb-7 md:pl-[170px]">
                        <p className="max-w-[62ch] flex-1 text-mute">{j.body}</p>
                        {p && (
                          <Link to={`/work/${p.slug}`} data-cursor="Open" className="group flex items-center gap-3 rounded-2xl border border-line p-2 pr-4 transition-colors hover:border-signal">
                            <img src={cover(p.cover)} alt="" className="h-12 w-16 rounded-lg object-cover" />
                            <span className="text-sm font-medium">See {p.name}</span>
                            <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                          </Link>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </Reveal>
      </div>
    </section>
  )
}

export function Skills() {
  return (
    <section id="skills" className="pb-[clamp(64px,9vw,128px)]">
      <div className="wrap">
        <Reveal><h2 className="mb-[clamp(28px,4vw,48px)] text-[clamp(34px,4.6vw,56px)]">What I bring to a team</h2></Reveal>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map(([t, d], i) => (
            <Reveal key={t} delay={(i % 3) * 0.06}>
              <div className="group relative h-full overflow-hidden rounded-[20px] border border-line bg-card p-6"
                onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--mx', e.clientX - r.left + 'px'); e.currentTarget.style.setProperty('--my', e.clientY - r.top + 'px') }}>
                <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{ background: 'radial-gradient(240px circle at var(--mx,50%) var(--my,50%), rgb(var(--tint)), transparent 70%)' }} />
                <h3 className="relative mb-1.5 text-xl tracking-[-.02em]">{t}</h3>
                <p className="relative text-[15px] text-mute">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-7 flex flex-wrap gap-2">
          {tools.map((t) => (
            <motion.span key={t} whileHover={{ y: -3 }} className="rounded-full border border-line px-3.5 py-1.5 text-[14.5px]">{t}</motion.span>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

function LagosClock() {
  const [t, setT] = useState('')
  useEffect(() => {
    const f = () => { try { setT(new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Lagos', hour: '2-digit', minute: '2-digit' }).format(new Date())) } catch { /* ignore */ } }
    f(); const id = setInterval(f, 30000); return () => clearInterval(id)
  }, [])
  return <span className="tabular-nums">{t}</span>
}
export { LagosClock }

export function Contact() {
  const { copyEmail } = useUI()
  const [copied, setCopied] = useState(false)
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 30%'] })
  const radius = useTransform(scrollYProgress, [0, 1], [64, 32])
  const inset = useTransform(scrollYProgress, [0, 1], ['4vw', '1.2vw'])
  const strip = projects.slice(0, 6)

  return (
    <motion.section ref={ref} id="contact" style={{ borderRadius: radius, marginInline: inset }}
      className="relative overflow-hidden bg-ink py-[clamp(56px,8vw,110px)] text-canvas">
      <div aria-hidden className="pointer-events-none absolute -right-10 top-6 hidden w-[33%] rotate-6 grid-cols-2 gap-3 opacity-90 lg:grid">
        {strip.map((p, i) => (
          <motion.img key={p.slug} src={cover(p.cover)} alt="" loading="lazy"
            initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.8, ease }}
            className={`aspect-[4/3] w-full rounded-xl object-cover ${i % 2 ? 'translate-y-10' : ''}`} />
        ))}
      </div>
      <div className="wrap relative">
        <Reveal><p className="text-canvas/60">Have a product that needs a clearer flow?</p></Reveal>
        <Reveal delay={0.05}><h2 className="mt-3 max-w-[12ch] text-[clamp(40px,7vw,96px)] tracking-tightest">Let’s design the next one together.</h2></Reveal>
        <Reveal delay={0.1}>
          <Magnetic strength={0.15}>
            <button onClick={async () => { if (await copyEmail()) { setCopied(true); setTimeout(() => setCopied(false), 2000) } }}
              className="mt-9 inline-flex flex-wrap items-center gap-3.5 border-b-2 border-canvas/30 pb-1.5 text-left text-[clamp(20px,3vw,36px)] font-medium tracking-[-.03em] transition-colors hover:border-canvas [overflow-wrap:anywhere]">
              {contact.email}
              <span className="relative inline-grid h-8 min-w-[76px] place-items-center overflow-hidden rounded-full border border-canvas/30 px-3 text-sm font-normal tracking-normal">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span key={copied ? 'y' : 'n'} initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -14, opacity: 0 }} transition={{ duration: 0.2 }}>
                    {copied ? 'Copied' : 'Copy'}
                  </motion.span>
                </AnimatePresence>
              </span>
            </button>
          </Magnetic>
        </Reveal>
        <div className="mt-[clamp(48px,6vw,80px)] grid grid-cols-2 gap-6 border-t border-canvas/15 pt-7 md:grid-cols-4">
          {[
            ['Phone', contact.phone, contact.phoneHref],
            ['LinkedIn', 'kehinde-kehinde', contact.linkedin],
            ['Behance', 'kehindekehinde', contact.behance],
            ['Résumé', 'Download PDF', contact.cv],
          ].map(([k, v, h]) => (
            <div key={k}>
              <span className="mb-1 block text-[13px] text-canvas/55">{k}</span>
              <a href={h} className="group inline-flex items-center gap-1.5 font-medium">
                <span className="bg-gradient-to-r from-current to-current bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">{v}</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}

export function Footer() {
  const { scrollTo } = useUI()
  return (
    <footer className="py-8 text-sm text-mute">
      <div className="wrap flex flex-wrap justify-between gap-4">
        <span>© {new Date().getFullYear()} Kehinde Kehinde. Designed and built in Lagos.</span>
        <button onClick={() => scrollTo(0)} className="hover:text-ink">Back to top ↑</button>
      </div>
    </footer>
  )
}
