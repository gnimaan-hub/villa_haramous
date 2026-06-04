import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useLang } from '../../context/LanguageContext'
import ScrollReveal from '../ui/ScrollReveal'
import SectionBadge from '../ui/SectionBadge'

function CounterStat({ number, label, delay }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      className="text-center"
    >
      <motion.div
        initial={{ scale: 0.5 }}
        animate={inView ? { scale: 1 } : {}}
        transition={{ duration: 0.5, delay: delay + 0.1, type: 'spring', bounce: 0.4 }}
        className="font-serif text-gold-400 mb-1"
        style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)' }}
      >
        {number}
      </motion.div>
      <div className="text-stone-400 text-sm font-sans tracking-wide">{label}</div>
    </motion.div>
  )
}

export default function About() {
  const { t } = useLang()

  return (
    <section id="about" className="py-24 lg:py-32 bg-wood-900 relative overflow-hidden">

      {/* Decorative arcs inspired by the corridor niches */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-gold-900/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-gold-800/8 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Image side */}
          <ScrollReveal>
            <div className="relative">
              {/* Main image */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.6 }}
                className="relative rounded-2xl overflow-hidden shadow-dark-lg"
              >
                <img
                  src="/images/couloir.jpg"
                  alt="Couloir The Villa Haramous"
                  className="w-full h-[480px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-wood-900/40 to-transparent" />
              </motion.div>

              {/* Floating overlay card */}
              <motion.div
                initial={{ opacity: 0, x: 30, y: 30 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="absolute -bottom-6 -right-6 w-48 rounded-xl overflow-hidden shadow-dark-lg border border-gold-800/30"
              >
                <img
                  src="/images/escalier.jpg"
                  alt="Escalier The Villa Haramous"
                  className="w-full h-36 object-cover"
                />
              </motion.div>

              {/* Gold accent line */}
              <div className="absolute -left-4 top-8 bottom-8 w-px bg-gradient-to-b from-transparent via-gold-600 to-transparent" />
            </div>
          </ScrollReveal>

          {/* Text side */}
          <div>
            <ScrollReveal>
              <SectionBadge>{t.about.badge}</SectionBadge>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <h2 className="font-serif text-cream-100 mt-4 mb-2 leading-tight"
                style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
                {t.about.title}
              </h2>
              <p className="font-display italic text-gold-500 text-lg mb-6">{t.about.subtitle}</p>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <p className="text-stone-300 font-sans leading-relaxed mb-4 text-base">
                {t.about.p1}
              </p>
              <p className="text-stone-400 font-sans leading-relaxed text-base">
                {t.about.p2}
              </p>
            </ScrollReveal>

            {/* Stats */}
            <ScrollReveal delay={0.3}>
              <div className="grid grid-cols-4 gap-4 mt-10 pt-8 border-t border-wood-700/50">
                {t.about.stats.map((s, i) => (
                  <CounterStat key={i} number={s.number} label={s.label} delay={0.3 + i * 0.1} />
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.4}>
              <motion.button
                whileHover={{ scale: 1.03, x: 4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => document.getElementById('rooms')?.scrollIntoView({ behavior: 'smooth' })}
                className="mt-8 inline-flex items-center gap-3 text-gold-400 font-sans font-medium text-sm tracking-wide hover:text-gold-300 transition-colors group"
              >
                <span>{t.about.discover}</span>
                <motion.div
                  animate={{ x: [0, 4, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                  className="w-8 h-px bg-gold-500 group-hover:w-12 transition-all duration-300"
                />
                <div className="w-2 h-2 rounded-full bg-gold-500" />
              </motion.button>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
