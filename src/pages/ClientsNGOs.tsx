import { motion } from 'framer-motion'
import { useClients } from '@/hooks/useClients'

const filterNames = [
  'ICRC', 'Somali Red Crescent (SRCS)', 'ADRA', 'DirectAid',
  'Human Appeal', 'Windle International', 'GREDO', 'SYPD',
  'Somalia Stability Fund',
]

function PageHero() {
  return (
    <section className="relative isolate overflow-hidden pt-20 pb-10 lg:pt-24 lg:pb-14">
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
            NGOs
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="heading-xl mt-5 text-white"
          >
            NGOs & Development <span className="text-brand-cyan">Partners</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-white/70"
          >
            Non-governmental organizations and development partners working with
            SOMCES across Somalia on humanitarian and community projects.
          </motion.p>
        </div>
      </div>
    </section>
  )
}

export default function ClientsNGOs() {
  const allClients = useClients()
  const matched = allClients.filter((c) =>
    filterNames.some((f) => c.name.toLowerCase().includes(f.toLowerCase()))
  )

  return (
    <>
      <PageHero />

      <section className="section relative bg-white">
        <div className="container-x relative">
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
            {matched.map((c, i) => (
              <motion.div
                key={c.name}
                initial={{ opacity: 0, y: 16, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="group flex h-32 items-center justify-center rounded-2xl border border-black/5 bg-white p-6 transition-all duration-300 hover:border-brand-indigo/15 hover:-translate-y-1 card-glow"
              >
                {c.logo ? (
                  <img
                    src={c.logo}
                    alt={c.name}
                    loading="lazy"
                    className="max-h-20 max-w-[160px] object-contain logo-grayscale"
                  />
                ) : (
                  <span className="font-display text-sm font-bold text-ink-muted transition-colors duration-300 group-hover:text-brand-indigo">
                    {c.name}
                  </span>
                )}
              </motion.div>
            ))}
          </div>

          {matched.length === 0 && (
            <div className="py-16 text-center text-ink-muted">
              No NGO clients found.
            </div>
          )}
        </div>
      </section>
    </>
  )
}
