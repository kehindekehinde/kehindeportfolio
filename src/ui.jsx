import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import { contact } from './data/projects'

const UI = createContext(null)
export const useUI = () => useContext(UI)

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function UIProvider({ children }) {
  const lenis = useRef(null)
  const [toastMsg, setToastMsg] = useState('')
  const [paletteOpen, setPaletteOpen] = useState(false)
  const timer = useRef()

  useEffect(() => {
    if (reduced()) return
    const l = new Lenis({ lerp: 0.1, smoothWheel: true })
    lenis.current = l
    let id
    const raf = (t) => { l.raf(t); id = requestAnimationFrame(raf) }
    id = requestAnimationFrame(raf)
    return () => { cancelAnimationFrame(id); l.destroy(); lenis.current = null }
  }, [])

  const scrollTo = useCallback((target, opts = {}) => {
    const el = typeof target === 'string' ? document.querySelector(target) : target
    if (target !== 0 && !el) return
    if (lenis.current) lenis.current.scrollTo(target === 0 ? 0 : el, { offset: -72, ...opts })
    else if (target === 0) window.scrollTo(0, 0)
    else el.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth' })
  }, [])

  const lock = useCallback((on) => {
    if (lenis.current) on ? lenis.current.stop() : lenis.current.start()
    document.body.style.overflow = on ? 'hidden' : ''
  }, [])

  const toast = useCallback((m) => {
    setToastMsg(m)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setToastMsg(''), 2400)
  }, [])

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      toast('Email copied to clipboard')
      return true
    } catch {
      toast(`Copy was blocked. The address is ${contact.email}`)
      return false
    }
  }, [toast])

  return (
    <UI.Provider value={{ scrollTo, lock, toast, toastMsg, copyEmail, paletteOpen, setPaletteOpen }}>
      {children}
    </UI.Provider>
  )
}
