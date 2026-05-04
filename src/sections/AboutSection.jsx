import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import useAppStore from '../store/useAppStore'

function Counter({ target, suffix, label }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const duration = 1600
    const step = Math.ceil(target / (duration / 16))
    const timer = setInterval(() => {
      start = Math.min(start + step, target)
      setCount(start)
      if (start >= target) clearInterval(timer)
    }, 16)
    return () => clearInterval(timer)
  }, [inView, target])

  return (
    <div ref={ref} className="text-center lg:text-left">
      <p className="font-serif text-5xl md:text-6xl font-semibold text-[var(--text)]">
        <span>{count}</span>
        <span className="text-gold">{suffix}</span>
      </p>
      <p className="mt-2 text-sm font-sans font-medium text-[var(--text-muted)] tracking-wide uppercase">{label}</p>
    </div>
  )
}

export default function AboutSection() {
  const { siteConfig } = useAppStore()
  const about = siteConfig?.about || {
    headline: 'Crafting Looks That Define Presence.',
    body: 'At Prolotus, every cut is a statement. Our master stylists combine old-world precision with modern techniques to deliver a look that commands attention.',
    stats: [
      { value: 1500, suffix: '+', label: 'Happy Clients' },
      { value: 5, suffix: '★', label: 'Star Rated' },
      { value: 3, suffix: '+', label: 'Years of Excellence' },
    ],
  }

  return (
    <section id="about" className="section-padding bg-[var(--bg)]">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Left — Image */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-3xl aspect-[3/4] shadow-premium-dark max-w-md mx-auto lg:mx-0">
            <img
              src="/images/about/about-1.webp"
              alt="Prolotus salon premium interior and styling"
              className="w-full h-full object-cover"
              loading="lazy"
              onError={(e) => {
                e.target.style.display = 'none'
                e.target.parentElement.style.background = 'linear-gradient(160deg, #1E1E1E 0%, #2A2A2A 60%, #1a1a1a 100%)'
              }}
            />
          </div>
          {/* Decorative gold frame offset */}
          <div className="absolute top-6 left-6 right-[-24px] bottom-[-24px] border border-gold/25 rounded-3xl pointer-events-none" />
        </motion.div>

        {/* Right — Content */}
        <div className="flex flex-col gap-8">
          <SectionHeading
            eyebrow="Our Story"
            title={about.headline}
            subtitle={about.body}
          />

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 pt-4 border-t border-[var(--border)]">
            {about.stats.map((stat, i) => (
              <Counter key={i} target={stat.value} suffix={stat.suffix} label={stat.label} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
