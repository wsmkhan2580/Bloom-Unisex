import { motion } from 'framer-motion'
import { MessageCircle, Phone } from 'lucide-react'
import { SITE } from '../data/siteData'

const FloatingButtons = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
      <motion.a
        href={SITE.phoneHref}
        aria-label="Call Bloom Unisex Parlour"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 rounded-full bg-ink text-gold flex items-center justify-center shadow-luxe hover:shadow-gold transition-shadow duration-300"
      >
        <Phone size={22} />
      </motion.a>

      <motion.a
        href={SITE.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.95 }}
        className="relative w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-luxe"
      >
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
        <MessageCircle size={24} className="relative z-10" />
      </motion.a>
    </div>
  )
}

export default FloatingButtons
