import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link as ScrollLink } from 'react-scroll'
import { Check, Crown } from 'lucide-react'
import { PRICING_PLANS } from '../data/siteData'

const Pricing = () => {
  const [activeCategory, setActiveCategory] = useState(PRICING_PLANS[0].category)
  const activeData = PRICING_PLANS.find((p) => p.category === activeCategory)

  return (
    <section className="py-24 sm:py-32 bg-cream">
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-gold font-semibold tracking-[0.25em] uppercase text-xs sm:text-sm mb-4">
            Investment In Yourself
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-ink heading-underline">
            Premium Packages
          </h2>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center justify-center gap-3 mb-14 flex-wrap">
          {PRICING_PLANS.map((cat) => (
            <button
              key={cat.category}
              onClick={() => setActiveCategory(cat.category)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-gold ${
                activeCategory === cat.category
                  ? 'bg-ink text-gold shadow-luxe'
                  : 'bg-white text-muted hover:text-ink shadow-sm'
              }`}
            >
              {cat.category}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {activeData.plans.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                whileHover={{ y: -8 }}
                className={`relative rounded-3xl p-8 transition-all duration-300 ${
                  plan.popular
                    ? 'bg-ink text-white shadow-2xl scale-[1.02] border border-gold/30'
                    : 'bg-white text-ink shadow-xl hover:shadow-2xl border border-transparent hover:border-gold/20'
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3 right-8 inline-flex items-center gap-1 bg-gold-gradient text-ink text-xs font-bold px-4 py-1.5 rounded-full shadow-gold">
                    <Crown size={12} /> Most Popular
                  </span>
                )}

                <h3 className="font-display text-2xl font-semibold mb-2 tracking-wide">
                  {plan.name}
                </h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className={`font-display text-4xl font-bold ${plan.popular ? 'text-gold' : 'text-ink'}`}>
                    {plan.price}
                  </span>
                  <span className={`text-sm ${plan.popular ? 'text-gray-400' : 'text-muted'}`}>
                    {plan.unit}
                  </span>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <Check size={16} className="text-gold mt-0.5 shrink-0" />
                      <span className={plan.popular ? 'text-gray-200' : 'text-body'}>{f}</span>
                    </li>
                  ))}
                </ul>

                <ScrollLink
                  to="booking"
                  smooth={true}
                  duration={600}
                  offset={-80}
                  className={`btn-ripple block text-center w-full font-semibold text-sm py-3.5 rounded-full transition-all duration-300 cursor-pointer ${
                    plan.popular
                      ? 'bg-gold-gradient text-ink hover:shadow-gold hover:scale-105'
                      : 'bg-ink text-white hover:bg-gold hover:text-ink hover:scale-105'
                  }`}
                >
                  Book Now
                </ScrollLink>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

export default Pricing
