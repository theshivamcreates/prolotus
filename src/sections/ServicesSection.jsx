import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import useAppStore from '../store/useAppStore'
import { getDefaultWALink } from '../utils/whatsapp'

function ServiceCard({ service, index }) {
  const waLink = getDefaultWALink(service.whatsappText || `Hi Prolotus, I'd like to book ${service.title}.`)
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative overflow-hidden rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] hover:border-gold/50 transition-colors transition-shadow duration-400 cursor-pointer shadow-sm hover:shadow-gold"
    >
      {/* Image */}
      <div className="overflow-hidden aspect-[16/10] relative">
        <img
          src={service.image}
          alt={`${service.title} at Prolotus salon`}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
          onError={(e) => {
            e.target.style.display = 'none'
            e.target.parentElement.style.background = 'linear-gradient(135deg, #1E1E1E 0%, #2A2A2A 100%)'
          }}
        />
        {/* Gold line reveal */}
        <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gold transition-all duration-500 group-hover:w-full" />
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col gap-3">
        <div className="flex justify-between items-start">
          <h3 className="font-serif text-xl font-semibold text-[var(--text)] group-hover:text-gold transition-colors duration-300">
            {service.title}
          </h3>
          <span className="font-sans text-gold font-bold text-sm">{service.price}</span>
        </div>
        <p className="font-sans text-sm text-[var(--text-muted)] leading-relaxed">{service.desc}</p>

        {/* CTA */}
        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Book ${service.title} on WhatsApp`}
          className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold font-sans text-gold tracking-wide group/link"
        >
          Book This Service
          <ArrowUpRight size={13} className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
        </a>
      </div>
    </motion.div>
  )
}

export default function ServicesSection() {
  const { services } = useAppStore()
  const visible = services.filter(s => s.visible !== false)

  return (
    <section id="services" className="section-padding bg-[var(--bg-card)]">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="What We Offer"
          title="Premium Grooming Services"
          subtitle="Each service is crafted with precision and delivered with the highest standards of quality and hygiene."
          center
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
