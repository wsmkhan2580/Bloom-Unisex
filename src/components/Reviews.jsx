import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react'
import { REVIEWS } from '../data/siteData'

// Show 1 on mobile, 2 on tablet, 3 on desktop — we control via slicing windows
const getVisibleCount = () => {
  if (typeof window === 'undefined') return 3
  if (window.innerWidth < 640) return 1
  if (window.innerWidth < 1024) return 2
  return 3
}

const Reviews = () => {
  const [index, setIndex] = useState(0)
  const [visibleCount, setVisibleCount] = useState(3)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    const updateCount = () => setVisibleCount(getVisibleCount())
    updateCount()
    window.addEventListener('resize', updateCount)
    return () => window.removeEventListener('resize', updateCount)
  }, [])

  const next = useCallback(() => {
    setIndex((prev) => (prev + 1) % REVIEWS.length)
  }, [])

  const prev = () => {
    setIndex((prevIdx) => (prevIdx - 1 + REVIEWS.length) % REVIEWS.length)
  }

  useEffect(() => {
    if (isPaused) return
    const timer = setInterval(next, 4500)
    return () => clearInterval(timer)
  }, [next, isPaused])

  const visibleReviews = Array.from({ length: visibleCount }).map(
    (_, i) => REVIEWS[(index + i) % REVIEWS.length]
  )

  return (
    <section id="reviews" className="py-24 sm:py-32 bg-white overflow-hidden">
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-gold font-semibold tracking-[0.25em] uppercase text-xs sm:text-sm mb-4">
            Client Love
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-ink heading-underline">
            What Our Clients Say
          </h2>
        </div>

        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {visibleReviews.map((review, i) => (
                <motion.div
                  key={`${review.name}-${index}-${i}`}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="bg-cream rounded-3xl p-8 shadow-lg hover:shadow-2xl border border-transparent hover:border-gold/20 transition-shadow duration-300 relative"
                >
                  <Quote className="text-gold/20 absolute top-6 right-6" size={40} />
                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: review.rating }).map((_, starIdx) => (
                      <Star key={starIdx} size={16} className="text-gold" fill="#D4AF37" />
                    ))}
                  </div>
                  <p className="text-body text-sm leading-relaxed mb-6 font-light relative z-10">
                    &ldquo;{review.text}&rdquo;
                  </p>
                  <div className="flex items-center gap-3">
                    <img
                      src={review.image}
                      alt={review.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-gold/30"
                      loading="lazy"
                    />
                    <div>
                      <p className="font-semibold text-ink text-sm tracking-wide">{review.name}</p>
                      <p className="text-muted text-xs">{review.role}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Carousel Controls */}
          <div className="flex items-center justify-center gap-4 mt-10">
            <button
              onClick={prev}
              aria-label="Previous reviews"
              className="w-11 h-11 rounded-full bg-ink text-gold flex items-center justify-center hover:bg-gold hover:text-ink transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-gold"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex items-center gap-2">
              {REVIEWS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  aria-label={`Go to review ${i + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === index ? 'w-6 bg-gold' : 'w-2 bg-gray-300'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              aria-label="Next reviews"
              className="w-11 h-11 rounded-full bg-ink text-gold flex items-center justify-center hover:bg-gold hover:text-ink transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-gold"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Reviews
