import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Reveal from './Reveal'
import Img from './Img'
import { images } from '../data/images'

export default function CallToAction() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', reduce ? '-8%' : '8%'])

  return (
    <section ref={ref} className="relative overflow-hidden py-28 sm:py-40">
      <motion.div className="absolute inset-x-0 -top-[10%] h-[120%]" style={{ y }}>
        <Img src={images.cta} alt="" aria-hidden="true" className="h-full w-full object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-primary/80" />
      <div className="container-x relative text-center text-white">
        <Reveal>
          <h2 className="mx-auto max-w-3xl text-5xl leading-tight sm:text-7xl">Let's Build Your Dream Home.</h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-white/80">Have an idea for your dream home? Let's make it happen together.</p>
          <motion.div whileHover={{ y: -3 }} className="mt-10 inline-block">
            <Link to="/#contact" className="btn-primary !px-10 !py-4">
              Get Free Consultation <ArrowRight size={16} />
            </Link>
          </motion.div>
        </Reveal>
      </div>
    </section>
  )
}
