import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useLocation, useNavigate } from 'react-router-dom'
import { useUI } from '../ui'
import { contact, cover, projects } from '../data/projects'

export default function CommandPalette() {
  const { paletteOpen: open, setPaletteOpen: setOpen, scrollTo, copyEmail, lock } = useUI()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(0)
  const input = useRef(null)

  const section = (hash) => () => (pathname === '/' ? scrollTo(hash) : navigate('/' + hash))
  const ext = (url) => () => { window.location.href = url }
  const actions = useMemo(() => [
    ...projects.map((p) => ({ label: p.name, hint: p.kind, img: cover(p.cover), run: () => navigate('/work/' + p.slug) })),
    { label: 'Go to work', hint: 'Section', run: section('#work') },
    { label: 'Go to process', hint: 'Section', run: section('#process') },
    { label: 'Go to experience', hint: 'Section', run: section('#experience') },
    { label: 'Go to contact', hint: 'Section', run: section('#contact') },
    { label: 'Copy email address', hint: contact.email, run: copyEmail },
    { label: 'Download CV', hint: 'PDF', run: ext(contact.cv) },
    { label: 'Open LinkedIn', hint: 'External', run: ext(contact.linkedin) },
    { label: 'Open Behance', hint: 'External', run: ext(contact.behance) },
  // eslint-disable-next-line react-hooks/exhaustive-deps
  ], [pathname])

  const results = actions.filter((a) => (a.label + ' ' + a.hint).toLowerCase().includes(q.trim().toLowerCase()))

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setOpen((o) => !o) }
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [setOpen])

  useEffect(() => {
    lock(open)
    if (open) { setQ(''); setSel(0); setTimeout(() => input.current?.focus(), 40) }
  }, [open, lock])

  const run = (i) => { const a = results[i]; if (!a) return; setOpen(false); setTimeout(a.run, 120) }

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[80] grid place-items-start justify-center bg-[rgb(8_10_20/.38)] px-3 pt-[14vh] backdrop-blur-sm"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)} role="dialog" aria-modal="true" aria-label="Quick actions">
          <motion.div className="w-[min(580px,calc(100vw-24px))] overflow-hidden rounded-2xl border border-line bg-canvas shadow-2xl"
            initial={{ y: -16, scale: 0.97 }} animate={{ y: 0, scale: 1 }} exit={{ y: -8, scale: 0.98 }} transition={{ type: 'spring', stiffness: 420, damping: 32 }}>
            <input ref={input} value={q} aria-label="Search projects and actions"
              onChange={(e) => { setQ(e.target.value); setSel(0) }}
              onKeyDown={(e) => {
                if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => (s + 1) % Math.max(1, results.length)) }
                if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => (s - 1 + results.length) % Math.max(1, results.length)) }
                if (e.key === 'Enter') run(sel)
              }}
              placeholder="Jump to a project, section or action…"
              className="w-full border-b border-line bg-transparent px-5 py-[18px] text-[17px] text-ink outline-none placeholder:text-mute" />
            <ul role="listbox" className="max-h-[360px] overflow-auto p-2" data-lenis-prevent>
              {results.length === 0 && <li className="px-3.5 py-4 text-mute">Nothing matches “{q}”. Try a project name or “email”.</li>}
              {results.map((a, i) => (
                <li key={a.label} role="option" aria-selected={i === sel} onMouseEnter={() => setSel(i)} onClick={() => run(i)}
                  className="relative flex cursor-pointer items-center gap-3 rounded-xl px-3.5 py-2.5">
                  {i === sel && <motion.span layoutId="palsel" className="absolute inset-0 rounded-xl bg-tint" transition={{ type: 'spring', stiffness: 500, damping: 38 }} />}
                  {a.img ? <img src={a.img} alt="" className="relative h-8 w-11 rounded-md object-cover" /> : <span className="relative grid h-8 w-11 place-items-center rounded-md bg-panel text-xs text-mute">↵</span>}
                  <span className={`relative flex-1 ${i === sel ? 'text-signal' : ''}`}>{a.label}</span>
                  <span className="relative truncate text-sm text-mute">{a.hint}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
