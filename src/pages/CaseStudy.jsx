import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { cover, imageSrc, projects } from '../data/projects'
import { Arrow, ArrowUpRight, Img, Magnetic, Page, Reveal, RiseText } from '../components/bits'
import { Footer } from '../components/Sections'
import NotFound from './NotFound'
import { useUI } from '../ui'

const ease = [0.2, 0.8, 0.2, 1]

function Lightbox({ images, index, setIndex, name }) {
  const { lock } = useUI()
  const open = index !== null
  useEffect(() => {
    lock(open)
    if (!open) return
    const k = (e) => {
      if (e.key === 'Escape') setIndex(null)
      if (e.key === 'ArrowRight') setIndex((i) => (i + 1) % images.length)
      if (e.key === 'ArrowLeft') setIndex((i) => (i - 1 + images.length) % images.length)
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [open, images.length, setIndex, lock])

  return (
    <AnimatePresence>
      {open && (
        <motion.div role="dialog" aria-modal="true" aria-label={`${name} image ${index + 1} of ${images.length}`}
          className="fixed inset-0 z-[85] flex flex-col bg-[rgb(10_11_15/.94)] text-white backdrop-blur"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="flex items-center justify-between px-5 py-4 text-sm">
            <span className="tabular-nums text-white/70">{name} · {index + 1} / {images.length}</span>
            <button onClick={() => setIndex(null)} autoFocus className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-xl hover:bg-white/20" aria-label="Close">×</button>
          </div>
          <div className="relative flex-1 overflow-auto px-4 pb-6" data-lenis-prevent onClick={(e) => e.target === e.currentTarget && setIndex(null)}>
            <AnimatePresence mode="wait">
              <motion.img key={index} src={imageSrc(images[index])} alt={`${name} screen ${index + 1}`}
                initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} transition={{ duration: 0.35, ease }}
                className="mx-auto max-w-[min(1200px,100%)] rounded-xl" />
            </AnimatePresence>
          </div>
          {images.length > 1 && (
            <div className="pointer-events-none fixed inset-y-0 left-0 right-0 flex items-center justify-between px-3">
              <button aria-label="Previous image" onClick={() => setIndex((i) => (i - 1 + images.length) % images.length)} className="pointer-events-auto grid h-12 w-12 place-items-center rounded-full bg-white/10 hover:bg-white/20"><Arrow className="h-5 w-5 rotate-180" /></button>
              <button aria-label="Next image" onClick={() => setIndex((i) => (i + 1) % images.length)} className="pointer-events-auto grid h-12 w-12 place-items-center rounded-full bg-white/10 hover:bg-white/20"><Arrow className="h-5 w-5" /></button>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* Long case-study boards: the page scroll pans down the board inside a
   fixed window, like scrolling a Figma frame. */
function TallBoard({ img, i, p, onOpen }) {
  const ref = useRef(null)
  const frame = useRef(null)
  const pic = useRef(null)
  const [travel, setTravel] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 88px', 'end end'] })
  const y = useTransform(scrollYProgress, (v) => -v * travel)
  const pct = useTransform(scrollYProgress, (v) => `${Math.round(v * 100)}%`)
  const measure = () => { if (frame.current && pic.current) setTravel(Math.max(0, pic.current.offsetHeight - frame.current.clientHeight)) }
  useEffect(() => { measure(); window.addEventListener('resize', measure); return () => window.removeEventListener('resize', measure) }, [])
  const { scrollTo } = useUI()
  // The page scrolls a little under half the board's length, so it reads at a calm pace.
  return (
    <div ref={ref} style={{ height: `calc(100vh + ${Math.round(travel * 0.45)}px)` }} className="relative">
      <div ref={frame} className="sticky top-[88px] h-[calc(100vh-120px)] overflow-hidden rounded-[22px] border border-line" style={{ backgroundColor: p.accent + '18' }}>
        <button onClick={onOpen} data-cursor="Expand" aria-label={`Open ${p.name} board ${i + 1} full size`} className="absolute inset-0 block w-full">
          <motion.img ref={pic} style={{ y }} onLoad={measure} src={imageSrc(img)} alt={`${p.name} case study board ${i + 1}`} loading="lazy"
            className="absolute inset-x-0 top-0 mx-auto w-full max-w-[880px]" />
        </button>
        <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-[13px]">
          <span className="pointer-events-none rounded-full bg-card/90 px-3 py-1.5 text-mute shadow-sm backdrop-blur">
            Scroll to read the board · <motion.span className="tabular-nums text-ink">{pct}</motion.span>
          </span>
          <button onClick={() => scrollTo(ref.current.nextElementSibling || ref.current.closest("section").nextElementSibling)}
            className="rounded-full bg-ink px-3.5 py-1.5 font-medium text-canvas shadow-sm">Skip this board</button>
        </div>
      </div>
    </div>
  )
}

function GalleryImage({ img, i, p, onOpen }) {
  if (img.tall) return <TallBoard img={img} i={i} p={p} onOpen={onOpen} />
  return (
    <motion.button onClick={onOpen} data-cursor="Expand" aria-label={`Open ${p.name} screen ${i + 1} full size`}
      initial={{ clipPath: 'inset(12% 6% 12% 6% round 28px)', opacity: 0.4 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 22px)', opacity: 1 }}
      viewport={{ once: true, margin: '-80px' }} transition={{ duration: 1.1, ease }}
      className="block w-full overflow-hidden rounded-[22px] text-left" style={{ backgroundColor: p.accent + '18' }}>
      <Img src={imageSrc(img)} alt={`${p.name} screen ${i + 1}`} accent={p.accent} className="w-full" imgClass="!h-auto transition-transform duration-[1.2s] hover:scale-[1.015]" />
    </motion.button>
  )
}

export default function CaseStudy() {
  const { slug } = useParams()
  const idx = projects.findIndex((x) => x.slug === slug)
  const p = projects[idx]
  const next = projects[(idx + 1) % projects.length]
  const [lb, setLb] = useState(null)
  const hero = useRef(null)
  const { scrollYProgress } = useScroll({ target: hero, offset: ['start start', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12])
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])

  useEffect(() => { if (p) document.title = `${p.name} — Kenny Kehinde` ; return () => { document.title = 'Kenny Kehinde — Product Designer in Lagos' } }, [p])
  if (!p) return <NotFound />

  return (
    <Page label={p.name}>
      <main className="pt-[100px]">
        <div className="wrap">
          <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}>
            <Link to="/#work" className="group inline-flex items-center gap-2 text-[15px] text-mute hover:text-ink">
              <Arrow className="h-4 w-4 rotate-180 transition-transform group-hover:-translate-x-1" /> All work
            </Link>
          </motion.div>
          <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
            <div>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="mb-3 flex items-center gap-2.5 text-mute">
                <span className="h-3 w-3 rounded-full" style={{ background: p.accent }} />{p.kind}
              </motion.p>
              <RiseText text={p.name} delay={0.35} className="text-[clamp(52px,9vw,128px)] leading-[.95] tracking-tightest" />
            </div>
            <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="max-w-[32ch] text-[clamp(18px,1.8vw,22px)] leading-snug">
              {p.tagline}
            </motion.p>
          </div>
        </div>

        <div ref={hero} className="wrap mt-[clamp(32px,4vw,52px)]">
          <motion.div initial={{ clipPath: 'inset(8% 8% 0% 8% round 40px)', opacity: 0 }} animate={{ clipPath: 'inset(0% 0% 0% 0% round 28px)', opacity: 1 }}
            transition={{ duration: 1.2, ease, delay: 0.45 }} className="overflow-hidden rounded-[28px]" style={{ backgroundColor: p.accent }}>
            <motion.img src={cover(p.cover)} alt={`${p.name} cover`} style={{ scale, y: imgY }} className="aspect-[16/10] w-full object-cover sm:aspect-[16/8]" />
          </motion.div>
        </div>

        <section className="wrap grid gap-10 py-[clamp(56px,8vw,110px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
          <Reveal>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-5 lg:sticky lg:top-28 lg:grid-cols-1">
              <div><dt className="text-[13px] text-mute">Role</dt><dd className="font-medium">{p.role}</dd></div>
              {p.year && <div><dt className="text-[13px] text-mute">When</dt><dd className="font-medium">{p.year}</dd></div>}
              <div><dt className="text-[13px] text-mute">Platform</dt><dd className="font-medium">{p.category}</dd></div>
              <div><dt className="text-[13px] text-mute">Tools</dt><dd className="font-medium">{p.tools.join(', ')}</dd></div>
              <div className="col-span-2 lg:col-span-1"><dt className="text-[13px] text-mute">Disciplines</dt>
                <dd className="mt-1.5 flex flex-wrap gap-1.5">{p.fields.map((f) => <span key={f} className="rounded-full bg-tint px-2.5 py-0.5 text-[13px] font-medium text-signal">{f}</span>)}</dd></div>
            </dl>
          </Reveal>
          <div>
            <Reveal><h2 className="text-[clamp(28px,3.4vw,40px)]">Overview</h2></Reveal>
            <Reveal delay={0.05}><p className="mt-4 max-w-[60ch] text-[18px] text-mute">{p.overview}</p></Reveal>
            {p.stat && (
              <Reveal delay={0.1} className="mt-8 inline-flex items-baseline gap-3 rounded-2xl bg-signal px-6 py-4 text-white">
                <span className="text-[44px] font-semibold tracking-tightest">{p.stat.value}</span><span>{p.stat.label}</span>
              </Reveal>
            )}
            <Reveal delay={0.1}><h3 className="mt-10 text-xl">What I did</h3></Reveal>
            <ul className="mt-3 divide-y divide-line border-y border-line">
              {p.did.map((d, i) => (
                <Reveal as="li" key={d} delay={0.05 * i} className="flex gap-4 py-3.5">
                  <span className="mt-2 h-2 w-2 shrink-0 rotate-45 rounded-[2px]" style={{ background: p.accent }} />{d}
                </Reveal>
              ))}
            </ul>
            <Reveal delay={0.1} className="mt-8 flex flex-wrap gap-2.5">
              {p.links.map((l, i) => (
                <Magnetic key={l.href}><a href={l.href} target="_blank" rel="noreferrer" className={`btn group ${i === 0 ? 'btn-pri' : ''}`}>{l.label}<ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></a></Magnetic>
              ))}
            </Reveal>
          </div>
        </section>

        <section aria-label={`${p.name} screens`} className="wrap">
          <div className="flex items-end justify-between gap-4 pb-6">
            <h2 className="text-[clamp(28px,3.4vw,40px)]">The screens</h2>
            <span className="text-sm text-mute">{p.images.length} {p.images.length === 1 ? 'board' : 'boards'} · click to enlarge</span>
          </div>
          <div className="grid gap-5">
            {p.images.map((img, i) => <GalleryImage key={i} img={img} i={i} p={p} onOpen={() => setLb(i)} />)}
          </div>
        </section>

        <Link to={`/work/${next.slug}`} data-cursor="Next" className="group mt-[clamp(64px,9vw,128px)] block border-t border-line">
          <div className="wrap grid items-center gap-8 py-[clamp(48px,7vw,96px)] md:grid-cols-[1fr_minmax(0,420px)]">
            <div>
              <p className="text-mute">Next project</p>
              <h2 className="mt-2 text-[clamp(44px,8vw,112px)] tracking-tightest transition-colors duration-500 group-hover:text-signal">{next.name}</h2>
              <p className="mt-2 text-mute">{next.kind}</p>
            </div>
            <div className="overflow-hidden rounded-[22px]" style={{ backgroundColor: next.accent }}>
              <img src={cover(next.cover)} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.07] group-hover:rotate-[0.5deg]" />
            </div>
          </div>
        </Link>
      </main>
      <Footer />
      <Lightbox images={p.images} index={lb} setIndex={setLb} name={p.name} />
    </Page>
  )
}
