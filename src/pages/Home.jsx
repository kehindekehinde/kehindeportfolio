import { motion } from 'framer-motion'
import { Page, RiseText, Magnetic, ArrowUpRight } from '../components/bits'
import FlowBoard from '../components/FlowBoard'
import Filmstrip from '../components/Filmstrip'
import WorkGrid from '../components/WorkGrid'
import { Contact, Experience, Footer, LagosClock, Marquee, Process, Skills } from '../components/Sections'
import { contact } from '../data/projects'
import { useUI } from '../ui'

export default function Home() {
  const { scrollTo } = useUI()
  return (
    <Page label="Kenny Kehinde">
      <main>
        <section className="pt-[108px]">
          <div className="wrap">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-line py-1.5 pl-2.5 pr-3.5 text-sm text-mute">
              <b className="live-dot h-2 w-2 rounded-full bg-[#1fbf75]" />
              Open to roles and freelance · Lagos <LagosClock />
            </motion.div>
            <RiseText text="Product designer who thinks in flows and ships them." delay={0.25}
              className="max-w-[15ch] text-[clamp(42px,6.2vw,86px)] leading-[.98] tracking-tightest" />
            <div className="mt-7 grid items-end gap-8 md:grid-cols-[1.2fr_1fr]">
              <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.8 }}
                className="max-w-[44ch] text-[clamp(17px,1.6vw,20px)] text-mute">
                I’m <strong className="font-medium text-ink">Kehinde Kehinde</strong>, but everyone calls me Kenny. Since 2019 I’ve designed products for early-stage and growth teams in <strong className="font-medium text-ink">fintech, food, health and commerce</strong>, from the first interview to the build.
              </motion.p>
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85, duration: 0.8 }}
                className="flex flex-wrap gap-2.5 md:justify-end">
                <Magnetic><a href="#work" onClick={(e) => { e.preventDefault(); scrollTo('#work') }} className="btn btn-pri">See selected work</a></Magnetic>
                <Magnetic><a href={contact.cv} className="btn group">Download CV <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></a></Magnetic>
              </motion.div>
            </div>
            <div className="mt-[clamp(36px,5vw,56px)]"><FlowBoard /></div>
          </div>
        </section>
        <Filmstrip />
        <Marquee />
        <WorkGrid />
        <Process />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </Page>
  )
}
