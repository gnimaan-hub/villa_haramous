import { useState, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Check, ArrowRight, Maximize2 } from 'lucide-react'
import { useLang } from '../../context/LanguageContext'
import ScrollReveal from '../ui/ScrollReveal'
import SectionBadge from '../ui/SectionBadge'

function RoomCard({ room, index, t }) {
  const cardRef = useRef(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [glare, setGlare] = useState({ x: 50, y: 50 })
  const [hovered, setHovered] = useState(false)

  const handleMouseMove = useCallback((e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const rotateY =  ((x / rect.width)  - 0.5) * 14   // −7 → +7 deg
    const rotateX = -((y / rect.height) - 0.5) * 10   // −5 → +5 deg
    setTilt({ x: rotateX, y: rotateY })
    setGlare({ x: (x / rect.width) * 100, y: (y / rect.height) * 100 })
  }, [])

  const handleMouseLeave = useCallback(() => {
    setHovered(false)
    setTilt({ x: 0, y: 0 })
  }, [])

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="relative group rounded-2xl overflow-hidden bg-wood-800 flex flex-col cursor-pointer"
      style={{
        transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${hovered ? 1.025 : 1})`,
        transition: hovered
          ? 'transform 0.08s linear, box-shadow 0.3s ease'
          : 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.4s ease',
        boxShadow: hovered
          ? '0 24px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(200,150,62,0.35), 0 8px 30px rgba(200,150,62,0.2)'
          : '0 4px 20px rgba(0,0,0,0.3), 0 0 0 1px rgba(255,255,255,0.05)',
        transformStyle: 'preserve-3d',
        willChange: 'transform',
      }}
    >
      {/* ── Reflet glare (suit la souris) ── */}
      <div
        className="absolute inset-0 z-20 pointer-events-none rounded-2xl transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,245,210,0.18) 0%, rgba(255,240,180,0.08) 40%, transparent 70%)`,
        }}
      />

      {/* ── Bordure dorée animée au survol ── */}
      <div
        className="absolute inset-0 z-20 pointer-events-none rounded-2xl transition-opacity duration-400"
        style={{
          opacity: hovered ? 1 : 0,
          background: `linear-gradient(135deg, rgba(200,150,62,0.15) 0%, transparent 60%)`,
        }}
      />

      {/* Badge */}
      {room.badge && (
        <div className="absolute top-4 left-4 z-30 px-3 py-1 rounded-full bg-gold-500 text-wood-900 text-xs font-sans font-bold tracking-wide shadow-gold">
          {room.badge}
        </div>
      )}

      {/* ── Image ── */}
      <div className="relative h-60 overflow-hidden rounded-t-2xl">
        <img
          src={room.image}
          alt={room.name}
          className="w-full h-full object-cover"
          style={{
            transform: `scale(${hovered ? 1.07 : 1}) translateZ(0)`,
            transition: 'transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        />
        {/* Gradient bas d'image */}
        <div className="absolute inset-0 bg-card-gradient" />

        {/* Taille de la chambre */}
        <div className="absolute bottom-4 left-4 flex items-center gap-1.5 text-cream-200 text-xs font-sans">
          <Maximize2 size={11} className="text-gold-400" />
          {room.size}
        </div>

        {/* Ligne dorée en bas de l'image qui se révèle au survol */}
        <div
          className="absolute bottom-0 left-0 h-0.5 bg-gold-gradient transition-all duration-500"
          style={{ width: hovered ? '100%' : '0%' }}
        />
      </div>

      {/* ── Contenu ── */}
      <div className="p-6 flex flex-col flex-1">
        {/* Titre + Prix */}
        <div className="flex items-start justify-between mb-3 gap-2">
          <h3 className="font-serif text-cream-100 text-xl leading-tight">{room.name}</h3>

          <div className="text-right shrink-0">
            <div className="flex items-baseline gap-0.5 justify-end">
              <span className="text-gold-400 font-serif text-2xl leading-none">{room.priceDJF}</span>
              <span className="text-gold-600 text-sm font-sans font-medium ml-0.5">FDJ</span>
            </div>
            <div className="text-stone-500 text-xs font-sans mt-0.5">
              (~${room.price}) {t.rooms.perNight}
            </div>
          </div>
        </div>

        <p className="text-stone-400 text-sm font-sans leading-relaxed mb-5 flex-1">
          {room.description}
        </p>

        {/* Features */}
        <div className="grid grid-cols-2 gap-1.5 mb-6">
          {room.features.map((f, i) => (
            <div key={i} className="flex items-center gap-2 text-stone-300 text-xs font-sans">
              <Check size={11} className="text-gold-500 shrink-0" />
              {f}
            </div>
          ))}
        </div>

        {/* Bouton réserver */}
        <button
          onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
          className="w-full py-3 flex items-center justify-center gap-2 rounded-xl border font-sans text-sm font-medium transition-all duration-300 group/btn"
          style={{
            background: hovered ? 'linear-gradient(135deg, #C8963E 0%, #E8B86D 50%, #C8963E 100%)' : 'transparent',
            borderColor: hovered ? 'transparent' : 'rgba(200,150,62,0.3)',
            color: hovered ? '#1A0E08' : '#E8B86D',
          }}
        >
          {t.rooms.book}
          <ArrowRight
            size={14}
            style={{ transform: hovered ? 'translateX(4px)' : 'translateX(0)', transition: 'transform 0.3s' }}
          />
        </button>
      </div>
    </motion.div>
  )
}

export default function Rooms() {
  const { t } = useLang()

  return (
    <section id="rooms" className="py-24 lg:py-32 bg-wood-900 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-800/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <ScrollReveal>
            <SectionBadge>{t.rooms.badge}</SectionBadge>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-serif text-cream-100 mt-4 mb-3" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
              {t.rooms.title}
            </h2>
            <p className="text-stone-400 font-sans text-base max-w-md mx-auto">{t.rooms.subtitle}</p>
          </ScrollReveal>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.rooms.items.map((room, i) => (
            <RoomCard key={room.id} room={room} index={i} t={t} />
          ))}
        </div>
      </div>
    </section>
  )
}
