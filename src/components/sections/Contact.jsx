import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react'
import { useLang } from '../../context/LanguageContext'
import ScrollReveal from '../ui/ScrollReveal'
import SectionBadge from '../ui/SectionBadge'

const inputClass = `
  w-full bg-wood-800/60 border border-wood-700/50 rounded-xl px-4 py-3
  text-cream-200 text-sm font-sans placeholder:text-stone-600
  focus:outline-none focus:border-gold-600 focus:ring-1 focus:ring-gold-600/30
  transition-all duration-300 hover:border-wood-600
`

export default function Contact() {
  const { t, lang } = useLang()
  const c = t.contact
  const [submitted, setSubmitted] = useState(false)

  const { register, handleSubmit, formState: { isSubmitting } } = useForm()

  const onSubmit = async (data) => {
    await new Promise(r => setTimeout(r, 1000))
    console.log('Contact:', data)
    setSubmitted(true)
  }

  const infoItems = [
    { Icon: Phone, label: c.info.phone,   href: `tel:${c.info.phone}` },
    { Icon: Mail,  label: c.info.email,   href: `mailto:${c.info.email}` },
    { Icon: MapPin,label: c.info.address, href: null },
    { Icon: Clock, label: c.info.hours,   href: null },
  ]

  return (
    <section id="contact" className="py-24 lg:py-32 bg-wood-900 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-800/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <ScrollReveal>
            <SectionBadge>{c.badge}</SectionBadge>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-serif text-cream-100 mt-4" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
              {c.title}{' '}
              <span
                className="italic"
                style={{
                  background: 'linear-gradient(135deg, #C8963E, #F0C87A)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                {c.titleAccent}
              </span>
            </h2>
            <p className="text-stone-400 font-sans text-base mt-3">{c.subtitle}</p>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Info column */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            <ScrollReveal>
              <div className="relative rounded-2xl overflow-hidden h-48">
                <img src="/images/hotel.jpg" alt="The Villa Haramous" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-wood-900/80 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <div className="font-serif text-cream-100 text-lg">The Villa Haramous</div>
                  <div className="text-gold-400 text-sm font-sans">Haramous, Djibouti</div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <div className="bg-wood-800/60 border border-wood-700/40 rounded-2xl p-6 flex flex-col gap-4">
                {infoItems.map(({ Icon, label, href }, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-wood-700 flex items-center justify-center shrink-0">
                      <Icon size={15} className="text-gold-500" />
                    </div>
                    {href ? (
                      <a href={href} className="text-stone-300 text-sm font-sans hover:text-gold-400 transition-colors">
                        {label}
                      </a>
                    ) : (
                      <span className="text-stone-300 text-sm font-sans">{label}</span>
                    )}
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* Form column */}
          <ScrollReveal delay={0.2} className="lg:col-span-3">
            <div className="bg-wood-800/50 border border-wood-700/40 rounded-2xl p-8">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center text-center py-10 gap-4"
                  >
                    <CheckCircle size={48} className="text-gold-500" />
                    <p className="text-cream-200 font-sans">{c.form.success}</p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="mt-2 px-5 py-2 rounded-full border border-gold-700/40 text-gold-400 text-sm font-sans hover:border-gold-500 transition-colors"
                    >
                      {lang === 'fr' ? 'Nouveau message' : 'New message'}
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit(onSubmit)}
                    className="flex flex-col gap-4"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        {...register('name', { required: true })}
                        placeholder={c.form.name}
                        className={inputClass}
                      />
                      <input
                        {...register('email', { required: true })}
                        type="email"
                        placeholder={c.form.email}
                        className={inputClass}
                      />
                    </div>
                    <input
                      {...register('subject')}
                      placeholder={c.form.subject}
                      className={inputClass}
                    />
                    <textarea
                      {...register('message', { required: true })}
                      rows={5}
                      placeholder={c.form.message}
                      className={`${inputClass} resize-none`}
                    />
                    <motion.button
                      type="submit"
                      disabled={isSubmitting}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="self-end flex items-center gap-2 px-8 py-3.5 bg-gold-gradient text-wood-900 font-sans font-semibold text-sm rounded-full shadow-gold disabled:opacity-60 transition-all"
                    >
                      {isSubmitting ? (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                          className="w-4 h-4 border-2 border-wood-900/30 border-t-wood-900 rounded-full"
                        />
                      ) : <Send size={15} />}
                      {c.form.submit}
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
