import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { LanguageProvider } from './context/LanguageContext'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Rooms from './components/sections/Rooms'
import Amenities from './components/sections/Amenities'
import Gallery from './components/sections/Gallery'
import Testimonials from './components/sections/Testimonials'
import Booking from './components/sections/Booking'
import Location from './components/sections/Location'
import Contact from './components/sections/Contact'

function Loader({ onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2200)
    return () => clearTimeout(t)
  }, [onDone])

  return (
    <motion.div
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-[100] bg-wood-900 flex flex-col items-center justify-center gap-6"
    >
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2, type: 'spring', bounce: 0.4 }}
        className="flex items-center gap-3"
      >
        <div className="w-14 h-14 rounded-full bg-gold-gradient flex items-center justify-center shadow-gold-lg">
          <span className="font-serif text-wood-900 font-bold text-2xl">V</span>
        </div>
        <div className="flex flex-col leading-none">
          <span className="font-serif text-cream-100 text-2xl font-semibold">The Villa</span>
          <span className="font-display text-gold-500 text-sm tracking-[0.3em] uppercase">Haramous</span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="w-48 h-px bg-wood-700 overflow-hidden rounded-full"
      >
        <div className="loader-bar w-full" />
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="text-stone-500 text-xs font-sans tracking-[0.2em] uppercase"
      >
        Djibouti — Haramous
      </motion.p>
    </motion.div>
  )
}

function ScrollToTop() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const h = () => setVisible(window.scrollY > 400)
    window.addEventListener('scroll', h, { passive: true })
    return () => window.removeEventListener('scroll', h)
  }, [])
  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-8 right-6 z-40 w-11 h-11 rounded-full bg-gold-gradient shadow-gold flex items-center justify-center text-wood-900"
          aria-label="Back to top"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="18 15 12 9 6 15" />
          </svg>
        </motion.button>
      )}
    </AnimatePresence>
  )
}

export default function App() {
  const [loading, setLoading] = useState(true)

  return (
    <LanguageProvider>
      <AnimatePresence mode="wait">
        {loading && <Loader key="loader" onDone={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Navbar />
          <main>
            <Hero />
            <About />
            <Rooms />
            <Amenities />
            <Gallery />
            <Testimonials />
            <Booking />
            <Location />
            <Contact />
          </main>
          <Footer />
          <ScrollToTop />
        </motion.div>
      )}
    </LanguageProvider>
  )
}
