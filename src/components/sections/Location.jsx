import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, Navigation } from 'lucide-react'
import { useLang } from '../../context/LanguageContext'
import ScrollReveal from '../ui/ScrollReveal'
import SectionBadge from '../ui/SectionBadge'

export default function Location() {
  const { t, lang } = useLang()
  const loc = t.location

  return (
    <section id="location" className="py-24 lg:py-32 bg-stone-900 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-800/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <ScrollReveal>
            <SectionBadge>{loc.badge}</SectionBadge>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-serif text-cream-100 mt-4" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
              {loc.title}
            </h2>
            <p className="text-stone-400 font-sans text-base mt-3 max-w-xl mx-auto">{loc.subtitle}</p>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Map placeholder */}
          <ScrollReveal>
            <div className="rounded-2xl overflow-hidden shadow-dark-lg border border-wood-700/40 relative h-96 bg-wood-800">
              <iframe
                title="The Villa Haramous - Localisation"
                width="100%"
                height="100%"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7634.9!2d43.1538!3d11.5892!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1602d541c5a17a5f%3A0x0!2sHaramous%2C+Djibouti!5e0!3m2!1sfr!2sfr!4v1620000000000"
                className="w-full h-full border-0"
                style={{ filter: 'invert(90%) hue-rotate(180deg) saturate(0.7)' }}
              />
              {/* Pin overlay */}
              <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                  className="flex flex-col items-center"
                >
                </motion.div>
              </div>
              {/* Label */}
              <div className="absolute bottom-4 left-4 bg-wood-900/90 backdrop-blur-sm rounded-xl px-4 py-2.5 border border-gold-800/30">
                <div className="flex items-center gap-2">
                  <MapPin size={14} className="text-gold-500" />
                  <span className="text-cream-200 text-xs font-sans font-medium">Haramous, Djibouti</span>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Info */}
          <div className="flex flex-col gap-6">
            {/* Address card */}
            <ScrollReveal delay={0.1}>
              <div className="bg-wood-800/60 border border-wood-700/40 rounded-2xl p-6">
                <h3 className="font-serif text-cream-100 text-lg mb-4">The Villa Haramous</h3>
                <div className="flex flex-col gap-3">
                  <div className="flex items-start gap-3">
                    <MapPin size={16} className="text-gold-500 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-cream-200 text-sm font-sans">{loc.address}</div>
                      <div className="text-stone-500 text-xs">{loc.country}</div>
                    </div>
                  </div>
                  <a href={`tel:${loc.phone}`} className="flex items-center gap-3 hover:text-gold-400 transition-colors group">
                    <Phone size={16} className="text-gold-500 shrink-0" />
                    <span className="text-cream-200 text-sm font-sans group-hover:text-gold-400 transition-colors">{loc.phone}</span>
                  </a>
                  <a href={`mailto:${loc.email}`} className="flex items-center gap-3 hover:text-gold-400 transition-colors group">
                    <Mail size={16} className="text-gold-500 shrink-0" />
                    <span className="text-cream-200 text-sm font-sans group-hover:text-gold-400 transition-colors">{loc.email}</span>
                  </a>
                  <div className="flex items-center gap-3">
                    <Clock size={16} className="text-gold-500 shrink-0" />
                    <span className="text-stone-300 text-sm font-sans">
                      {t.contact.info.hours}
                    </span>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Nearby */}
            <ScrollReveal delay={0.2}>
              <div className="bg-wood-800/60 border border-wood-700/40 rounded-2xl p-6">
                <h4 className="text-cream-200 font-sans font-medium text-sm tracking-wide uppercase mb-4 flex items-center gap-2">
                  <Navigation size={14} className="text-gold-500" />
                  {lang === 'fr' ? 'À proximité' : 'Nearby'}
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  {loc.nearby.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 * i }}
                      className="flex items-center justify-between bg-wood-700/40 rounded-xl px-4 py-2.5"
                    >
                      <span className="text-cream-300 text-xs font-sans">{item.name}</span>
                      <span className="text-gold-500 text-xs font-sans font-medium">{item.distance}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Directions CTA */}
            <ScrollReveal delay={0.3}>
              <motion.a
                href="https://maps.google.com/?q=Haramous+Djibouti"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center justify-center gap-2 py-3.5 rounded-xl border border-gold-700/40 text-gold-400 font-sans text-sm font-medium hover:bg-gold-900/20 hover:border-gold-600 transition-all"
              >
                <Navigation size={15} />
                {lang === 'fr' ? 'Obtenir l\'itinéraire' : 'Get directions'}
              </motion.a>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
