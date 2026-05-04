import { motion } from 'framer-motion'
import PremiumButton from '../components/PremiumButton'
import { getDefaultWALink } from '../utils/whatsapp'

export default function WhatsAppCTA() {
  return (
    <section className="section-padding bg-[var(--bg)] relative overflow-hidden">
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: 'radial-gradient(circle at 30% 50%, #C5A059 0%, transparent 55%), radial-gradient(circle at 70% 50%, #C5A059 0%, transparent 55%)',
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 40px, rgba(197,160,89,0.3) 40px, rgba(197,160,89,0.3) 41px),
            repeating-linear-gradient(90deg, transparent, transparent 40px, rgba(197,160,89,0.3) 40px, rgba(197,160,89,0.3) 41px)`,
        }}
      />

      <div className="relative max-w-3xl mx-auto text-center flex flex-col items-center gap-8">
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-gold font-sans text-xs font-semibold tracking-[0.2em] uppercase"
        >
          Let's Connect
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-serif text-4xl md:text-6xl font-semibold text-[var(--text)] leading-tight"
        >
          Your Next Look Starts Here
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-[var(--text-muted)] font-sans text-base max-w-md"
        >
          Message us directly for instant booking. No forms, no waiting — just a quick chat.
        </motion.p>

        {/* CTA with pulse ring */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3, type: 'spring' }}
          className="relative"
        >
          {/* Pulse rings */}
          <span className="absolute inset-0 rounded-full animate-pulse_ring border border-gold/40 scale-125" />
          <span className="absolute inset-0 rounded-full animate-pulse_ring border border-gold/20 scale-150" style={{ animationDelay: '0.6s' }} />
          <PremiumButton
            href={getDefaultWALink("Hi Prolotus, I'd like to book an appointment.")}
            variant="primary"
            aria-label="Book appointment on WhatsApp"
          >
            Chat on WhatsApp
          </PremiumButton>
        </motion.div>
      </div>
    </section>
  )
}
