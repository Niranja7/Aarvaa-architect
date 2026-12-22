import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import SectionHeading from './SectionHeading'
import Img from './Img'
import { images } from '../data/images'
import { lockScroll } from '../lib/smoothScroll'

export default function Gallery() {
  const [open, setOpen] = useState(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(null)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    lockScroll(true)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      lockScroll(false)
    }
  }, [open])

  return (
    <section id="gallery" className="section-pad scroll-mt-16 bg-surface">
      <div className="container-x">
        <SectionHeading eyebrow="Gallery" title="Architecture, Up Close" text="Houses, villas, interiors and elevations that show our eye for detail." />

        <div className="mt-14 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
          {images.gallery.map((g, i) => (
            <motion.button
              key={g.src}
              type="button"
              onClick={() => setOpen(g)}
              aria-label={`Enlarge: ${g.alt}`}
              className="group relative block w-full overflow-hidden break-inside-avoid"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px' }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
            >
              <Img
                src={g.src}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                alt={g.alt}
                className={`w-full object-cover transition-transform duration-[900ms] group-hover:scale-105 ${g.tall ? 'aspect-[3/4]' : 'aspect-[4/3]'}`}
              />
              <span className="absolute inset-0 bg-primary/0 transition-colors duration-500 group-hover:bg-primary/35" />
              <span className="absolute bottom-4 left-4 translate-y-3 text-sm text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                {g.alt}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-primary/90 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            role="dialog"
            aria-modal="true"
            aria-label={open.alt}
          >
            <button type="button" aria-label="Close image" className="absolute right-4 top-4 text-white" onClick={() => setOpen(null)}>
              <X size={32} />
            </button>
            <motion.div initial={{ scale: 0.94 }} animate={{ scale: 1 }} exit={{ scale: 0.94 }} onClick={(e) => e.stopPropagation()}>
              <Img sizes="100vw" src={open.src} alt={open.alt} className="max-h-[85vh] max-w-full object-contain" />
              <p className="mt-3 text-center text-sm text-white/80">{open.alt}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
