import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { useState, useEffect } from 'react'
import { getDefaultWALink } from '../utils/whatsapp'

export default function MobileStickyCTA() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      // Show after scrolling past hero (~100vh)
      setShow(window.scrollY > window.innerHeight * 0.6)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="fixed bottom-0 left-0 right-0 z-50 lg:hidden p-4 bg-[var(--bg-card)] border-t border-[var(--border)]"
        >
          <a
            href={getDefaultWALink("Hi Prolotus, I'd like to book an appointment.")}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Book appointment on WhatsApp"
            className="flex items-center justify-center gap-2 w-full py-4 rounded-2xl bg-gold text-primary-DEFAULT font-sans font-semibold text-sm tracking-wide"
          >
            <MessageCircle size={18} />
            Book on WhatsApp
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
