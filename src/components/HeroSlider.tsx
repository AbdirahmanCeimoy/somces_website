import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa6'

const slides = [
  { image: '/images/projects/stadium-aerial.jpeg', alt: 'Mogadishu National Stadium aerial view' },
  { image: '/images/projects/jcc-tower.jpeg', alt: 'JCC Tower construction' },
  { image: '/images/projects/ugaas-noor-airport.jpeg', alt: 'Ugaas Noor International Airport' },
  { image: '/images/projects/airport-lounge.jpeg', alt: 'Airport lounge design' },
  { image: '/images/projects/mogadishu-stadium.jpeg', alt: 'Mogadishu Stadium sports city' },
  { image: '/images/projects/stadium-night.jpeg', alt: 'Stadium night view' },
]

export default function HeroSlider() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)

  const goTo = useCallback((idx: number, dir: number) => {
    setDirection(dir)
    setCurrent(idx)
  }, [])

  const next = useCallback(() => {
    goTo((current + 1) % slides.length, 1)
  }, [current, goTo])

  const prev = useCallback(() => {
    goTo((current - 1 + slides.length) % slides.length, -1)
  }, [current, goTo])

  useEffect(() => {
    const timer = setInterval(next, 5000)
    return () => clearInterval(timer)
  }, [next])

  return (
    <>
      {/* Background images + overlay — behind hero text */}
      <div className="absolute inset-0 -z-10">
        <AnimatePresence initial={false} custom={direction}>
          <motion.img
            key={current}
            src={slides[current].image}
            alt={slides[current].alt}
            custom={direction}
            initial={{ opacity: 0, scale: 1.1, x: direction > 0 ? 100 : -100 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-br from-brand-indigo/75 via-brand-indigo/60 to-brand-cyan/40" />
      </div>

      {/* Navigation arrows — visible only when hovering directly on them */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/0 bg-white/0 text-white/0 backdrop-blur-none transition-all duration-300 hover:border-white/20 hover:bg-white/10 hover:text-white hover:backdrop-blur-sm sm:left-6 sm:h-12 sm:w-12"
        aria-label="Previous slide"
      >
        <FaChevronLeft className="h-5 w-5" />
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/0 bg-white/0 text-white/0 backdrop-blur-none transition-all duration-300 hover:border-white/20 hover:bg-white/10 hover:text-white hover:backdrop-blur-sm sm:right-6 sm:h-12 sm:w-12"
        aria-label="Next slide"
      >
        <FaChevronRight className="h-5 w-5" />
      </button>

      {/* Dots indicator — above hero text */}
      <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i, i > current ? 1 : -1)}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === current ? 'w-8 bg-brand-cyan' : 'w-2 bg-white/40 hover:bg-white/60'
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </>
  )
}
