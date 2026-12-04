import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

/* A soft ring that grows over links and turns into a labelled disc over
   anything marked data-cursor="Label". Mouse only. */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false)
  const [mode, setMode] = useState({ kind: 'idle', label: '' })
  const [hidden, setHidden] = useState(false)
  const mx = useMotionValue(-100)
  const my = useMotionValue(-100)
  const x = useSpring(mx, { stiffness: 500, damping: 40, mass: 0.4 })
  const y = useSpring(my, { stiffness: 500, damping: 40, mass: 0.4 })

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    if (!mq.matches) return
    setEnabled(true)
    document.body.classList.add('has-cursor')
    const move = (e) => {
      if (e.pointerType !== 'mouse') return
      mx.set(e.clientX); my.set(e.clientY)
      const labelled = e.target.closest('[data-cursor]')
      if (labelled) return setMode({ kind: 'label', label: labelled.dataset.cursor })
      if (e.target.closest('a,button,[role=button],input,label')) return setMode({ kind: 'link', label: '' })
      setMode({ kind: 'idle', label: '' })
    }
    const leave = () => setHidden(true)
    const enter = () => setHidden(false)
    window.addEventListener('pointermove', move)
    document.documentElement.addEventListener('mouseleave', leave)
    document.documentElement.addEventListener('mouseenter', enter)
    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('mouseleave', leave)
      document.documentElement.removeEventListener('mouseenter', enter)
      document.body.classList.remove('has-cursor')
    }
  }, [mx, my])

  if (!enabled) return null
  const size = mode.kind === 'label' ? 84 : mode.kind === 'link' ? 48 : 12
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[100] grid place-items-center rounded-full text-[12.5px] font-semibold text-white"
      style={{ x, y, translateX: '-50%', translateY: '-50%' }}
      animate={{
        width: size,
        height: size,
        opacity: hidden ? 0 : 1,
        backgroundColor: mode.kind === 'label' ? 'rgb(var(--signal))' : mode.kind === 'link' ? 'rgb(var(--signal) / 0.12)' : 'rgb(var(--ink))',
        boxShadow: mode.kind === 'link' ? 'inset 0 0 0 1.5px rgb(var(--signal))' : 'inset 0 0 0 0px rgb(var(--signal))',
      }}
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
    >
      {mode.kind === 'label' && (
        <motion.span initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }}>
          {mode.label}
        </motion.span>
      )}
    </motion.div>
  )
}
