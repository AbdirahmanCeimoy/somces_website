import { motion } from 'framer-motion'
import {
  FaBuilding, FaDroplet, FaSolarPanel, FaWater, FaPlaneUp, FaHospital,
  FaCampground, FaBriefcase, FaLocationDot,
} from 'react-icons/fa6'
import SectionHeading from '@/components/SectionHeading'
import { sectors, geographicCoverage } from '@/data/company'

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Building: FaBuilding, Droplets: FaDroplet, Waves: FaWater, HeartPulse: FaHospital,
  Tent: FaCampground, Plane: FaPlaneUp, Briefcase: FaBriefcase, Sun: FaSolarPanel,
}

function PageHero() {
  return (
    <section className="relative isolate overflow-hidden pt-36 pb-16 lg:pt-44 lg:pb-24">
      <div className="absolute inset-0 -z-10">
        <img src="/images/projects/stadium-aerial.jpeg" alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-brand-indigo/70 via-brand-indigo/60 to-brand-cyan/50" />
      </div>
      <div className="container-x text-center text-white">
        <div className="mx-auto max-w-3xl">
          <span className="chip-cyan border-white/20 bg-white/10 text-brand-cyan">Sectors</span>
          <h1 className="heading-xl mt-5 text-white">
            Sectors we serve.{' '}
            <span className="text-brand-cyan">Geographies we cover.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/70">
            Real experience across eight sectors and six federal states — grounded in projects
            delivered, not promises made.
          </p>
        </div>
      </div>
    </section>
  )
}

export default function Sectors() {
  return (
    <>
      <PageHero />

      <section className="section bg-white">
        <div className="container-x">
          <div className="text-center">
            <SectionHeading
              align="center"
              kicker="Sectors of Experience"
              title={<>Eight sectors. <span className="text-gradient">Real delivery.</span></>}
              subtitle="Each sector listing below is backed by verified project experience referenced in Section 7 of the SOMCES company profile."
            />
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {sectors.map((s, i) => {
              const Icon = iconMap[s.icon] ?? FaBuilding
              return (
                <motion.div
                  key={s.name}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.04 }}
                  className="group rounded-3xl border border-black/5 bg-white p-8 transition-all duration-300 hover:border-brand-indigo/15 hover:shadow-card hover:-translate-y-1"
                >
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-indigo text-white">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-bold text-ink">{s.name}</h3>
                  <p className="mt-3 text-ink-muted">{s.experience}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section bg-surface-dark text-white">
        <div className="container-x">
          <div className="text-center">
            <SectionHeading
              light
              align="center"
              kicker="Geographic Coverage"
              title={<>From Mogadishu, <span className="text-brand-cyan">across Somalia.</span></>}
              subtitle="Based on verified project experience captured in the SOMCES company profile — six Federal Member States and the Banaadir region."
            />
          </div>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {geographicCoverage.map((g, i) => (
              <motion.div
                key={g.region}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="card-dark"
              >
                <div className="flex items-start gap-3">
                  <FaLocationDot className="mt-1 h-5 w-5 shrink-0 text-brand-cyan" />
                  <div>
                    <div className="font-display text-lg font-bold text-white">{g.region}</div>
                    <div className="mt-1 text-sm text-white/60">{g.note}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
