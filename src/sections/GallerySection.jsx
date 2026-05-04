import { useState, useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import PremiumButton from '../components/PremiumButton'
import useAppStore from '../store/useAppStore'

const CATEGORIES = ['All', 'Haircuts', 'Fades', 'Beards', 'Interior']

function Lightbox({ images, index, onClose, onPrev, onNext }) {
  return ( 
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[90] bg-black/95 flex items-center justify-center"
        onClick={onClose}
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-white/70 hover:text-white"
          aria-label="Close lightbox"
        >
          <X size={28} />
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); onPrev() }}
          className="absolute left-4 text-white/70 hover:text-white"
          aria-label="Previous image"
        >
          <ChevronLeft size={40} />
        </button>
        <motion.img
          key={index}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          src={images[index]?.image}
          alt={images[index]?.alt}
          className="max-h-[85vh] max-w-[85vw] object-contain rounded-xl"
          onClick={(e) => e.stopPropagation()}
        />
        <button
          onClick={(e) => { e.stopPropagation(); onNext() }}
          className="absolute right-4 text-white/70 hover:text-white"
          aria-label="Next image"
        >
          <ChevronRight size={40} />
        </button>
        <p className="absolute bottom-6 text-xs text-white/40 font-sans tracking-widest">
          {index + 1} / {images.length}
        </p>
      </motion.div>
    </AnimatePresence>
  )
}

export default function GallerySection() {
  const { gallery } = useAppStore()
  const [activeCategory, setActiveCategory] = useState('All')
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const [showAllPhotos, setShowAllPhotos] = useState(false)
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768)

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const filtered = activeCategory === 'All'
    ? gallery
    : gallery.filter(g => g.category === activeCategory)

  // Reset showAll when changing categories
  const handleCategoryClick = (cat) => {
    setActiveCategory(cat)
    setShowAllPhotos(false)
  }

  const limit = showAllPhotos ? undefined : (isMobile ? 4 : 8)
  const displayed = filtered.slice(0, limit)
  const hasMore = filtered.length > (isMobile ? 4 : 8)

  const openLightbox = useCallback((i) => setLightboxIndex(i), [])
  const closeLightbox = useCallback(() => setLightboxIndex(null), [])
  const goPrev = useCallback(() => setLightboxIndex(i => (i - 1 + filtered.length) % filtered.length), [filtered.length])
  const goNext = useCallback(() => setLightboxIndex(i => (i + 1) % filtered.length), [filtered.length])

  return (
    <section id="gallery" className="section-padding bg-[var(--bg-card)]">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Our Work"
          title="The Prolotus Studio"
          subtitle="Every photo is a testament to precision, craft, and premium finish."
          center
        />

        {/* Category Filter */}
        <div className="flex overflow-x-auto gap-2 md:flex-wrap md:justify-center mb-10 pb-4 px-6 md:px-0 snap-x [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => handleCategoryClick(cat)}
              className={`flex-shrink-0 snap-start px-5 py-2 rounded-full text-xs font-semibold font-sans tracking-wide border transition-all duration-300 ${activeCategory === cat
                  ? 'bg-gold text-primary border-gold'
                  : 'border-[var(--border)] text-[var(--text-muted)] hover:border-gold/50 hover:text-[var(--text)]'
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid / Slider */}
        <div className={`
          overflow-x-auto md:block md:columns-3 lg:columns-4 px-6 md:px-0 pb-8 snap-x [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]
          ${showAllPhotos && isMobile
            ? 'grid grid-rows-2 grid-flow-col auto-cols-[75vw] gap-4'
            : 'flex gap-4 md:space-y-4'
          }
        `}>
          {displayed.map((item, i) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              onClick={() => openLightbox(i)}
              className={`md:w-auto md:break-inside-avoid relative overflow-hidden rounded-2xl cursor-pointer group snap-center ${showAllPhotos && isMobile ? 'w-full h-full' : 'flex-shrink-0 w-[80vw]'
                }`}
            >
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                className={`w-full object-cover transition-all duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0 ${showAllPhotos && isMobile ? 'h-[30vh]' : ''
                  }`}
                onError={(e) => {
                  const div = document.createElement('div')
                  div.style.cssText = 'width:100%;height:200px;background:linear-gradient(135deg,#1E1E1E,#2A2A2A);border-radius:1rem'
                  e.target.parentElement.replaceChild(div, e.target)
                }}
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-500 flex items-end p-4">
                <span className="text-white text-xs font-sans font-semibold tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300 uppercase">
                  Prolotus Studio
                </span>
              </div>
              {/* Shine sweep */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                style={{
                  background: 'linear-gradient(105deg, transparent 40%, rgba(197,160,89,0.15) 50%, transparent 60%)',
                  backgroundSize: '200% 100%',
                }}
              />
            </motion.div>
          ))}
        </div>

        {/* See All Button */}
        {!showAllPhotos && hasMore && (
          <div className="flex justify-center mt-4">
            <PremiumButton
              onClick={() => setShowAllPhotos(true)}
              variant="secondary"
            >
              See All Photos
            </PremiumButton>
          </div>
        )}
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          images={filtered}
          index={lightboxIndex}
          onClose={closeLightbox}
          onPrev={goPrev}
          onNext={goNext}
        />
      )}
    </section>
  )
}
