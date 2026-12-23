import { motion } from 'framer-motion'
import { useClients } from '@/hooks/useClients'

export default function Clients() {
  const allClients = useClients()

  return (
    <section className="relative isolate overflow-hidden pt-20 pb-14 lg:pt-24 lg:pb-20">
      <div className="absolute inset-0 -z-10 bg-brand-indigo" />
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-float absolute -top-10 right-[10%] h-56 w-56 rounded-full bg-white/[0.04] blur-3xl" />
        <div className="animate-float-reverse absolute bottom-10 left-[15%] h-40 w-40 rounded-full bg-brand-cyan/[0.06] blur-3xl" />
      </div>
      <div className="container-x relative text-center text-white">
        <div className="mx-auto max-w-3xl">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="chip-cyan border-white/20 bg-white/10 text-brand-cyan"
          >
            Our Clients
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="heading-xl mt-5 text-white"
          >
            Our <span className="text-brand-cyan">Clients</span>
          </motion.h1>
        </div>
      </div>

      <div className="container-x relative mt-14">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {allClients.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 16, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="group flex h-28 items-center justify-center rounded-2xl border border-white/10 bg-white p-5 transition-all duration-300 hover:border-brand-cyan/30 hover:-translate-y-1 card-glow"
            >
              {c.logo ? (
                <img
                  src={c.logo}
                  alt={c.name}
                  loading="lazy"
                  className="max-h-16 max-w-[140px] object-contain"
                />
              ) : (
                <span className="font-display text-sm font-bold text-ink-muted transition-colors duration-300 group-hover:text-brand-indigo">
                  {c.name}
                </span>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
