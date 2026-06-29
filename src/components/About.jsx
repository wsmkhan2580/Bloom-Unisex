import { motion } from 'framer-motion'
import { Sparkles, Award, Leaf, Users } from 'lucide-react'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

const slideRight = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
}

const slideLeft = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
}

const features = [
  { icon: <Sparkles size={20} className="text-gold" />, text: 'Luxury Interior' },
  { icon: <Award size={20} className="text-gold" />, text: 'Certified Stylists' },
  { icon: <Leaf size={20} className="text-gold" />, text: 'Premium Products' },
  { icon: <Users size={20} className="text-gold" />, text: 'Friendly Staff' },
]

const stats = [
  { value: '10+', label: 'Years of Excellence' },
  { value: '1000+', label: 'Happy Clients' },
  { value: '25+', label: 'Expert Stylists' },
  { value: '4.7★', label: 'Average Rating' },
]

const About = () => {
  return (
    <section id="about" className="py-24 sm:py-32 bg-white overflow-hidden">
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Column */}
          <motion.div
            variants={slideRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-luxe aspect-[4/5]">
              <img
                src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1000&auto=format&fit=crop"
                alt="Bloom Unisex Parlour luxury interior"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent" />
            </div>

            {/* Floating Premium Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.7 }}
              className="absolute -bottom-8 -right-4 sm:-right-8 bg-white rounded-2xl shadow-luxe px-6 py-5 border border-gold/20 max-w-[220px]"
            >
              <p className="font-display text-3xl font-bold text-ink">10+</p>
              <p className="text-muted text-sm tracking-wide">Years of trusted beauty &amp; care</p>
            </motion.div>
          </motion.div>

          {/* Content Column */}
          <motion.div
            variants={slideLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <p className="text-gold font-semibold tracking-[0.25em] uppercase text-xs sm:text-sm mb-4">
              Our Story
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-ink leading-tight mb-6">
              Where Beauty Meets <span className="text-gold-gradient italic">Artistry</span>
            </h2>
            <p className="text-body leading-relaxed mb-4 font-light">
              Bloom Unisex Parlour was founded on a simple belief: that everyone deserves to feel
              extraordinary. What began as a small neighbourhood studio has grown into a
              destination for those seeking thoughtful, high-quality beauty care delivered with warmth and precision.
            </p>
            <p className="text-muted leading-relaxed mb-8 font-light">
              Our mission is to craft personalised experiences using premium products and refined technique.
              Our vision is to be the most trusted name in luxury grooming and beauty &mdash; one client,
              one transformation at a time.
            </p>

            {/* Feature Pills */}
            <div className="grid grid-cols-2 gap-4 mb-10">
              {features.map((f, i) => (
                <motion.div
                  key={f.text}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="flex items-center gap-3 bg-cream rounded-xl px-4 py-3 hover:shadow-md transition-shadow duration-300"
                >
                  {f.icon}
                  <span className="text-sm font-medium text-ink tracking-wide">{f.text}</span>
                </motion.div>
              ))}
            </div>

            {/* Stats Row */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-gray-200 pt-8"
            >
              {stats.map((s) => (
                <div key={s.label} className="text-center sm:text-left">
                  <p className="font-display text-2xl sm:text-3xl font-bold text-ink">{s.value}</p>
                  <p className="text-muted text-xs sm:text-sm tracking-wide mt-1">{s.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
