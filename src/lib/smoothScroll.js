// Shared access to the Lenis smooth-scroll instance.
let instance = null

export const setLenis = (l) => {
  instance = l
}
export const getLenis = () => instance

// Pause / resume smooth scrolling (used while modals or the mobile menu are open).
export const lockScroll = (locked) => {
  if (!instance) return
  locked ? instance.stop() : instance.start()
}

export const scrollToTarget = (target, opts = {}) => {
  if (instance) {
    instance.scrollTo(target, { offset: -80, duration: 1.3, ...opts })
  } else if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: 'smooth' })
  } else {
    target?.scrollIntoView({ behavior: 'smooth' })
  }
}
