import { useEffect, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ChevronDown, Star } from 'lucide-react'
import { useLang } from '../../context/LanguageContext'

const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 3 + 1,
  delay: Math.random() * 4,
  duration: Math.random() * 4 + 5,
}))

function FloatingParticle({ x, y, size, delay, duration }) {
  return (
    <motion.div
      className="absolute rounded-full bg-gold-400/40 pointer-events-none"
      style={{ left: `${x}%`, top: `${y}%`, width: size, height: size }}
      animate={{ y: [-15, 15, -15], opacity: [0.2, 0.8, 0.2] }}
      transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut' }}
    />
  )
}

export default function Hero() {
  const { t } = useLang()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  const scrollDown = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
  }

  const titleWords = t.hero.title.split(' ')

  return (
    <section id="hero" ref={ref} className="relative h-screen min-h-[600px] overflow-hidden flex items-center justify-center">

      {/* Parallax background */}
      <motion.div className="absolute inset-0" style={{ y }}>
        <img
          src="/images/hotel.jpg"
          alt="The Villa Haramous"
          className="w-full h-[120%] object-cover object-center"
          style={{ filter: 'brightness(1.15) contrast(1.05)' }}
        />
        {/* Overlay réduit pour moins assombrir */}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(26,14,8,0.15) 0%, rgba(26,14,8,0.45) 100%)' }} />
        <div className="absolute inset-0 bg-gradient-to-r from-wood-900/40 via-transparent to-transparent" />

        {/* ── Vague de lumière ── */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            className="absolute inset-y-0"
            style={{
              width: '80%',
              background: 'linear-gradient(105deg, transparent 0%, transparent 30%, rgba(255,248,220,0.13) 42%, rgba(255,252,235,0.22) 50%, rgba(255,248,220,0.13) 58%, transparent 70%, transparent 100%)',
              mixBlendMode: 'screen',
            }}
            animate={{ x: ['-120%', '220%'] }}
            transition={{
              duration: 2.6,
              repeat: Infinity,
              repeatDelay: 3.5,
              ease: [0.4, 0, 0.55, 1],
            }}
          />
        </div>

        {/* ── Reflet lumineux vertical (lumière ambiante) ── */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 70% 50% at 60% 30%, rgba(255,240,180,0.10) 0%, transparent 70%)' }}
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>

      {/* Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {PARTICLES.map(p => <FloatingParticle key={p.id} {...p} />)}
      </div>

      {/* Grain texture */}
      <div
        className="absolute inset-0 pointer-events-none mix-blend-overlay opacity-20 animate-grain"
        style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 512 512\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.75\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\' opacity=\'1\'/%3E%3C/svg%3E")',
          backgroundSize: '256px',
        }}
      />

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 text-center px-6 max-w-4xl mx-auto"
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-2 mb-6"
        >
          <div className="h-px w-8 bg-gold-500/60" />
          <div className="flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-gold-600/30 bg-wood-900/30 backdrop-blur-sm">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={10} className="fill-gold-500 text-gold-500" />
            ))}
            <span className="text-gold-300 text-xs font-sans ml-1 tracking-widest">{t.hero.badge}</span>
          </div>
          <div className="h-px w-8 bg-gold-500/60" />
        </motion.div>

        {/* Main title */}
        <div className="mb-4 overflow-hidden">
          <motion.h1
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-cream-100 leading-none"
            style={{ fontSize: 'clamp(3.5rem, 10vw, 8rem)' }}
          >
            {t.hero.title}{' '}
            <span
              className="italic"
              style={{
                background: 'linear-gradient(135deg, #C8963E, #F0C87A, #C8963E)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              {t.hero.titleAccent}
            </span>
          </motion.h1>
        </div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-cream-300/80 font-display italic text-xl md:text-2xl mb-10 max-w-xl mx-auto leading-relaxed"
        >
          {t.hero.tagline}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 8px 40px rgba(200,150,62,0.5)' }}
            whileTap={{ scale: 0.97 }}
            onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 bg-gold-gradient text-wood-900 font-sans font-semibold text-sm tracking-wide rounded-full shadow-gold transition-all duration-300"
          >
            {t.hero.cta}
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 border border-cream-100/30 text-cream-100 font-sans font-medium text-sm tracking-wide rounded-full backdrop-blur-sm hover:bg-cream-100/10 transition-all duration-300"
          >
            {t.hero.ctaGallery}
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        onClick={scrollDown}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-cream-200/60 hover:text-gold-400 transition-colors group"
      >
        <span className="text-xs font-sans tracking-[0.2em] uppercase">{t.hero.scroll}</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <ChevronDown size={20} />
        </motion.div>
      </motion.button>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-wood-900 to-transparent pointer-events-none" />
    </section>
  )
}
