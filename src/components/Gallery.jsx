import { motion } from 'framer-motion'
import { GALLERY_IMAGES } from '../data/siteData'

const Gallery = () => {
  return (
    <section id="gallery" className="py-24 sm:py-32 bg-white">
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-gold font-semibold tracking-[0.25em] uppercase text-xs sm:text-sm mb-4">
            Take A Look Inside
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-ink heading-underline">
            Our Gallery
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 [grid-auto-flow:dense]">
          {GALLERY_IMAGES.map((img, i) => (
            <motion.div
              key={img.alt}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: (i % 4) * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer ${
                img.tall ? 'row-span-2 aspect-[3/4]' : 'aspect-square'
              }`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/0 to-ink/0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-end p-4">
                <p className="text-white text-sm font-medium tracking-wide translate-y-3 group-hover:translate-y-0 transition-transform duration-400">
                  {img.alt}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Gallery
