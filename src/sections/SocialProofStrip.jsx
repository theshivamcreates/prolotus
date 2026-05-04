const MARQUEE_TEXT = [
  '1500+ Happy Clients',
  'Premium Styling',
  '5 Star Rated',
  'Hygienic Setup',
  'Modern Trends',
  'Expert Stylists',
  'Premium Products',
]

const items = [...MARQUEE_TEXT, ...MARQUEE_TEXT]

export default function SocialProofStrip() {
  return (
    <div className="relative overflow-hidden border-y border-[var(--border)] bg-[var(--bg-card)] py-4">
      <div className="flex animate-marquee whitespace-nowrap w-max" style={{ animationDuration: '30s' }}>
        {items.map((text, i) => (
          <span key={i} className="inline-flex items-center gap-4 mx-8">
            <span className="font-sans text-xs md:text-sm font-semibold tracking-widest text-[var(--text-muted)] uppercase">
              {text}
            </span>
            <span className="w-1 h-1 rounded-full bg-gold flex-shrink-0" />
          </span>
        ))}
      </div>
    </div>
  )
}
