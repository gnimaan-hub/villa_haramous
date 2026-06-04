import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Waves, UtensilsCrossed, Target, Coffee } from 'lucide-react'
import { useLang } from '../../context/LanguageContext'
import ScrollReveal from '../ui/ScrollReveal'
import SectionBadge from '../ui/SectionBadge'

const ICONS = { Waves, UtensilsCrossed, Target, Coffee }

export default function Amenities() {
  const { t } = useLang()
  const [active, setActive] = useState(0)
  const items = t.amenities.items

  return (
    <section id="amenities" className="py-24 lg:py-32 bg-stone-900 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-800/40 to-transparent" />

      {/* Background image echo */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.07 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 pointer-events-none"
        >
          <img src={items[active].image} alt="" className="w-full h-full object-cover" />
        </motion.div>
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-16">
          <ScrollReveal>
            <SectionBadge>{t.amenities.badge}</SectionBadge>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-serif text-cream-100 mt-4" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
              {t.amenities.title}{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #C8963E, #F0C87A)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                {t.amenities.titleAccent}
              </span>
            </h2>
            <p className="text-stone-400 font-sans text-base max-w-md mx-auto mt-3">{t.amenities.subtitle}</p>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          {/* Tab list */}
          <ScrollReveal className="lg:col-span-2">
            <div className="flex flex-col gap-2">
              {items.map((item, i) => {
                const Icon = ICONS[item.icon]
                const isActive = i === active
                return (
                  <motion.button
                    key={item.id}
                    onClick={() => setActive(i)}
                    whileHover={{ x: isActive ? 0 : 6 }}
                    className={`relative flex items-center gap-4 px-5 py-4 rounded-xl text-left transition-all duration-400 ${
                      isActive
                        ? 'bg-gold-gradient shadow-gold'
                        : 'bg-wood-800/60 border border-wood-700/40 hover:border-gold-800/40'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                      isActive ? 'bg-wood-900/30' : 'bg-wood-700'
                    }`}>
                      <Icon size={18} className={isActive ? 'text-wood-900' : 'text-gold-500'} />
                    </div>
                    <div>
                      <div className={`font-serif text-base font-medium ${isActive ? 'text-wood-900' : 'text-cream-200'}`}>
                        {item.name}
                      </div>
                    </div>
                    {isActive && (
                      <motion.div
                        layoutId="amenity-indicator"
                        className="absolute right-4 w-2 h-2 rounded-full bg-wood-900/40"
                      />
                    )}
                  </motion.button>
                )
              })}
            </div>
          </ScrollReveal>

          {/* Content panel */}
          <ScrollReveal delay={0.2} className="lg:col-span-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-2xl overflow-hidden shadow-dark-lg relative"
              >
                <div className="relative h-72 lg:h-96 overflow-hidden">
                  <motion.img
                    key={items[active].image}
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.8 }}
                    src={items[active].image}
                    alt={items[active].name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-wood-900 via-wood-900/20 to-transparent" />
                </div>

                <div className="p-6 bg-wood-800 border border-wood-700/50 rounded-b-2xl">
                  <div className="flex items-center gap-3 mb-3">
                    {(() => {
                      const Icon = ICONS[items[active].icon]
                      return <Icon size={20} className="text-gold-500" />
                    })()}
                    <h3 className="font-serif text-cream-100 text-xl">{items[active].name}</h3>
                  </div>
                  <p className="text-stone-300 font-sans text-sm leading-relaxed">{items[active].description}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
