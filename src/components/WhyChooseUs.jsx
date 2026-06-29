import { motion } from 'framer-motion'
import { Award, ShieldCheck, Gem, BadgeIndianRupee, Cpu, Droplets, Heart } from 'lucide-react'
import { WHY_CHOOSE_US } from '../data/siteData'

const ICONS = {
  Award, ShieldCheck, Gem, BadgeIndianRupee, Cpu, Droplets, Heart,
}

const WhyChooseUs = () => {
  return (
    <section className="py-24 sm:py-32 bg-ink relative overflow-hidden">
      {/* Ambient gold glow */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-gold/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-gold/10 rounded-full blur-3xl" />

      <div className="max-w-screen-xl mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <p className="text-gold font-semibold tracking-[0.25em] uppercase text-xs sm:text-sm mb-4">
            The Bloom Difference
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white heading-underline">
            Why Choose Us
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_US.map((item, i) => {
            const Icon = ICONS[item.icon]
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6 }}
                className={`group glass-dark border border-white/10 rounded-2xl p-7 hover:border-gold/40 transition-all duration-300 ${
                  i === WHY_CHOOSE_US.length - 1 ? 'sm:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div className="w-14 h-14 rounded-xl bg-gold-gradient flex items-center justify-center mb-5 group-hover:rotate-6 transition-transform duration-300">
                  <Icon size={24} className="text-ink" />
                </div>
                <h3 className="font-display text-lg font-semibold text-white mb-2 tracking-wide">
                  {item.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed font-light">
                  {item.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs
