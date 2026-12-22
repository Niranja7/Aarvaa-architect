import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import SectionHeading from './SectionHeading'

// Clearly marked SAMPLE testimonials until real reviews are available.
const testimonials = [
  { name: 'Sample Client A', location: 'Coimbatore', project: 'Independent House', text: 'The team listened carefully and turned our ideas into a home that feels exactly right. Regular updates made the whole process stress-free.' },
  { name: 'Sample Client B', location: 'Bengaluru', project: 'Luxury Villa', text: 'Clear pricing, neat site work and a finished villa that looks even better than the 3D design. We could not have asked for more.' },
  { name: 'Sample Client C', location: 'Chennai', project: 'Duplex House', text: 'They made smart use of our small plot. The design is modern, the construction is solid and the handover was right on time.' },
  { name: 'Sample Client D', location: 'Madurai', project: 'Home Renovation', text: 'Our old house now feels brand new. The team was respectful, professional and always ready to answer our questions.' },
]

export default function Testimonials() {
  const [[index, dir], setPage] = useState([0, 1])
  const [paused, setPaused] = useState(false)

  const go = (d) => setPage(([i]) => [(i + d + testimonials.length) % testimonials.length, d])

  useEffect(() => {
    if (paused) return
    const t = setInterval(() => go(1), 7000)
    return () => clearInterval(t)
  }, [paused])

  const t = testimonials[index]

  return (
    <section className="section-pad" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="container-x">
        <SectionHeading eyebrow="Testimonials" title="What Our Clients Say" center />

        <div className="relative mx-auto mt-14 max-w-3xl border border-taupe/20 bg-white px-6 py-12 text-center sm:px-14">
          <Quote size={44} strokeWidth={1.2} className="mx-auto text-accent" aria-hidden="true" />
          <div className="relative mt-6 min-h-[300px] sm:min-h-[260px]" aria-live="polite">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.figure
                key={index}
                custom={dir}
                initial={{ opacity: 0, x: dir * 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -50 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <blockquote className="font-serif text-2xl leading-snug sm:text-3xl">“{t.text}”</blockquote>
                <figcaption className="mt-8">
                  <span className="block text-sm font-semibold uppercase tracking-widest">{t.name}</span>
                  <span className="mt-1 block text-sm text-espresso">
                    {t.project} · {t.location}
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="mt-6 flex items-center justify-center gap-6">
            <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial" className="flex h-11 w-11 items-center justify-center border border-taupe/40 transition-colors hover:border-accent hover:bg-primary hover:text-accent">
              <ChevronLeft size={20} />
            </button>
            <div className="flex gap-2" role="tablist" aria-label="Choose testimonial">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Testimonial ${i + 1}`}
                  onClick={() => setPage([i, i > index ? 1 : -1])}
                  className={`h-1.5 transition-all duration-300 ${i === index ? 'w-8 bg-accent' : 'w-3 bg-taupe/40'}`}
                />
              ))}
            </div>
            <button type="button" onClick={() => go(1)} aria-label="Next testimonial" className="flex h-11 w-11 items-center justify-center border border-taupe/40 transition-colors hover:border-accent hover:bg-primary hover:text-accent">
              <ChevronRight size={20} />
            </button>
          </div>
          <p className="mt-8 text-xs text-espresso">Sample testimonials shown until real client reviews are available.</p>
        </div>
      </div>
    </section>
  )
}
