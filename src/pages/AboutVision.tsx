import { motion } from 'framer-motion'
import { FaBullseye, FaCompass, FaHandshake, FaMedal, FaLeaf, FaPeopleGroup, FaBriefcase } from 'react-icons/fa6'
import SectionHeading from '@/components/SectionHeading'
import { company } from '@/data/company'

function PageHero() {
  return (
    <section className="relative isolate overflow-hidden pt-20 pb-10 lg:pt-24 lg:pb-14">
      <div className="absolute inset-0 -z-10">
        <img src="/images/team/meeting.jpeg" alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-brand-indigo/70 via-brand-indigo/60 to-brand-cyan/50" />
      </div>
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-float absolute -top-10 right-[10%] h-56 w-56 rounded-full bg-white/[0.06] blur-3xl" />
        <div className="animate-float-reverse absolute bottom-10 left-[15%] h-40 w-40 rounded-full bg-brand-cyan/[0.08] blur-3xl" />
      </div>
      <div className="container-x relative text-center text-white">
        <div className="mx-auto max-w-3xl">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="chip-cyan border-white/20 bg-white/10 text-brand-cyan"
          >
            Vision, Mission & Values
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="heading-xl mt-5 text-white"
          >
            What drives us.{' '}
            <span className="text-brand-cyan">What we stand for.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-white/70"
          >
            Our vision, mission, and core values guide every decision we make and every project we deliver.
          </motion.p>
        </div>
      </div>
    </section>
  )
}

function VisionMission() {
  const items = [
    { icon: FaBullseye, kicker: 'Vision', body: company.vision },
    { icon: FaCompass, kicker: 'Mission', body: company.mission },
  ]
  return (
    <section className="relative bg-white py-10 sm:py-14">
      <div className="container-x grid gap-6 lg:grid-cols-2">
        {items.map((it, i) => {
          const Icon = it.icon
          const isVision = i === 0
          return (
            <motion.div
              key={it.kicker}
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className={`group relative overflow-hidden rounded-3xl p-10 text-white ${
                isVision
                  ? 'bg-gradient-to-br from-brand-indigo via-brand-indigo to-brand-indigo-900'
                  : 'bg-gradient-to-br from-brand-cyan-600 via-[#2ba8b3] to-[#1e8a94]'
              }`}
            >
              <div className={`pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full blur-2xl transition-all duration-500 ${
                isVision ? 'bg-brand-cyan/[0.08] group-hover:bg-brand-cyan/[0.15]' : 'bg-white/[0.06] group-hover:bg-white/[0.12]'
              }`} />
              <div className={`pointer-events-none absolute -left-5 -bottom-5 h-24 w-24 rounded-full blur-xl ${
                isVision ? 'bg-white/[0.03]' : 'bg-brand-indigo/[0.08]'
              }`} />
              <div className="relative">
                <motion.div
                  whileInView={{ scale: [0.5, 1.1, 1], rotate: [0, 5, 0] }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.15 + 0.2 }}
                  className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl transition-all duration-300 group-hover:shadow-lg ${
                    isVision
                      ? 'bg-brand-cyan/20 group-hover:bg-brand-cyan/30 group-hover:shadow-brand-cyan/20'
                      : 'bg-white/20 group-hover:bg-white/30 group-hover:shadow-white/15'
                  }`}
                >
                  <Icon className="h-7 w-7 transition-transform duration-300 group-hover:scale-110" />
                </motion.div>
                <div className="mt-6 font-display text-xs font-bold uppercase tracking-widest text-white/70">
                  Our {it.kicker}
                </div>
                <p className="mt-3 font-display text-xl font-semibold leading-snug">{it.body}</p>
              </div>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}

function CoreValues() {
  return (
    <section className="relative bg-surface-alt py-10 sm:py-14">
      <div className="pointer-events-none absolute inset-0 dot-pattern opacity-40" />
      <div className="container-x relative">
        <div className="text-center">
          <SectionHeading
            align="center"
            kicker="Core Values"
            title={<>Five commitments. <span className="text-gradient">Every project.</span></>}
            subtitle="The non-negotiables that shape how SOMCES plans, resources and delivers every consultancy and construction assignment."
          />
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {company.coreValues.map((v, i) => {
            const valueIcons = [FaHandshake, FaMedal, FaLeaf, FaPeopleGroup, FaBriefcase]
            const Icon = valueIcons[i] ?? FaMedal
            return (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card group card-glow"
            >
              <motion.div
                whileInView={{ scale: [0.5, 1.15, 1] }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 + 0.2 }}
                className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-indigo-50 text-brand-indigo transition-all duration-300 group-hover:bg-brand-indigo group-hover:text-white group-hover:shadow-lg group-hover:shadow-brand-indigo/20"
              >
                <Icon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3" />
              </motion.div>
              <h3 className="mt-5 font-display text-xl font-bold text-ink">{v.title}</h3>
              <p className="mt-2 text-sm text-ink-muted">{v.body}</p>
            </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default function AboutVision() {
  return (
    <>
      <PageHero />
      <VisionMission />
      <CoreValues />
    </>
  )
}
