import { useState } from 'react'
import { motion } from 'framer-motion'
import { User, Phone, Mail, Scissors, Calendar, Clock, MessageSquare, Send, CheckCircle2 } from 'lucide-react'
import { SERVICE_OPTIONS, SITE } from '../data/siteData'

const initialForm = {
  fullName: '',
  phone: '',
  email: '',
  service: '',
  date: '',
  time: '',
  message: '',
}

const Booking = () => {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const validate = () => {
    const newErrors = {}
    if (!form.fullName.trim()) newErrors.fullName = 'Full name is required'
    if (!form.phone.trim()) {
      newErrors.phone = 'Phone number is required'
    } else if (!/^[+]?[\d\s-]{10,15}$/.test(form.phone.trim())) {
      newErrors.phone = 'Enter a valid phone number'
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      newErrors.email = 'Enter a valid email address'
    }
    if (!form.service) newErrors.service = 'Please select a service'
    if (!form.date) newErrors.date = 'Preferred date is required'
    if (!form.time) newErrors.time = 'Preferred time is required'
    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = validate()
    setErrors(newErrors)
    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true)
      setForm(initialForm)
      setTimeout(() => setSubmitted(false), 5000)
    }
  }

  const inputBase =
    'w-full bg-white border rounded-xl pl-11 pr-4 py-3.5 text-sm text-ink placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gold transition-all duration-300'

  return (
    <section id="booking" className="py-24 sm:py-32 bg-cream">
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Heading + Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="lg:sticky lg:top-32"
          >
            <p className="text-gold font-semibold tracking-[0.25em] uppercase text-xs sm:text-sm mb-4">
              Reserve Your Slot
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-ink leading-tight mb-6">
              Book Your <span className="text-gold-gradient italic">Appointment</span>
            </h2>
            <p className="text-muted leading-relaxed font-light mb-8 max-w-md">
              Reserve your slot in under a minute. Our team will confirm your appointment by
              phone or WhatsApp shortly after you submit.
            </p>

            <div className="space-y-4">
              <a
                href={SITE.phoneHref}
                className="flex items-center gap-3 text-ink font-medium hover:text-gold transition-colors duration-300"
              >
                <span className="w-10 h-10 rounded-full bg-ink flex items-center justify-center">
                  <Phone size={16} className="text-gold" />
                </span>
                {SITE.phone}
              </a>
              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-ink font-medium hover:text-gold transition-colors duration-300"
              >
                <span className="w-10 h-10 rounded-full bg-ink flex items-center justify-center">
                  <MessageSquare size={16} className="text-gold" />
                </span>
                Chat with us on WhatsApp
              </a>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="bg-white rounded-3xl shadow-luxe p-8 sm:p-10"
          >
            {submitted && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 flex items-center gap-3 bg-green-50 border border-green-200 text-green-700 rounded-xl px-4 py-3 text-sm"
              >
                <CheckCircle2 size={18} />
                Appointment request received! We&apos;ll confirm with you shortly.
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <div className="relative">
                    <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      name="fullName"
                      value={form.fullName}
                      onChange={handleChange}
                      placeholder="Full Name"
                      className={`${inputBase} ${errors.fullName ? 'border-red-400' : 'border-gray-200'}`}
                    />
                  </div>
                  {errors.fullName && <p className="text-red-500 text-xs mt-1.5">{errors.fullName}</p>}
                </div>

                <div>
                  <div className="relative">
                    <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="Phone Number"
                      className={`${inputBase} ${errors.phone ? 'border-red-400' : 'border-gray-200'}`}
                    />
                  </div>
                  {errors.phone && <p className="text-red-500 text-xs mt-1.5">{errors.phone}</p>}
                </div>
              </div>

              <div>
                <div className="relative">
                  <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Email Address (optional)"
                    className={`${inputBase} ${errors.email ? 'border-red-400' : 'border-gray-200'}`}
                  />
                </div>
                {errors.email && <p className="text-red-500 text-xs mt-1.5">{errors.email}</p>}
              </div>

              <div>
                <div className="relative">
                  <Scissors size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 z-10" />
                  <select
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className={`${inputBase} appearance-none ${errors.service ? 'border-red-400' : 'border-gray-200'}`}
                  >
                    <option value="">Select a Service</option>
                    {SERVICE_OPTIONS.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                {errors.service && <p className="text-red-500 text-xs mt-1.5">{errors.service}</p>}
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <div className="relative">
                    <Calendar size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 z-10" />
                    <input
                      type="date"
                      name="date"
                      value={form.date}
                      onChange={handleChange}
                      min={new Date().toISOString().split('T')[0]}
                      className={`${inputBase} ${errors.date ? 'border-red-400' : 'border-gray-200'}`}
                    />
                  </div>
                  {errors.date && <p className="text-red-500 text-xs mt-1.5">{errors.date}</p>}
                </div>

                <div>
                  <div className="relative">
                    <Clock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 z-10" />
                    <input
                      type="time"
                      name="time"
                      value={form.time}
                      onChange={handleChange}
                      className={`${inputBase} ${errors.time ? 'border-red-400' : 'border-gray-200'}`}
                    />
                  </div>
                  {errors.time && <p className="text-red-500 text-xs mt-1.5">{errors.time}</p>}
                </div>
              </div>

              <div className="relative">
                <MessageSquare size={16} className="absolute left-4 top-4 text-gray-400" />
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Additional notes (optional)"
                  rows={4}
                  className={`${inputBase} resize-none border-gray-200`}
                />
              </div>

              <button
                type="submit"
                className="btn-ripple w-full inline-flex items-center justify-center gap-2 bg-gold-gradient text-ink font-semibold py-4 rounded-xl shadow-gold hover:shadow-2xl hover:scale-[1.02] transition-all duration-300"
              >
                <Send size={16} />
                Book Appointment
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Booking
