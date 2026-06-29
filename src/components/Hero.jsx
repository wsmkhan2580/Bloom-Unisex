import { motion } from 'framer-motion'
import { Link as ScrollLink } from 'react-scroll'
import { CalendarCheck, Phone, MessageCircle, Star, ChevronDown } from 'lucide-react'
import { SITE } from '../data/siteData'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  }),
}

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Parallax-style fixed attachment */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-110"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?q=80&w=1920&auto=format&fit=crop')",
          backgroundAttachment: 'fixed',
        }}
        role="img"
        aria-label="Luxury salon interior"
      />
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-dark-overlay" />
      {/* Subtle gold vignette at bottom */}
      <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-ink/80 to-transparent" />

      <div className="relative z-10 max-w-screen-xl mx-auto px-4 text-center pt-24">
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0}
          className="text-gold font-semibold tracking-[0.3em] uppercase text-xs sm:text-sm mb-5"
        >
          Luxury Hair • Beauty • Skin Care
        </motion.p>

        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={1}
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-tight tracking-wide"
        >
          Bloom <span className="text-gold-gradient italic">Unisex</span> Parlour
        </motion.h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={2}
          className="mt-6 max-w-2xl mx-auto text-gray-200 text-base sm:text-lg leading-relaxed font-light"
        >
          Experience premium beauty treatments with certified professionals in a luxurious and relaxing environment.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={3}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <ScrollLink
            to="booking"
            smooth={true}
            duration={600}
            offset={-80}
            className="btn-ripple group inline-flex items-center justify-center gap-2 bg-gold-gradient text-ink font-semibold px-8 py-4 rounded-full shadow-gold hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer w-full sm:w-auto"
          >
            <CalendarCheck size={18} />
            Book Appointment
          </ScrollLink>

          <a
            href={SITE.phoneHref}
            className="group inline-flex items-center justify-center gap-2 glass text-white border border-white/30 font-semibold px-8 py-4 rounded-full hover:bg-white/20 hover:scale-105 transition-all duration-300 w-full sm:w-auto"
          >
            <Phone size={18} />
            Call Now
          </a>

          <a
            href={SITE.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 w-full sm:w-auto"
          >
            <MessageCircle size={18} />
            WhatsApp
          </a>
        </motion.div>

        {/* Floating Statistics */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={4}
          className="mt-16 flex flex-wrap items-center justify-center gap-6 sm:gap-10"
        >
          {[
            { icon: <Star className="text-gold" size={20} fill="#D4AF37" />, label: '4.7 Rating' },
            { label: '1000+ Happy Clients' },
            { label: '10+ Years Experience' },
          ].map((stat, idx) => (
            <motion.div
              key={stat.label}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3 + idx * 0.4, repeat: Infinity, ease: 'easeInOut' }}
              className="glass rounded-2xl px-5 py-3 flex items-center gap-2 border border-white/20"
            >
              {stat.icon}
              <span className="text-white text-sm font-medium tracking-wide">{stat.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <ScrollLink to="about" smooth={true} duration={600} offset={-80} className="cursor-pointer">
          <ChevronDown className="text-gold" size={28} />
        </ScrollLink>
      </motion.div>
    </section>
  )
}

export default Hero
