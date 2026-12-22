import { useEffect, useState } from 'react'
import { FALLBACK_IMG } from '../data/images'

// Image with lazy loading and a graceful fallback if the remote URL fails.
export default function Img({ src, alt, className = '', eager = false, sizes = '(min-width: 1024px) 50vw, 100vw', ...rest }) {
  const [failed, setFailed] = useState(false)
  const [preload, setPreload] = useState(false)

  // Once the first screen is ready, fetch the rest in the background so they are there before you scroll.
  useEffect(() => {
    if (eager || navigator.connection?.saveData) return
    let timer
    const start = () => (timer = setTimeout(() => setPreload(true), 800))
    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })
    return () => {
      clearTimeout(timer)
      window.removeEventListener('load', start)
    }
  }, [eager])
  // Unsplash can resize on the fly, so each screen downloads only the width it needs.
  const max = Math.min(Number(src.match(/[?&]w=(\d+)/)?.[1]) || 0, 1200)
  const srcSet =
    !failed && max && src.includes('images.unsplash.com')
      ? [400, 640, 900]
          .filter((w) => w < max)
          .concat(max)
          .map((w) => `${src.replace(/([?&]w=)\d+/, `$1${w}`)} ${w}w`)
          .join(', ')
      : undefined
  return (
    <img
      sizes={srcSet ? sizes : undefined}
      srcSet={srcSet}
      fetchpriority={eager ? 'high' : 'low'}
      src={failed ? FALLBACK_IMG : max ? src.replace(/([?&]w=)\d+/, `$1${max}`) : src}
      alt={alt}
      loading={eager || preload ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
      className={`bg-cream ${className}`}
      {...rest}
    />
  )
}
