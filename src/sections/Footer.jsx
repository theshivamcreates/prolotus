import { Instagram, Phone, MapPin, Clock } from 'lucide-react'
import useAppStore from '../store/useAppStore'

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'About', href: '#about' },
]

export default function Footer() {
  const { siteConfig } = useAppStore()
  const contact = siteConfig?.contact || {
    phone: '+91 98765 43210',
    whatsapp: '919876543210',
    address: 'Shop No. 12, Premium Plaza, Mumbai',
    instagram: 'https://instagram.com/prolotussalon',
    hours: [
      { day: 'Mon – Fri', time: '9 AM – 9 PM' },
      { day: 'Saturday', time: '8 AM – 10 PM' },
      { day: 'Sunday', time: '10 AM – 7 PM' },
    ],
  }

  const handleNav = (href) => {
    const id = href.replace('#', '')
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer id="contact" className="bg-[var(--bg-card)] pt-20 pb-8 border-t border-[var(--border)]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-[var(--border)]">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <span className="font-serif text-3xl font-semibold text-[var(--text)]">Prolotus</span>
            <p className="font-sans text-sm text-[var(--text-muted)] leading-relaxed max-w-xs">
              Premium men's grooming salon. Where precision meets style, and every visit is an experience.
            </p>
            <div className="w-10 h-[1px] bg-gold mt-2" />
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-5">
            <h4 className="font-sans text-xs font-semibold tracking-[0.15em] uppercase text-gold">Contact</h4>
            <div className="flex flex-col gap-4">
              <a href={`tel:${contact.phone}`} className="flex items-start gap-3 text-sm font-sans text-[var(--text-muted)] hover:text-[var(--text)] transition-colors">
                <Phone size={14} className="text-gold mt-0.5 flex-shrink-0" />
                {contact.phone}
              </a>
              <div className="flex items-start gap-3 text-sm font-sans text-[var(--text-muted)]">
                <MapPin size={14} className="text-gold mt-0.5 flex-shrink-0" />
                {contact.address}
              </div>
              <a href={contact.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm font-sans text-[var(--text-muted)] hover:text-gold transition-colors">
                <Instagram size={14} className="text-gold flex-shrink-0" />
                @prolotussalon
              </a>
            </div>
          </div>

          {/* Hours */}
          <div className="flex flex-col gap-5">
            <h4 className="font-sans text-xs font-semibold tracking-[0.15em] uppercase text-gold">Hours</h4>
            <div className="flex flex-col gap-3">
              {contact.hours.map((h, i) => (
                <div key={i} className="flex items-start gap-3">
                  <Clock size={13} className="text-gold mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs font-sans text-[var(--text-muted)] uppercase tracking-wide">{h.day}</p>
                    <p className="text-sm font-sans text-[var(--text)]">{h.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-5">
            <h4 className="font-sans text-xs font-semibold tracking-[0.15em] uppercase text-gold">Quick Links</h4>
            <nav className="flex flex-col gap-2">
              {quickLinks.map(link => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleNav(link.href) }}
                  className="text-sm font-sans text-[var(--text-muted)] hover:text-gold transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        {/* Bottom strip */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-xs font-sans text-[var(--text-muted)]">
            © {new Date().getFullYear()} Prolotus. All rights reserved.
          </p>
          <p className="text-xs font-sans text-[var(--text-muted)] opacity-70">
            Designed with premium intent.
          </p>
        </div>
      </div>
    </footer>
  )
}
