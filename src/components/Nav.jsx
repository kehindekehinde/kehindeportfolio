import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, useScroll, useSpring } from 'framer-motion'
import { useUI } from '../ui'

const links = [
  ['Work', '#work'],
  ['Process', '#process'],
  ['Experience', '#experience'],
  ['Contact', '#contact'],
]

export default function Nav() {
  const { scrollTo, setPaletteOpen } = useUI()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { scrollYProgress, scrollY } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30 })
  const [solid, setSolid] = useState(false)
  const [active, setActive] = useState('')
  const [isMac, setIsMac] = useState(false)

  useEffect(() => scrollY.on('change', (v) => setSolid(v > 20)), [scrollY])
  useEffect(() => setIsMac(/Mac|iPhone|iPad/.test(navigator.platform)), [])
  useEffect(() => {
    if (pathname !== '/') return setActive('')
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive('#' + e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    const t = setTimeout(() => document.querySelectorAll('main section[id]').forEach((s) => io.observe(s)), 800)
    return () => { clearTimeout(t); io.disconnect() }
  }, [pathname])

  const go = (e, hash) => {
    e.preventDefault()
    if (pathname === '/') scrollTo(hash)
    else navigate('/' + hash)
  }

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${solid ? 'border-line bg-canvas/80 backdrop-blur-xl backdrop-saturate-150' : 'border-transparent'}`}>
      <div className="wrap flex h-[68px] items-center gap-5">
        <Link to="/" className="group flex items-center gap-2.5 font-bold tracking-[-.02em]" aria-label="Kenny Kehinde, home">
          <motion.span whileHover={{ rotate: -8, scale: 1.08 }} className="grid h-[26px] w-[26px] place-items-center rounded-lg bg-signal text-[13px] text-white">K</motion.span>
          Kenny Kehinde
        </Link>
        <nav aria-label="Sections" className="ml-auto hidden gap-1 md:flex">
          {links.map(([label, hash]) => (
            <a key={hash} href={'/' + hash} onClick={(e) => go(e, hash)}
              className={`relative rounded-full px-3 py-2 text-[15px] transition-colors ${active === hash ? 'text-ink' : 'text-mute hover:text-ink'}`}>
              {active === hash && <motion.span layoutId="navpill" className="absolute inset-0 -z-10 rounded-full bg-panel" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
              {label}
            </a>
          ))}
        </nav>
        <button onClick={() => setPaletteOpen(true)} aria-label="Open quick actions"
          className="ml-auto flex min-h-[40px] items-center gap-2 rounded-full border border-line bg-card py-1.5 pl-3.5 pr-2 text-sm text-mute transition-colors hover:border-ink hover:text-ink md:ml-0">
          <span className="hidden sm:inline">Quick actions</span>
          <kbd className="rounded-md bg-panel px-2 py-0.5 font-sans text-xs text-ink">{isMac ? '⌘K' : 'Ctrl K'}</kbd>
        </button>
      </div>
      <motion.div className="absolute bottom-[-1px] left-0 h-[2px] w-full origin-left bg-signal" style={{ scaleX: progress }} />
    </header>
  )
}
