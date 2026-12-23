import { motion } from 'framer-motion'
import { useClients } from '@/hooks/useClients'

export default function Clients() {
  const allClients = useClients()

  return (
    <section className="relative isolate overflow-hidden bg-white pt-20 pb-14 lg:pt-24 lg:pb-20">
      <div className="container-x relative text-center">
        <div className="mx-auto max-w-3xl">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="chip-cyan border-brand-indigo/20 bg-brand-indigo-50 text-brand-indigo"
          >
            Our Clients
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="heading-xl mt-5 text-ink"
          >
            Our <span className="text-brand-indigo">Clients</span>
          </motion.h1>
        </div>
      </div>

      <div className="container-x relative mt-14">
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {allClients.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 16, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="group flex h-28 items-center justify-center rounded-2xl border border-black/5 bg-white p-5 shadow-md shadow-black/5 transition-all duration-300 hover:shadow-lg hover:shadow-brand-indigo/10 hover:-translate-y-1"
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
