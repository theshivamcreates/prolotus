import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const variants = {
  primary: 'bg-gold text-primary hover:bg-gold-light',
  secondary: 'border border-gold text-gold hover:bg-gold hover:text-primary',
  white: 'bg-white text-primary hover:bg-gray-100',
  dark: 'bg-primary text-white dark:bg-white dark:text-primary',
}

export default function PremiumButton({
  children,
  variant = 'primary',
  href,
  onClick,
  showArrow = true,
  className = '',
  ...props
}) {
  const base =
    'inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-sans font-semibold text-sm tracking-wide transition-all duration-300 group relative overflow-hidden'

  const content = (
    <>
      <span className="relative z-10">{children}</span>
      {showArrow && (
        <ArrowRight
          size={15}
          className="relative z-10 transition-transform duration-300 group-hover:translate-x-1"
        />
      )}
    </>
  )

  const Tag = href ? 'a' : 'button'

  return (
    <motion.div
      whileHover={{ y: -2, boxShadow: '0 8px 30px rgba(197,160,89,0.35)' }}
      whileTap={{ scale: 0.97 }}
      className="inline-block"
    >
      <Tag
        href={href}
        target={href ? '_blank' : undefined}
        rel={href ? 'noopener noreferrer' : undefined}
        onClick={onClick}
        className={`${base} ${variants[variant]} ${className}`}
        {...props}
      >
        {content}
      </Tag>
    </motion.div>
  )
}
