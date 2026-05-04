import { useRef, useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import useAppStore from '../store/useAppStore'

function TestimonialCard({ review }) {
  return (
    <div className="flex-shrink-0 w-72 md:w-80 glass rounded-2xl border border-[var(--border)] p-7 flex flex-col gap-4 mx-3">
      {/* Stars */}
      <div className="flex gap-1">
        {Array.from({ length: review.rating }).map((_, i) => (
          <Star key={i} size={14} className="text-gold fill-gold" />
        ))}
      </div>
      <p className="font-sans text-sm text-[var(--text-muted)] leading-relaxed flex-1">
        "{review.text}"
      </p>
      <div className="flex items-center gap-3 pt-3 border-t border-[var(--border)]">
        <div className="w-9 h-9 rounded-full bg-gold/20 flex items-center justify-center">
          <span className="font-serif text-gold text-sm font-semibold">{review.name[0]}</span>
        </div>
        <span className="font-sans text-sm font-semibold text-[var(--text)]">{review.name}</span>
      </div>
    </div>
  )
}

export default function TestimonialsSection() {
  const { testimonials } = useAppStore()
  const trackRef = useRef(null)
  const [paused, setPaused] = useState(false)
  const animRef = useRef(null)
  const posRef = useRef(0)

  const visible = testimonials.filter(t => t.visible !== false)
  const items = [...visible, ...visible] // duplicate for infinite loop

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const cardWidth = 320 + 24 // w-80 + gap-6
    const totalWidth = visible.length * cardWidth

    const animate = () => {
      if (!paused) {
        posRef.current -= 0.6
        if (Math.abs(posRef.current) >= totalWidth) {
          posRef.current = 0
        }
        if (track) track.style.transform = `translateX(${posRef.current}px)`
      }
      animRef.current = requestAnimationFrame(animate)
    }

    animRef.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animRef.current)
  }, [paused, visible.length])

  return (
    <section id="testimonials" className="section-padding bg-[var(--bg)] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Client Love"
          title="What Our Clients Say"
          center
        />
      </div>
      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="overflow-hidden"
      >
        <div ref={trackRef} className="flex" style={{ willChange: 'transform' }}>
          {items.map((review, i) => (
            <TestimonialCard key={`${review.id}-${i}`} review={review} />
          ))}
        </div>
      </div>
    </section>
  )
}
