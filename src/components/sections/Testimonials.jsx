import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react'
import { useLang } from '../../context/LanguageContext'
import ScrollReveal from '../ui/ScrollReveal'
import SectionBadge from '../ui/SectionBadge'

export default function Testimonials() {
  const { t } = useLang()
  const items = t.testimonials.items
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)

  useEffect(() => {
    const id = setInterval(() => {
      setDirection(1)
      setCurrent(c => (c + 1) % items.length)
    }, 6000)
    return () => clearInterval(id)
  }, [items.length])

  const go = (i) => {
    setDirection(i > current ? 1 : -1)
    setCurrent(i)
  }
  const prev = () => { setDirection(-1); setCurrent(c => (c - 1 + items.length) % items.length) }
  const next = () => { setDirection(1); setCurrent(c => (c + 1) % items.length) }

  const variants = {
    enter:  (d) => ({ opacity: 0, x: d * 60 }),
    center: { opacity: 1, x: 0 },
    exit:   (d) => ({ opacity: 0, x: d * -60 }),
  }

  return (
    <section id="testimonials" className="py-24 lg:py-32 bg-stone-900 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-800/40 to-transparent" />

      {/* Decorative quote mark */}
      <div className="absolute top-24 right-12 text-gold-900/30 pointer-events-none select-none"
        style={{ fontSize: '20rem', fontFamily: 'Georgia, serif', lineHeight: 1 }}>
        "
      </div>

      <div className="max-w-4xl mx-auto px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-16">
          <ScrollReveal>
            <SectionBadge>{t.testimonials.badge}</SectionBadge>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-serif text-cream-100 mt-4" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
              {t.testimonials.title}{' '}
              <span
                className="italic"
                style={{
                  background: 'linear-gradient(135deg, #C8963E, #F0C87A)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                {t.testimonials.titleAccent}
              </span>
            </h2>
            <p className="text-stone-400 font-sans text-base mt-3">{t.testimonials.subtitle}</p>
          </ScrollReveal>
        </div>

        {/* Carousel */}
        <ScrollReveal delay={0.2}>
          <div className="relative">
            <AnimatePresence custom={direction} mode="wait">
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="bg-wood-800/60 border border-wood-700/40 rounded-2xl p-8 lg:p-10"
              >
                {/* Quote icon */}
                <Quote size={32} className="text-gold-600/40 mb-6" />

                {/* Stars */}
                <div className="flex gap-1 mb-5">
                  {[...Array(items[current].rating)].map((_, i) => (
                    <Star key={i} size={16} className="fill-gold-500 text-gold-500" />
                  ))}
                </div>

                {/* Text */}
                <p className="text-cream-200 font-display text-lg lg:text-xl italic leading-relaxed mb-8">
                  "{items[current].text}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gold-gradient flex items-center justify-center shadow-gold">
                    <span className="font-serif text-wood-900 font-bold text-sm">{items[current].avatar}</span>
                  </div>
                  <div>
                    <div className="font-serif text-cream-100 font-medium">{items[current].name}</div>
                    <div className="text-stone-400 text-sm font-sans">{items[current].origin}</div>
                  </div>
                  <div className="ml-auto text-stone-600 text-sm font-sans">{items[current].date}</div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-6">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full bg-wood-800 border border-wood-700/50 flex items-center justify-center text-stone-400 hover:text-gold-400 hover:border-gold-700/40 transition-all"
              >
                <ChevronLeft size={18} />
              </button>

              <div className="flex gap-2">
                {items.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => go(i)}
                    className={`transition-all duration-400 rounded-full ${
                      i === current
                        ? 'w-6 h-2 bg-gold-500'
                        : 'w-2 h-2 bg-wood-600 hover:bg-wood-500'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                className="w-10 h-10 rounded-full bg-wood-800 border border-wood-700/50 flex items-center justify-center text-stone-400 hover:text-gold-400 hover:border-gold-700/40 transition-all"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
