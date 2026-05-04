import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Scissors, Sparkles, ShieldCheck, TrendingUp, Coffee } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

gsap.registerPlugin(ScrollTrigger)

const CARDS = [
  { icon: Scissors, title: 'Precision Cuts', desc: 'Master stylists trained in advanced barbering techniques.' },
  { icon: Sparkles, title: 'Luxury Products', desc: 'Only the finest Wella, L\'Oréal and premium grooming brands.' },
  { icon: ShieldCheck, title: 'Clean Standards', desc: 'Hospital-grade sanitation — tools sterilized between every client.' },
  { icon: TrendingUp, title: 'Modern Trends', desc: 'Always current with the latest global styles and cuts.' },
  { icon: Coffee, title: 'Relaxed Experience', desc: 'Sit back, enjoy complimentary drinks and leave refreshed.' },
]

export default function WhyChooseUs() {
  const trackRef = useRef(null)
  const containerRef = useRef(null)

  // Duplicate cards for infinite loop
  const items = [...CARDS, ...CARDS]

  useEffect(() => {
    let ctx = gsap.matchMedia()

    ctx.add("(max-width: 767px)", () => {
      // MOBILE: Pinned Horizontal Scroll
      const track = trackRef.current
      const container = containerRef.current
      if (!track || !container) return

      const getScrollAmount = () => {
        return track.scrollWidth - window.innerWidth
      }

      const anim = gsap.fromTo(track, 
        { x: 0 },
        {
          x: () => -getScrollAmount(),
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            pin: true,
            scrub: 1,
            end: () => `+=${getScrollAmount()}`,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        }
      )
      
      return () => {
        anim.kill()
        gsap.set(track, { clearProps: "all" })
      }
    })

    ctx.add("(min-width: 768px)", () => {
      // DESKTOP: Auto Rotating Infinite Marquee
      const track = trackRef.current
      if (!track) return
      
      const firstCard = track.children[0]
      const cardWidth = firstCard.offsetWidth + 24 // 24px is gap-6
      const totalWidth = CARDS.length * cardWidth

      const tween = gsap.to(track, {
        x: -totalWidth,
        ease: "none",
        duration: 25, // smooth speed
        repeat: -1,
      })

      const handleMouseEnter = () => tween.pause()
      const handleMouseLeave = () => tween.play()

      track.addEventListener("mouseenter", handleMouseEnter)
      track.addEventListener("mouseleave", handleMouseLeave)

      return () => {
        track.removeEventListener("mouseenter", handleMouseEnter)
        track.removeEventListener("mouseleave", handleMouseLeave)
        tween.kill()
        gsap.set(track, { clearProps: "all" })
      }
    })

    return () => ctx.revert()
  }, [])

  return (
    <section id="why" ref={containerRef} className="bg-[var(--bg)] overflow-hidden">
      <div className="min-h-screen md:min-h-0 md:py-24 flex flex-col justify-center">
        <div className="section-padding pb-0 md:pt-0">
          <SectionHeading
            eyebrow="Why Prolotus"
            title="The Standard for Premium Grooming"
          />
        </div>
        <div className="overflow-hidden pb-24 md:pb-0">
          <div ref={trackRef} className="flex gap-6 w-max pl-6 md:pl-12 lg:pl-24 pr-6">
            {items.map((card, i) => {
              const Icon = card.icon
              return (
                <div
                  key={i}
                  className="w-72 lg:w-80 flex-shrink-0 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-8 flex flex-col gap-5 hover:border-gold/50 transition-colors duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center">
                    <Icon size={22} className="text-gold" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-[var(--text)] mb-2">{card.title}</h3>
                    <p className="font-sans text-sm text-[var(--text-muted)] leading-relaxed">{card.desc}</p>
                  </div>
                  <div className="mt-auto w-8 h-[1px] bg-gold" />
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
