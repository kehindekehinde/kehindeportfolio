import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { UIProvider, useUI } from './ui'
import Nav from './components/Nav'
import Cursor from './components/Cursor'
import CommandPalette from './components/CommandPalette'
import Toast from './components/Toast'
import Home from './pages/Home'
import CaseStudy from './pages/CaseStudy'
import NotFound from './pages/NotFound'

function Shell() {
  const location = useLocation()
  const { scrollTo } = useUI()

  // Land on a section when arriving at /#work etc. after the page transition.
  useEffect(() => {
    if (!location.hash) return
    const t = setTimeout(() => scrollTo(location.hash), 750)
    return () => clearTimeout(t)
  }, [location, scrollTo])

  return (
    <>
      <Cursor />
      <Nav />
      <AnimatePresence mode="wait" onExitComplete={() => !location.hash && scrollTo(0, { immediate: true })}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/work/:slug" element={<CaseStudy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AnimatePresence>
      <CommandPalette />
      <Toast />
    </>
  )
}

export default function App() {
  return (
    <UIProvider>
      <Shell />
    </UIProvider>
  )
}
