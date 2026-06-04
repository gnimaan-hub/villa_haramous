import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useLang } from '../../context/LanguageContext'
import { useScrollPosition } from '../../hooks/useScrollPosition'

const navLinks = [
  { key: 'home',       href: '#hero' },
  { key: 'rooms',      href: '#rooms' },
  { key: 'amenities',  href: '#amenities' },
  { key: 'gallery',    href: '#gallery' },
  { key: 'booking',    href: '#booking' },
  { key: 'contact',    href: '#contact' },
]

export default function Navbar() {
  const { t, lang, toggle } = useLang()
  const scrollY = useScrollPosition()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')

  const scrolled = scrollY > 60

  useEffect(() => {
    const sections = navLinks.map(l => l.href.replace('#', ''))
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) setActiveSection(e.target.id)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )
    sections.forEach(id => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const scrollTo = (href) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
    setMobileOpen(false)
  }

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-wood-800/95 backdrop-blur-md shadow-dark border-b border-gold-800/30'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <button
              onClick={() => scrollTo('#hero')}
              className="flex items-center gap-3 group"
            >
              <div className="w-10 h-10 rounded-full bg-gold-gradient flex items-center justify-center shadow-gold">
                <span className="font-serif text-wood-900 font-bold text-lg leading-none">V</span>
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-serif text-cream-100 text-lg font-semibold tracking-wide group-hover:text-gold-400 transition-colors">
                  The Villa
                </span>
                <span className="font-display text-gold-500 text-sm tracking-[0.2em] uppercase">
                  Haramous
                </span>
              </div>
            </button>

            {/* Desktop links */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map(link => (
                <button
                  key={link.key}
                  onClick={() => scrollTo(link.href)}
                  className={`relative px-4 py-2 text-sm font-sans font-medium tracking-wide transition-colors duration-300 ${
                    activeSection === link.href.replace('#', '')
                      ? 'text-gold-400'
                      : 'text-cream-300 hover:text-cream-100'
                  }`}
                >
                  {t.nav[link.key]}
                  {activeSection === link.href.replace('#', '') && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute bottom-0 left-4 right-4 h-px bg-gold-500"
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Right actions */}
            <div className="flex items-center gap-3">
              {/* Language toggle */}
              <button
                onClick={toggle}
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-gold-700/40 text-xs font-sans font-medium tracking-wider text-gold-400 hover:border-gold-500 hover:text-gold-300 transition-all duration-300"
              >
                <span>{lang === 'fr' ? 'EN' : 'FR'}</span>
              </button>

              {/* Book CTA */}
              <button
                onClick={() => scrollTo('#booking')}
                className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 bg-gold-gradient text-wood-900 text-sm font-sans font-semibold rounded-full shadow-gold hover:shadow-gold-lg hover:scale-105 transition-all duration-300"
              >
                {t.nav.bookNow}
              </button>

              {/* Mobile menu toggle */}
              <button
                onClick={() => setMobileOpen(o => !o)}
                className="lg:hidden p-2 text-cream-200 hover:text-gold-400 transition-colors"
                aria-label="Menu"
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-wood-900/98 backdrop-blur-lg flex flex-col pt-24 px-8"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.key}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                  onClick={() => scrollTo(link.href)}
                  className="text-left py-4 border-b border-wood-700/50 text-2xl font-serif text-cream-200 hover:text-gold-400 transition-colors"
                >
                  {t.nav[link.key]}
                </motion.button>
              ))}
            </div>

            <div className="mt-8 flex items-center gap-4">
              <button
                onClick={toggle}
                className="px-4 py-2 rounded-full border border-gold-700/40 text-sm text-gold-400"
              >
                {lang === 'fr' ? 'English' : 'Français'}
              </button>
              <button
                onClick={() => scrollTo('#booking')}
                className="flex-1 py-3 bg-gold-gradient text-wood-900 font-sans font-semibold rounded-full text-center"
              >
                {t.nav.bookNow}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
