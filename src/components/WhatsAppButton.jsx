import { motion } from 'framer-motion'
import WhatsAppIcon from './WhatsAppIcon'
import { whatsappLink } from '../data/contact'

// Floating WhatsApp button — one tap opens WhatsApp chat.
export default function WhatsAppButton() {
  return (
    <motion.a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-6 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full border border-accent bg-primary text-accent transition-colors duration-300 hover:bg-espresso hover:text-white sm:right-6"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.5, type: 'spring', stiffness: 220, damping: 18 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
    >
      <span className="relative"><WhatsAppIcon /></span>
      <span className="pointer-events-none absolute right-16 hidden whitespace-nowrap rounded bg-primary px-3 py-1.5 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100 md:block">
        Chat on WhatsApp
      </span>
    </motion.a>
  )
}
