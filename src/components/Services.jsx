import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import Img from './Img'
import { services } from '../data/services'

export default function Services() {
  return (
    <section id="services" className="section-pad scroll-mt-16 bg-surface">
      <div className="container-x">
        <SectionHeading
          eyebrow="What We Do"
          title="Our Expertise"
          text="From the first sketch to the final handover, everything you need to build your home under one roof."
        />

        <div className="mt-14 divide-y divide-taupe/30 border-y border-taupe/30">
          {services.map((s, i) => {
            const Icon = s.icon
            return (
              <Reveal key={s.id} delay={0.05}>
                <motion.article
                  className="group grid items-center gap-5 py-8 md:grid-cols-[1fr_240px] md:gap-x-10 md:gap-y-3 lg:grid-cols-[80px_1.2fr_1.5fr_220px] lg:gap-8"
                  whileHover="hover"
                  initial="rest"
                >
                  <span className="hidden font-serif text-3xl text-taupe lg:block">0{i + 1}</span>
                  <div className="flex items-center gap-4">
                    <span className="font-serif text-2xl text-taupe lg:hidden">0{i + 1}</span>
                    <Icon className="shrink-0 text-accent" size={28} strokeWidth={1.4} aria-hidden="true" />
                    <h3 className="text-2xl transition-transform duration-500 group-hover:translate-x-2 sm:text-3xl">{s.title}</h3>
                  </div>
                  <p className="max-w-md text-primary/70 md:col-start-1 lg:col-start-auto">{s.text}</p>
                  <div className="relative aspect-[16/10] overflow-hidden md:col-start-2 md:row-span-2 md:row-start-1 md:aspect-[4/3] lg:col-start-auto lg:row-span-1 lg:row-start-auto">
                    <Img
                      src={s.image}
                      alt={s.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                    />
                    <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-cream text-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <ArrowUpRight size={16} />
                    </span>
                  </div>
                </motion.article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
