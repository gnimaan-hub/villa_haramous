import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Instagram, Facebook, Twitter } from 'lucide-react'
import { useLang } from '../../context/LanguageContext'

export default function Footer() {
  const { t } = useLang()

  const scrollTo = (href) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-wood-900 border-t border-wood-700/50 relative overflow-hidden">
      {/* Top decorative line */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-gold-600 to-transparent" />

      {/* Grain overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\' opacity=\'1\'/%3E%3C/svg%3E")' }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-gold-gradient flex items-center justify-center">
                <span className="font-serif text-wood-900 font-bold text-lg">V</span>
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-serif text-cream-100 text-lg font-semibold">The Villa</span>
                <span className="font-display text-gold-500 text-xs tracking-[0.25em] uppercase">Haramous</span>
              </div>
            </div>
            <p className="text-stone-400 text-sm font-sans leading-relaxed mb-6">
              {t.footer.tagline}
            </p>
            <div className="flex gap-3">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-9 h-9 rounded-full border border-wood-600 flex items-center justify-center text-stone-400 hover:text-gold-400 hover:border-gold-700 transition-colors"
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-serif text-cream-200 text-base mb-5">Navigation</h4>
            <div className="grid grid-cols-2 gap-2">
              {t.footer.links.map((link, i) => (
                <button
                  key={i}
                  onClick={() => scrollTo(link.href)}
                  className="text-left text-stone-400 text-sm hover:text-gold-400 transition-colors py-1"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-cream-200 text-base mb-5">Contact</h4>
            <div className="flex flex-col gap-3">
              <a href="tel:+25377000000" className="flex items-center gap-3 text-stone-400 hover:text-gold-400 transition-colors text-sm">
                <Phone size={15} className="text-gold-600 shrink-0" />
                +253 77 00 00 00
              </a>
              <a href="mailto:contact@villaharamous.dj" className="flex items-center gap-3 text-stone-400 hover:text-gold-400 transition-colors text-sm">
                <Mail size={15} className="text-gold-600 shrink-0" />
                contact@villaharamous.dj
              </a>
              <div className="flex items-start gap-3 text-stone-400 text-sm">
                <MapPin size={15} className="text-gold-600 shrink-0 mt-0.5" />
                Quartier Haramous<br />Djibouti-Ville, Djibouti
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-wood-700/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-stone-600 text-xs font-sans">
            © {new Date().getFullYear()} The Villa Haramous. {t.footer.legal}
          </p>
          <p className="text-stone-700 text-xs font-sans">
            Conçu avec soin · Haramous, Djibouti
          </p>
        </div>
      </div>
    </footer>
  )
}
