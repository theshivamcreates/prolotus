import { Sun, Moon } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import useAppStore from '../store/useAppStore'

export default function ThemeToggle({ className = '' }) {
  const { isDark, toggleTheme } = useAppStore()

  return (
    <motion.button
      onClick={toggleTheme}
      whileTap={{ scale: 0.9 }}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`relative w-12 h-6 rounded-full border border-[var(--border)] bg-[var(--bg-card)] flex items-center px-1 transition-all duration-300 ${className}`}
    >
      <motion.div
        layout
        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        className={`w-4 h-4 rounded-full bg-gold flex items-center justify-center ${isDark ? 'ml-auto' : 'ml-0'}`}
      />
      <span className="sr-only">{isDark ? 'Dark' : 'Light'}</span>
    </motion.button>
  )
}
