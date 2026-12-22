import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'
import Reveal from './Reveal'
import Img from './Img'
import { images } from '../data/images'

function Counter({ to, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const reduce = useReducedMotion()
  const [val, setVal] = useState(0)

  useEffect(() => {
    if (!inView) return
    if (reduce) {
      setVal(to)
      return
    }
    const controls = animate(0, to, { duration: 2, ease: 'easeOut', onUpdate: (v) => setVal(Math.round(v)) })
    return () => controls.stop()
  }, [inView, to, reduce])

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  )
}

const stats = [
  { value: 12, suffix: '+', label: 'Years of experience' },
  { value: 250, suffix: '+', label: 'Homes delivered' },
  { value: 98, suffix: '%', label: 'Client satisfaction' },
  { value: 40, suffix: '+', label: 'Expert team members' },
]

export default function About() {
  return (
    <section id="about" className="section-pad scroll-mt-16">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative">
          <div className="aspect-[4/5] overflow-hidden">
            <Img src={images.about} alt="Elegant modern home designed by AARVAA" className="h-full w-full object-cover" />
          </div>
          <div className="absolute -bottom-8 -right-4 aspect-square w-2/5 overflow-hidden border-4 border-cream sm:border-8 lg:-right-10">
            <Img src={images.aboutSmall} alt="Interior detail of a completed AARVAA home" className="h-full w-full object-cover" />
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="eyebrow">About AARVAA</p>
            <h2 className="mt-4 text-4xl leading-tight sm:text-5xl">More Than Construction. We Create Homes.</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 leading-relaxed text-primary/75">
              AARVAA Architects &amp; Builders is a professional architecture and construction company serving families across India.
              We combine modern design with honest, high-quality construction, so your home looks beautiful and lasts for generations.
            </p>
            <p className="mt-4 leading-relaxed text-primary/75">
              Every project starts by listening. We plan functional spaces around the way you live, keep you informed at every stage,
              and take pride in delivering homes our clients are happy to call their own.
            </p>
          </Reveal>

          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-taupe/30 pt-10">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={0.1 * i}>
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="font-serif text-5xl text-primary">
                    <Counter to={s.value} suffix={s.suffix} />
                  </span>
                  <span className="mt-1 block text-sm text-espresso">{s.label}</span>
                </dd>
              </Reveal>
            ))}
          </dl>
          <p className="mt-6 text-xs text-espresso">Sample figures — update with your company's real numbers.</p>
        </div>
      </div>
    </section>
  )
}
