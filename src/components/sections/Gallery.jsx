import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react'
import { useLang } from '../../context/LanguageContext'
import ScrollReveal from '../ui/ScrollReveal'
import SectionBadge from '../ui/SectionBadge'

const GRID_SPANS = [
  'col-span-2 row-span-2',
  'col-span-1 row-span-1',
  'col-span-1 row-span-1',
  'col-span-1 row-span-1',
  'col-span-1 row-span-1',
  'col-span-2 row-span-1',
  'col-span-1 row-span-1',
  'col-span-1 row-span-1',
  'col-span-1 row-span-2',
  'col-span-1 row-span-1',
  'col-span-1 row-span-1',
  'col-span-2 row-span-1',
]

function Lightbox({ photos, index, onClose, onPrev, onNext }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-wood-900/98 backdrop-blur-xl flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Close */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 w-10 h-10 rounded-full bg-wood-700/80 flex items-center justify-center text-cream-200 hover:text-gold-400 transition-colors z-50"
      >
        <X size={18} />
      </button>

      {/* Prev */}
      <button
        onClick={e => { e.stopPropagation(); onPrev() }}
        className="absolute left-4 lg:left-8 w-12 h-12 rounded-full bg-wood-700/80 flex items-center justify-center text-cream-200 hover:text-gold-400 transition-colors z-50"
      >
        <ChevronLeft size={22} />
      </button>

      {/* Image */}
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.92 }}
          transition={{ duration: 0.35 }}
          className="max-w-5xl max-h-[80vh] relative"
          onClick={e => e.stopPropagation()}
        >
          <img
            src={photos[index].src}
            alt={photos[index].alt}
            className="max-w-full max-h-[75vh] object-contain rounded-xl shadow-dark-lg"
          />
          <div className="absolute bottom-0 left-0 right-0 p-4 text-center">
            <p className="text-cream-300/80 text-sm font-sans">{photos[index].caption}</p>
            <p className="text-stone-600 text-xs mt-1">{index + 1} / {photos.length}</p>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Next */}
      <button
        onClick={e => { e.stopPropagation(); onNext() }}
        className="absolute right-4 lg:right-8 w-12 h-12 rounded-full bg-wood-700/80 flex items-center justify-center text-cream-200 hover:text-gold-400 transition-colors z-50"
      >
        <ChevronRight size={22} />
      </button>
    </motion.div>
  )
}

export default function Gallery() {
  const { t } = useLang()
  const photos = t.gallery.photos
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const openLightbox = (i) => setLightboxIndex(i)
  const closeLightbox = () => setLightboxIndex(null)
  const prevPhoto = () => setLightboxIndex(i => (i - 1 + photos.length) % photos.length)
  const nextPhoto = () => setLightboxIndex(i => (i + 1) % photos.length)

  return (
    <section id="gallery" className="py-24 lg:py-32 bg-wood-900 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-800/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <ScrollReveal>
            <SectionBadge>{t.gallery.badge}</SectionBadge>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-serif text-cream-100 mt-4" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
              {t.gallery.title}{' '}
              <span
                className="italic"
                style={{
                  background: 'linear-gradient(135deg, #C8963E, #F0C87A)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                {t.gallery.titleAccent}
              </span>
            </h2>
            <p className="text-stone-400 font-sans text-base max-w-md mx-auto mt-3">{t.gallery.subtitle}</p>
          </ScrollReveal>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 auto-rows-[160px]">
          {photos.map((photo, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
              className={`relative cursor-pointer overflow-hidden rounded-xl group ${GRID_SPANS[i] || ''}`}
              onClick={() => openLightbox(i)}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-wood-900/0 group-hover:bg-wood-900/40 transition-all duration-400" />
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <div className="w-10 h-10 rounded-full bg-gold-500/80 backdrop-blur-sm flex items-center justify-center">
                  <ZoomIn size={18} className="text-wood-900" />
                </div>
              </motion.div>
              <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-wood-900/80 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-400">
                <p className="text-cream-200 text-xs font-sans">{photo.caption}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            photos={photos}
            index={lightboxIndex}
            onClose={closeLightbox}
            onPrev={prevPhoto}
            onNext={nextPhoto}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
