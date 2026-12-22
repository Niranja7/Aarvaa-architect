import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { getLenis, scrollToTarget } from '../lib/smoothScroll'

// Handles scroll position on route / hash change.
export function RouteScroll() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const t = setTimeout(() => {
        scrollToTarget(document.getElementById(hash.slice(1)))
      }, 120)
      return () => clearTimeout(t)
    }
    const l = getLenis()
    l ? l.scrollTo(0, { immediate: true }) : window.scrollTo({ top: 0 })
  }, [pathname, hash])
  return null
}

// Back-to-top floating button.
export default function ScrollToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          aria-label="Back to top"
          onClick={() => scrollToTarget(0, { offset: 0, duration: 1.5 })}
          className="fixed bottom-24 right-6 z-40 flex h-12 w-12 sm:right-[1.65rem] items-center justify-center bg-accent text-primary transition-colors hover:bg-primary hover:text-white"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          whileHover={{ y: -3 }}
        >
          <ArrowUp size={20} />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
