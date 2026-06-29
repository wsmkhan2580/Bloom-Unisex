import { motion } from 'framer-motion'
import { Phone, MessageCircle, Mail, MapPin, Clock } from 'lucide-react'
import { SITE } from '../data/siteData'

const contactCards = [
  {
    icon: Phone,
    label: 'Call Us',
    value: SITE.phone,
    href: SITE.phoneHref,
    external: false,
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: 'Chat with us instantly',
    href: SITE.whatsapp,
    external: true,
  },
  {
    icon: Mail,
    label: 'Email Us',
    value: SITE.email,
    href: `mailto:${SITE.email}`,
    external: false,
  },
  {
    icon: MapPin,
    label: 'Visit Us',
    value: SITE.address,
    href: SITE.mapsLink,
    external: true,
  },
]

const Contact = () => {
  return (
    <section id="contact" className="py-24 sm:py-32 bg-white">
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-gold font-semibold tracking-[0.25em] uppercase text-xs sm:text-sm mb-4">
            Get In Touch
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-ink heading-underline">
            Visit Bloom Unisex Parlour
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Cards + Hours */}
          <div className="space-y-5">
            {contactCards.map((card, i) => (
              <motion.a
                key={card.label}
                href={card.href}
                target={card.external ? '_blank' : undefined}
                rel={card.external ? 'noopener noreferrer' : undefined}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ x: 6 }}
                className="group flex items-center gap-4 bg-cream rounded-2xl p-6 shadow-md hover:shadow-xl border border-transparent hover:border-gold/30 transition-all duration-300"
              >
                <span className="w-12 h-12 rounded-xl bg-ink flex items-center justify-center shrink-0 group-hover:bg-gold-gradient transition-all duration-300">
                  <card.icon size={20} className="text-gold group-hover:text-ink transition-colors duration-300" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted font-semibold mb-1">
                    {card.label}
                  </p>
                  <p className="text-ink font-medium text-sm leading-relaxed">{card.value}</p>
                </div>
              </motion.a>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="flex items-start gap-4 bg-ink rounded-2xl p-6 shadow-md"
            >
              <span className="w-12 h-12 rounded-xl bg-gold-gradient flex items-center justify-center shrink-0">
                <Clock size={20} className="text-ink" />
              </span>
              <div>
                <p className="text-xs uppercase tracking-wider text-gold font-semibold mb-2">
                  Working Hours
                </p>
                {SITE.hours.map((h) => (
                  <div key={h.day} className="flex justify-between gap-6 text-sm text-gray-300 mb-1">
                    <span>{h.day}</span>
                    <span className="text-white font-medium">{h.time}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Google Map Embed */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl overflow-hidden shadow-luxe min-h-[400px] lg:min-h-full"
          >
            <iframe
              title="Bloom Unisex Parlour Location"
              src={SITE.mapsEmbed}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '400px' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
