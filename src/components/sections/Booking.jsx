import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { CheckCircle, Calendar, Users, Bed, Send } from 'lucide-react'
import { useLang } from '../../context/LanguageContext'
import ScrollReveal from '../ui/ScrollReveal'
import SectionBadge from '../ui/SectionBadge'

function Field({ label, error, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-stone-300 text-xs font-sans font-medium tracking-wide uppercase">{label}</label>
      {children}
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-red-400 text-xs font-sans"
        >
          {error}
        </motion.p>
      )}
    </div>
  )
}

const inputClass = `
  w-full bg-wood-800/60 border border-wood-700/50 rounded-xl px-4 py-3
  text-cream-200 text-sm font-sans placeholder:text-stone-600
  focus:outline-none focus:border-gold-600 focus:ring-1 focus:ring-gold-600/30
  transition-all duration-300 hover:border-wood-600
`

const selectClass = `
  w-full bg-wood-800/60 border border-wood-700/50 rounded-xl px-4 py-3
  text-cream-200 text-sm font-sans
  focus:outline-none focus:border-gold-600 focus:ring-1 focus:ring-gold-600/30
  transition-all duration-300 appearance-none cursor-pointer
`

export default function Booking() {
  const { t } = useLang()
  const f = t.booking.form
  const [submitted, setSubmitted] = useState(false)

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm()

  const onSubmit = async (data) => {
    await new Promise(r => setTimeout(r, 1200))
    console.log('Booking request:', data)
    setSubmitted(true)
  }

  return (
    <section id="booking" className="py-24 lg:py-32 bg-wood-900 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-800/40 to-transparent" />

      {/* BG accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 right-0 w-1/2 h-full opacity-5">
          <img src="/images/chambre-double-1.jpg" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent to-wood-900" />
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-14">
          <ScrollReveal>
            <SectionBadge>{t.booking.badge}</SectionBadge>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-serif text-cream-100 mt-4" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
              {t.booking.title}{' '}
              <span
                className="italic"
                style={{
                  background: 'linear-gradient(135deg, #C8963E, #F0C87A)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                {t.booking.titleAccent}
              </span>
            </h2>
            <p className="text-stone-400 font-sans text-base mt-3">{t.booking.subtitle}</p>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={0.2}>
          <div className="bg-wood-800/50 border border-wood-700/40 rounded-2xl p-8 lg:p-10 backdrop-blur-sm">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center text-center py-12 gap-4"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', bounce: 0.5, delay: 0.2 }}
                  >
                    <CheckCircle size={56} className="text-gold-500" />
                  </motion.div>
                  <h3 className="font-serif text-cream-100 text-2xl">{t.lang === 'fr' ? 'Merci !' : 'Thank you!'}</h3>
                  <p className="text-stone-300 font-sans max-w-md">{f.success}</p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 px-6 py-2.5 rounded-full border border-gold-700/40 text-gold-400 text-sm font-sans hover:border-gold-500 transition-colors"
                  >
                    {t.lang === 'fr' ? 'Nouvelle demande' : 'New request'}
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit(onSubmit)}
                  className="grid grid-cols-1 md:grid-cols-2 gap-5"
                >
                  <Field label={f.firstName} error={errors.firstName?.message}>
                    <input
                      {...register('firstName', { required: true })}
                      placeholder={f.firstName}
                      className={inputClass}
                    />
                  </Field>

                  <Field label={f.lastName} error={errors.lastName?.message}>
                    <input
                      {...register('lastName', { required: true })}
                      placeholder={f.lastName}
                      className={inputClass}
                    />
                  </Field>

                  <Field label={f.email} error={errors.email?.message}>
                    <input
                      {...register('email', { required: true, pattern: /\S+@\S+\.\S+/ })}
                      type="email"
                      placeholder="email@example.com"
                      className={inputClass}
                    />
                  </Field>

                  <Field label={f.phone}>
                    <input
                      {...register('phone')}
                      type="tel"
                      placeholder="+253 77 00 00 00"
                      className={inputClass}
                    />
                  </Field>

                  <Field label={f.checkIn} error={errors.checkIn?.message}>
                    <div className="relative">
                      <Calendar size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-500 pointer-events-none" />
                      <input
                        {...register('checkIn', { required: true })}
                        type="date"
                        className={`${inputClass} pl-10`}
                      />
                    </div>
                  </Field>

                  <Field label={f.checkOut} error={errors.checkOut?.message}>
                    <div className="relative">
                      <Calendar size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-500 pointer-events-none" />
                      <input
                        {...register('checkOut', { required: true })}
                        type="date"
                        className={`${inputClass} pl-10`}
                      />
                    </div>
                  </Field>

                  <Field label={f.room}>
                    <div className="relative">
                      <Bed size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-500 pointer-events-none" />
                      <select {...register('room')} className={`${selectClass} pl-10`}>
                        {f.roomOptions.map(r => <option key={r} value={r}>{r}</option>)}
                      </select>
                    </div>
                  </Field>

                  <Field label={f.guests}>
                    <div className="relative">
                      <Users size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-500 pointer-events-none" />
                      <select {...register('guests')} className={`${selectClass} pl-10`}>
                        {f.guestOptions.map(g => <option key={g} value={g}>{g}</option>)}
                      </select>
                    </div>
                  </Field>

                  <div className="md:col-span-2">
                    <Field label={f.requests}>
                      <textarea
                        {...register('requests')}
                        rows={3}
                        placeholder={f.placeholder.requests}
                        className={`${inputClass} resize-none`}
                      />
                    </Field>
                  </div>

                  <div className="md:col-span-2 flex justify-center mt-2">
                    <motion.button
                      type="submit"
                      disabled={isSubmitting}
                      whileHover={{ scale: 1.03, boxShadow: '0 8px 40px rgba(200,150,62,0.4)' }}
                      whileTap={{ scale: 0.98 }}
                      className="flex items-center gap-3 px-10 py-4 bg-gold-gradient text-wood-900 font-sans font-semibold text-sm rounded-full shadow-gold disabled:opacity-60 disabled:cursor-not-allowed transition-all"
                    >
                      {isSubmitting ? (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                          className="w-4 h-4 border-2 border-wood-900/30 border-t-wood-900 rounded-full"
                        />
                      ) : (
                        <Send size={16} />
                      )}
                      {f.submit}
                    </motion.button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
