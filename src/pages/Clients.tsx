import { motion } from 'framer-motion'
import SectionHeading from '@/components/SectionHeading'
import { useClients } from '@/hooks/useClients'

const categories = [
  {
    id: 'government',
    title: 'Government Institutions',
    description:
      'Federal and state government bodies entrusting SOMCES with public infrastructure and development projects.',
    filter: ['Central Bank of Somalia', 'SCAA', 'Embassy of Kenya'],
  },
  {
    id: 'international',
    title: 'International Organizations',
    description:
      'United Nations agencies and international bodies partnering with SOMCES on humanitarian and development programming.',
    filter: ['UNICEF', 'UNDP', 'WFP', 'FAO', 'IOM'],
  },
  {
    id: 'ngos',
    title: 'NGOs & Development Partners',
    description:
      'Non-governmental organizations and development partners working with SOMCES across Somalia.',
    filter: [
      'ICRC', 'Somali Red Crescent (SRCS)', 'ADRA', 'DirectAid',
      'Human Appeal', 'Windle International', 'GREDO', 'SYPD',
      'Somalia Stability Fund',
    ],
  },
  {
    id: 'private',
    title: 'Private Sector Clients',
    description:
      'Private enterprises and academic institutions choosing SOMCES for design, construction and consultancy.',
    filter: ['SIMAD University', 'RICOM', 'Blue Light General Services', 'GIZ'],
  },
]

function PageHero() {
  return (
    <section className="relative isolate overflow-hidden pt-20 pb-14 lg:pt-24 lg:pb-20">
      <div className="absolute inset-0 -z-10 bg-brand-indigo" />
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-float absolute -top-10 right-[10%] h-56 w-56 rounded-full bg-white/[0.04] blur-3xl" />
        <div className="animate-float-reverse absolute bottom-10 left-[15%] h-40 w-40 rounded-full bg-brand-cyan/[0.06] blur-3xl" />
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-20 right-[25%] h-3 w-3 rounded-full border-2 border-white/10"
        />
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
            Trusted by <span className="text-brand-cyan">25+ organizations.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-white/70"
          >
            From government institutions and UN agencies to NGOs and private-sector
            developers — SOMCES delivers for clients who demand quality.
          </motion.p>
        </div>
      </div>
    </section>
  )
}

export default function Clients() {
  const allClients = useClients()

  return (
    <>
      <PageHero />

      {categories.map((cat, ci) => {
        const matched = allClients.filter((c) =>
          cat.filter.some((f) => c.name.toLowerCase().includes(f.toLowerCase()))
        )
        const others = matched.length === 0 ? allClients.slice(ci * 4, ci * 4 + 4) : matched

        return (
          <section
            key={cat.id}
            id={cat.id}
            className={`section relative ${ci % 2 === 0 ? 'bg-white' : 'bg-surface-alt'}`}
          >
            {ci % 2 !== 0 && <div className="pointer-events-none absolute inset-0 dot-pattern opacity-30" />}
            <div className="container-x relative">
              <div className="text-center">
                <SectionHeading
                  align="center"
                  kicker={cat.title}
                  title={cat.title}
                  subtitle={cat.description}
                />
              </div>

              <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {others.map((c, i) => (
                  <motion.div
                    key={c.name}
                    initial={{ opacity: 0, y: 16, scale: 0.95 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.06 }}
                    className="group flex h-28 items-center justify-center rounded-2xl border border-black/5 bg-white p-5 transition-all duration-300 hover:border-brand-indigo/15 hover:-translate-y-1 card-glow"
                  >
                    {c.logo ? (
                      <img
                        src={c.logo}
                        alt={c.name}
                        loading="lazy"
                        className="max-h-16 max-w-[140px] object-contain logo-grayscale"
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
      })}
    </>
  )
}
