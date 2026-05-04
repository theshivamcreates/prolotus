import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import PremiumButton from '../components/PremiumButton'
import { getDefaultWALink } from '../utils/whatsapp'
import useAppStore from '../store/useAppStore'

const wordReveal = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
}

function WordReveal({ text, className }) {
  const words = text.split(' ')
  return (
    <span className={`inline-flex flex-wrap gap-x-[0.28em] ${className}`}>
      {words.map((word, i) => (
        <motion.span key={i} custom={i} variants={wordReveal} initial="hidden" animate="visible">
          {word}
        </motion.span>
      ))}
    </span>
  )
}

export default function HeroSection() {
  const { siteConfig } = useAppStore()
  const imageRef = useRef(null)

  const hero = siteConfig?.hero || {
    headline: 'Precision. Style. Confidence.',
    subtext: 'Premium grooming experience for modern men.',
    ctaPrimary: 'Book on WhatsApp',
    ctaSecondary: 'See Services',
    trustLine: 'Fast replies • Easy booking • Friendly service',
    badge: 'Premium Grooming',
  }

  // Parallax on mouse move
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!imageRef.current || window.innerWidth < 1024) return
      const { clientX, clientY } = e
      const xOffset = ((clientX / window.innerWidth) - 0.5) * 20
      const yOffset = ((clientY / window.innerHeight) - 0.5) * 12
      imageRef.current.style.transform = `translate(${xOffset}px, ${yOffset}px) scale(1.04)`
    }
    const handleMouseLeave = () => {
      if (imageRef.current) imageRef.current.style.transform = 'translate(0, 0) scale(1.04)'
    }
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseleave', handleMouseLeave)
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-[var(--bg)] pt-24 lg:pt-0"
    >
      {/* Background subtle texture */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.06]"
        style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, #C5A059 0%, transparent 50%), radial-gradient(circle at 80% 20%, #C5A059 0%, transparent 40%)' }}
      />

      <div className="max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-12 lg:gap-8 items-center min-h-screen py-24">
        {/* Left — Text */}
        <div className="order-2 lg:order-1 flex flex-col gap-6 text-center lg:text-left">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold/40 bg-gold/10 text-gold text-xs font-semibold tracking-widest uppercase self-center lg:self-start"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
            {hero.badge}
          </motion.div>

          {/* Headline */}
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-semibold leading-tight text-[var(--text)]">
            <WordReveal text={hero.headline} />
          </h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-base md:text-lg font-sans text-[var(--text-muted)] max-w-md mx-auto lg:mx-0 leading-relaxed"
          >
            {hero.subtext}
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.5 }}
            className="flex flex-wrap gap-3 justify-center lg:justify-start"
          >
            <PremiumButton
              href={getDefaultWALink("Hi Prolotus, I'd like to book a haircut.")}
              variant="primary"
              aria-label="Book appointment on WhatsApp"
            >
              {hero.ctaPrimary}
            </PremiumButton>
            <PremiumButton
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              variant="secondary"
            >
              {hero.ctaSecondary}
            </PremiumButton>
          </motion.div>

          {/* Trust line */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.5 }}
            className="text-xs font-sans text-[var(--text-muted)] tracking-wide"
          >
            {hero.trustLine}
          </motion.p>
        </div>

        {/* Right — Image collage */}
        <div className="order-1 lg:order-2 relative flex justify-center lg:justify-end">
          <div className="relative w-full max-w-md lg:max-w-lg">
            {/* Main large image */}
            <div className="overflow-hidden rounded-3xl shadow-premium-dark aspect-[4/5] relative">
              <div
                ref={imageRef}
                className="absolute inset-0 transition-transform duration-700 ease-out"
                style={{ transform: 'scale(1.04)' }}
              >
                <img
                  src="/images/hero/hero-1.webp"
                  alt="Premium grooming at Prolotus salon"
                  className="w-full h-full object-cover"
                  loading="eager"
                  onError={(e) => {
                    e.target.style.display = 'none'
                    e.target.parentElement.style.background = 'linear-gradient(135deg, #1E1E1E 0%, #2A2A2A 100%)'
                  }}
                />
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8, duration: 0.5, type: 'spring' }}
              className="absolute -bottom-6 -left-6 glass rounded-2xl px-5 py-4 shadow-premium backdrop-blur-xl"
            >
              <p className="text-xs font-sans font-semibold text-gold tracking-widest uppercase mb-0.5">Since 2020</p>
              <p className="text-2xl font-serif font-semibold text-[var(--text)]">1500+</p>
              <p className="text-xs font-sans text-[var(--text-muted)]">Happy Clients</p>
            </motion.div>

            {/* Gold accent ring */}
            <div className="absolute -top-4 -right-4 w-24 h-24 border border-gold/30 rounded-full" />
            <div className="absolute -top-8 -right-8 w-40 h-40 border border-gold/15 rounded-full" />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] font-sans text-[var(--text-muted)] tracking-[0.2em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-[1px] h-8 bg-gradient-to-b from-gold to-transparent"
        />
      </motion.div>
    </section>
  )
}
