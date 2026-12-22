import { useEffect } from 'react'
import { Routes, Route, useLocation, Link } from 'react-router-dom'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import Lenis from 'lenis'
import { setLenis } from './lib/smoothScroll'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Projects from './components/Projects'
import WhyChooseUs from './components/WhyChooseUs'
import Process from './components/Process'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import CallToAction from './components/CallToAction'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ScrollToTop, { RouteScroll } from './components/ScrollToTop'
import WhatsAppButton from './components/WhatsAppButton'

function PageTransition({ children }) {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: 'easeInOut' }}
    >
      {children}
    </motion.main>
  )
}

function Home() {
  return (
    <PageTransition>
      <Hero />
      <About />
      <Services />
      <Projects />
      <WhyChooseUs />
      <Process />
      <Gallery />
      <Testimonials />
      <CallToAction />
      <Contact />
    </PageTransition>
  )
}

function AllProjects() {
  return (
    <PageTransition>
      <Projects full />
      <CallToAction />
    </PageTransition>
  )
}

function NotFound() {
  return (
    <PageTransition>
      <section className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
        <h1 className="text-6xl">Page not found</h1>
        <p className="mt-4 text-primary/70">The page you are looking for does not exist.</p>
        <Link to="/" className="btn-primary mt-8">Back to Home</Link>
      </section>
    </PageTransition>
  )
}

export default function App() {
  const location = useLocation()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 })

  // Buttery smooth scrolling (disabled for users who prefer reduced motion).
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ lerp: 0.12, smoothWheel: true, anchors: { offset: -80 } })
    setLenis(lenis)
    let raf
    const loop = (t) => {
      lenis.raf(t)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
      setLenis(null)
    }
  }, [])

  return (
    <>
      <motion.div className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-accent" style={{ scaleX }} aria-hidden="true" />
      <RouteScroll />
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<AllProjects />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AnimatePresence>
      <Footer />
      <ScrollToTop />
      <WhatsAppButton />
    </>
  )
}
