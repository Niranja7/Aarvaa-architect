import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ChevronDown } from 'lucide-react'

const alt = 'Modern luxury house built by AARVAA, from empty plot to finished home'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
}
const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  const reduce = useReducedMotion()
  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden bg-primary">
      <div className="hero-media absolute inset-0">
        {reduce ? (
          <img src="/videos/hero-end.jpg" alt={alt} className="h-full w-full object-cover brightness-105" />
        ) : (
          <video
            src="/videos/hero.mp4"
            poster="/videos/hero-start.jpg"
            autoPlay
            muted
            playsInline
            preload="auto"
            aria-label={alt}
            className="h-full w-full object-cover brightness-105"
          />
        )}
      </div>
      <div className="hero-shade absolute inset-0 bg-gradient-to-r from-primary/75 via-primary/45 to-primary/10" />
      <div className="hero-shade absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-primary/35 to-transparent" />
      <div className="hero-shade absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-primary/60 to-transparent" />

      <motion.div className="hero-copy container-x relative z-10 pt-24 [text-shadow:0_1px_12px_rgba(0,0,0,0.45)]" variants={container} initial="hidden" animate="show">
        <motion.p variants={item} className="eyebrow !text-accent">
          Architects &amp; Builders · India
        </motion.p>
        <h1 className="mt-6 max-w-3xl text-[2.75rem] leading-[1.05] text-ivory sm:text-6xl md:text-7xl lg:text-[5.25rem]">
          <span className="block overflow-hidden">
            <motion.span variants={item} className="block">
              Building Spaces.
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span variants={item} className="block italic text-accent">
              Creating Legacies.
            </motion.span>
          </span>
        </h1>
        <motion.p variants={item} className="mt-8 max-w-xl text-base leading-relaxed text-ivory/90 sm:text-lg">
          We design and build beautiful homes that bring your vision to life through thoughtful architecture and quality construction.
        </motion.p>
        <motion.div variants={item} className="mt-10 flex flex-col gap-4 sm:flex-row">
          <motion.div whileHover={{ y: -3 }}>
            <Link to="/#projects" className="btn-primary w-full sm:w-auto">
              Explore Projects <ArrowRight size={16} />
            </Link>
          </motion.div>
          <motion.div whileHover={{ y: -3 }}>
            <Link to="/#contact" className="btn-outline w-full sm:w-auto">
              Start Your Project
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-white/80"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <motion.span animate={reduce ? {} : { y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}>
          <ChevronDown size={20} />
        </motion.span>
      </motion.a>
    </section>
  )
}
