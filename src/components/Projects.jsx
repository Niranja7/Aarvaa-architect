import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, MapPin, X } from 'lucide-react'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import Img from './Img'
import { projects } from '../data/projects'
import { lockScroll } from '../lib/smoothScroll'
import { whatsappLink } from '../data/contact'
import WhatsAppIcon from './WhatsAppIcon'

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    lockScroll(true)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      lockScroll(false)
    }
  }, [onClose])

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-primary/80 p-0 sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={project.name}
        className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto bg-cream sm:grid sm:grid-cols-2"
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center bg-cream text-primary transition-colors hover:bg-accent"
        >
          <X size={20} />
        </button>
        <div className="aspect-[4/3] sm:aspect-auto sm:min-h-[520px]">
          <Img src={project.image} alt={project.name} className="h-full w-full object-cover" style={{ objectPosition: project.position || 'center' }} />
        </div>
        <div className="flex flex-col justify-center p-7 sm:p-10">
          <p className="eyebrow">{project.category}</p>
          <h3 className="mt-3 text-4xl leading-tight">{project.name}</h3>
          <p className="mt-3 flex items-center gap-2 text-sm text-espresso">
            <MapPin size={15} className="text-accent" /> {project.location}
          </p>
          <p className="mt-6 leading-relaxed text-primary/75">{project.details}</p>
          <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-primary/15 pt-6">
            {Object.entries(project.facts).map(([k, v]) => (
              <div key={k}>
                <dt className="text-[11px] uppercase tracking-widest text-espresso">{k}</dt>
                <dd className="mt-1 text-sm font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappLink(`Hello AARVAA, I saw your "${project.name}" project and would like to discuss a similar one.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-primary bg-primary px-6 py-3.5 font-label text-sm font-semibold uppercase tracking-wider text-white transition-colors duration-300 hover:border-accent hover:text-accent"
            >
              <WhatsAppIcon size={18} /> WhatsApp Us
            </a>
            <Link to="/#contact" onClick={onClose} className="btn-primary">
              Send Enquiry <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Projects({ full = false }) {
  const [active, setActive] = useState(null)
  const [filter, setFilter] = useState('All')
  const categories = ['All', ...new Set(projects.map((p) => p.category))]
  const list = full && filter !== 'All' ? projects.filter((p) => p.category === filter) : projects

  return (
    <section id="projects" className={`section-pad scroll-mt-16 ${full ? 'pt-36 sm:pt-40' : ''}`}>
      <div className="container-x">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Featured Projects"
            title="Spaces We Have Created"
            text="A selection of homes we have designed and built. Tap any project to see more."
          />
          {!full && (
            <Reveal delay={0.1}>
              <Link to="/projects" className="inline-flex items-center gap-2 border-b border-primary pb-1 text-sm font-semibold uppercase tracking-wider transition-colors hover:border-accent hover:text-espresso">
                View All Projects <ArrowRight size={16} />
              </Link>
            </Reveal>
          )}
        </div>

        {full && (
          <div className="mt-10 flex flex-wrap gap-3" role="group" aria-label="Filter projects by category">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setFilter(c)}
                aria-pressed={filter === c}
                className={`border px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                  filter === c ? 'border-primary bg-primary text-white' : 'border-primary/25 hover:border-primary'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        )}

        <motion.div layout className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.article
                layout
                key={p.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                viewport={{ once: true, margin: '0px' }}
                transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
              >
                <button
                  type="button"
                  onClick={() => setActive(p)}
                  className="group flex h-full w-full flex-col border border-taupe/20 bg-white text-left transition-colors duration-300 hover:border-accent"
                  aria-label={`View details of ${p.name}`}
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-cream">
                    <Img src={p.image} alt={p.name} style={{ objectPosition: p.position || 'center' }} className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105" />
                    <span className="absolute left-4 top-4 bg-cream px-3 py-1 text-[11px] font-semibold uppercase tracking-widest">
                      {p.category}
                    </span>
                    <span className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-between bg-primary/90 px-5 py-4 text-sm text-white transition-transform duration-500 group-hover:translate-y-0">
                      View project <ArrowRight size={16} className="text-accent" />
                    </span>
                  </div>
                  <h3 className="mt-5 px-5 text-2xl">{p.name}</h3>
                  <p className="mt-1 flex items-center gap-1.5 px-5 text-sm text-espresso">
                    <MapPin size={14} className="text-accent" /> {p.location}
                  </p>
                  <p className="mt-3 px-5 pb-6 text-sm leading-relaxed text-primary/75">{p.short}</p>
                </button>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>{active && <ProjectModal project={active} onClose={() => setActive(null)} />}</AnimatePresence>
    </section>
  )
}
