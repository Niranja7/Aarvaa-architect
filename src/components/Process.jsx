import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import SectionHeading from './SectionHeading'

const steps = [
  { n: '01', title: 'Consultation', text: 'We meet you, understand your needs, budget and plot, and answer all your questions. This first meeting is free.' },
  { n: '02', title: 'Design & Planning', text: 'Our architects prepare floor plans and 3D views. We refine them with you until you love every detail.' },
  { n: '03', title: 'Budget & Estimation', text: 'You receive a clear, itemised cost estimate and timeline, so you know exactly what to expect.' },
  { n: '04', title: 'Construction', text: 'Our team builds your home with quality materials, close supervision and regular progress updates.' },
  { n: '05', title: 'Final Handover', text: 'We complete final checks, fix any finishing touches and hand over your keys, ready to move in.' },
]

export default function Process() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const height = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <section id="process" className="section-pad scroll-mt-16">
      <div className="container-x">
        <SectionHeading eyebrow="How We Work" title="Your Dream Home, Step by Step" center text="A simple, clear process so you always know what comes next." />

        <div ref={ref} className="relative mx-auto mt-20 max-w-4xl">
          <div className="absolute left-6 top-0 h-full w-px bg-primary/15 md:left-1/2" aria-hidden="true">
            <motion.div className="w-full bg-accent" style={{ height: reduce ? '100%' : height }} />
          </div>

          <ol className="space-y-14">
            {steps.map((s, i) => {
              const left = i % 2 === 0
              return (
                <motion.li
                  key={s.n}
                  className="relative pl-16 md:grid md:grid-cols-2 md:gap-20 md:pl-0"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center border border-accent bg-cream font-serif text-lg text-primary md:left-1/2 md:-translate-x-1/2">
                    {s.n}
                  </span>
                  <div className={left ? 'md:pr-6 md:text-right' : 'md:col-start-2 md:pl-6'}>
                    <h3 className="text-3xl">{s.title}</h3>
                    <p className="mt-3 leading-relaxed text-primary/70">{s.text}</p>
                  </div>
                </motion.li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
