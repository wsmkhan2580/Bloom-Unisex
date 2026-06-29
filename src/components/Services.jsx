import { motion } from 'framer-motion'
import { Link as ScrollLink } from 'react-scroll'
import { Scissors, Sparkles, Hand, Wand2, Eye, Flower2, ArrowRight, Check } from 'lucide-react'
import { SERVICE_CATEGORIES } from '../data/siteData'

const ICONS = {
  Scissors: Scissors,
  Sparkles: Sparkles,
  Hand: Hand,
  Wand2: Wand2,
  Eye: Eye,
  Flower2: Flower2,
}

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
}

const Services = () => {
  return (
    <section id="services" className="py-24 sm:py-32 bg-cream">
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-gold font-semibold tracking-[0.25em] uppercase text-xs sm:text-sm mb-4">
            What We Offer
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-ink heading-underline">
            Our Signature Services
          </h2>
          <p className="text-muted max-w-2xl mx-auto mt-6 font-light leading-relaxed">
            Every treatment is performed by certified professionals using premium products,
            designed around your individual needs.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICE_CATEGORIES.map((cat, i) => {
            const Icon = ICONS[cat.icon]
            return (
              <motion.div
                key={cat.id}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ y: -8 }}
                className="group relative bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl border border-transparent hover:border-gold/30 transition-all duration-300"
              >
                {/* Glow on hover */}
                <div className="absolute inset-0 rounded-3xl bg-gold-gradient opacity-0 group-hover:opacity-[0.06] transition-opacity duration-300 pointer-events-none" />

                <div className="relative w-16 h-16 rounded-2xl bg-ink flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-gold-gradient transition-all duration-300">
                  <Icon size={28} className="text-gold group-hover:text-ink transition-colors duration-300" />
                </div>

                <h3 className="font-display text-2xl font-semibold text-ink mb-3 tracking-wide">
                  {cat.title}
                </h3>
                <p className="text-muted text-sm leading-relaxed mb-5 font-light">
                  {cat.description}
                </p>

                <ul className="space-y-2 mb-6">
                  {cat.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-body">
                      <Check size={14} className="text-gold shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>

                <ScrollLink
                  to="booking"
                  smooth={true}
                  duration={600}
                  offset={-80}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink group-hover:text-gold transition-colors duration-300 cursor-pointer"
                >
                  Book Now
                  <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform duration-300" />
                </ScrollLink>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Services
