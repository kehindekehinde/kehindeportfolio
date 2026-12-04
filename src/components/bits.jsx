import { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

const ease = [0.2, 0.8, 0.2, 1]

/* Page wrapper: a cobalt curtain sweeps across on every route change. */
export function Page({ children, label }) {
  return (
    <>
      <motion.div
        className="pointer-events-none fixed inset-0 z-[90] grid origin-top place-items-center bg-signal"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0, transition: { duration: 0.7, ease, delay: 0.1 } }}
        exit={{ scaleY: 0 }}
      >
        <motion.span
          className="text-[clamp(28px,5vw,56px)] font-semibold tracking-tightest text-white"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0, transition: { duration: 0.2 } }}
        >
          {label}
        </motion.span>
      </motion.div>
      <motion.div
        className="pointer-events-none fixed inset-0 z-[90] origin-bottom bg-signal"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 1, transition: { duration: 0.5, ease } }}
      />
      {children}
    </>
  )
}

export function Reveal({ children, delay = 0, y = 28, className = '', as = 'div' }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, ease, delay }}
    >
      {children}
    </M>
  )
}

/* Splits a headline into words that rise in one after another. */
export function RiseText({ text, className = '', delay = 0, as = 'h1' }) {
  const M = motion[as]
  return (
    <M className={className} aria-label={text} initial="hide" animate="show">
      {text.split(' ').map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.08em] align-top">
          <motion.span
            className="inline-block"
            variants={{ hide: { y: '108%' }, show: { y: 0, transition: { duration: 1, ease, delay: delay + i * 0.055 } } }}
          >
            {w}
          </motion.span>
          {' '}
        </span>
      ))}
    </M>
  )
}

export function Magnetic({ children, strength = 0.3, className = '' }) {
  const ref = useRef(null)
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 })
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 })
  return (
    <motion.span
      ref={ref}
      className={`inline-flex ${className}`}
      style={{ x, y }}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return
        const r = ref.current.getBoundingClientRect()
        x.set((e.clientX - r.left - r.width / 2) * strength)
        y.set((e.clientY - r.top - r.height / 2) * strength * 1.3)
      }}
      onPointerLeave={() => { x.set(0); y.set(0) }}
    >
      {children}
    </motion.span>
  )
}

/* Image that fades in when loaded and falls back to a tinted block if it fails. */
export function Img({ src, alt, className = '', imgClass = '', accent = '#2340ff', eager = false, ...rest }) {
  const [state, setState] = useState('loading')
  return (
    <div className={`relative overflow-hidden ${state === 'loading' ? 'min-h-[260px]' : ''} ${className}`} style={{ backgroundColor: accent + '22' }}>
      {state !== 'error' && (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setState('ok')}
          onError={() => setState('error')}
          className={`h-full w-full object-cover transition-[opacity,filter,transform] duration-700 ease-out ${state === 'ok' ? 'opacity-100 blur-0' : 'opacity-0 blur-md'} ${imgClass}`}
          {...rest}
        />
      )}
      {state === 'error' && (
        <div className="absolute inset-0 grid place-items-center text-sm font-medium" style={{ color: accent }}>
          {alt}
        </div>
      )}
    </div>
  )
}

export const Arrow = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden>
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
)
export const ArrowUpRight = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden>
    <path d="M5 11 11 5M6 5h5v5" />
  </svg>
)
