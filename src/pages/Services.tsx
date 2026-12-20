import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import {
  FaBuilding, FaDroplet, FaSolarPanel, FaCompassDrafting,
  FaRoad, FaCircleCheck, FaClipboardCheck,
} from 'react-icons/fa6'
import SectionHeading from '@/components/SectionHeading'
import { services } from '@/data/company'

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Building2: FaBuilding, Droplets: FaDroplet, Sun: FaSolarPanel, Ruler: FaCompassDrafting,
  Milestone: FaRoad, ClipboardCheck: FaClipboardCheck,
}

function PageHero() {
  return (
    <section className="relative isolate overflow-hidden pt-20 pb-14 lg:pt-24 lg:pb-20">
      <div className="absolute inset-0 -z-10">
        <img src="/images/projects/ugaas-noor-airport.jpeg" alt="" className="h-full w-full object-cover" />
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
            Our Services
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="heading-xl mt-5 text-white"
          >
            Five service lines.<br />
            <span className="text-brand-cyan">Full project lifecycle.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-white/70"
          >
            Explore the range of professional services SOMCES provides, from construction and
            infrastructure development to engineering, energy solutions, and project management.
          </motion.p>
        </div>
      </div>
    </section>
  )
}

export default function Services() {
  const { hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash)
      if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 100)
    } else {
      window.scrollTo(0, 0)
    }
  }, [hash])

  return (
    <>
      <PageHero />

      <section className="section relative bg-white">
        <div className="pointer-events-none absolute inset-0 dot-pattern opacity-30" />
        <div className="container-x relative">
          <div className="text-center">
            <SectionHeading
              align="center"
              kicker="Capabilities"
              title={<>Each service, <span className="text-gradient">end-to-end.</span></>}
              subtitle="Explore the deliverables SOMCES provides and the clients we typically serve."
            />
          </div>

          <div className="mt-12 grid gap-16">
            {services.map((s, idx) => {
              const Icon = iconMap[s.icon] ?? FaBuilding
              const even = idx % 2 === 0
              return (
                <motion.div
                  id={s.slug}
                  key={s.slug}
                  initial={{ opacity: 0, x: even ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.7 }}
                  className="scroll-mt-28 grid gap-10 lg:grid-cols-12 lg:items-center"
                >
                  <div className={`lg:col-span-5 ${even ? '' : 'lg:order-2'}`}>
                    <div className="group relative overflow-hidden rounded-3xl aspect-[4/3] card-glow">
                      <img
                        src={s.image}
                        alt={s.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-brand-indigo/90 via-brand-indigo/40 to-transparent" />
                      <div className="absolute inset-0 flex flex-col p-10 text-white">
                        <motion.div
                          whileInView={{ scale: [0.5, 1.1, 1], rotate: [0, 5, 0] }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.6, delay: 0.3 }}
                          className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm transition-all duration-300 group-hover:bg-white/30 group-hover:shadow-lg"
                        >
                          <Icon className="h-7 w-7 transition-transform duration-300 group-hover:scale-110" />
                        </motion.div>
                        <div className="mt-auto">
                          <div className="font-display text-xs font-bold uppercase tracking-widest text-white/70">
                            Service {String(idx + 1).padStart(2, '0')}
                          </div>
                          <h3 className="mt-2 font-display text-3xl font-bold leading-tight">
                            {s.title}
                          </h3>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className={`lg:col-span-7 ${even ? '' : 'lg:order-1'}`}>
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                    >
                      <div className="chip">0{idx + 1}</div>
                      <h3 className="heading-md mt-3 text-ink">{s.title}</h3>
                      {s.description.split('\n\n').map((para, i) => (
                        <p key={i} className={`${i === 0 ? 'mt-4' : 'mt-3'} text-lg text-ink-muted`}>{para}</p>
                      ))}

                      <div className="mt-8 rounded-2xl border border-black/5 bg-surface-alt p-6 transition-all duration-300 hover:border-brand-indigo/10 hover:shadow-soft">
                        <div className="font-display text-sm font-bold uppercase tracking-widest text-brand-indigo">
                          Deliverables
                        </div>
                        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                          {s.deliverables.map((d, di) => (
                            <motion.li
                              key={d}
                              initial={{ opacity: 0, x: -10 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.3, delay: di * 0.05 }}
                              className="flex gap-2 text-sm text-ink-soft"
                            >
                              <FaCircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-indigo" />
                              {d}
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              )
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative mt-20 overflow-hidden rounded-3xl bg-brand-indigo p-10 text-center text-white sm:p-14"
          >
            <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-brand-cyan/[0.08] blur-3xl" />
            <div className="pointer-events-none absolute -left-10 -bottom-10 h-40 w-40 rounded-full bg-white/[0.04] blur-2xl" />
            <div className="relative flex flex-col items-center gap-4">
              <h3 className="heading-md">Need a scope you don't see here?</h3>
              <p className="max-w-xl text-white/80">
                Our team routinely extends beyond these lines on complex, multi-sector assignments.
                Tell us what you're planning and we'll put a scoped proposal together.
              </p>
              <Link
                to="/contact"
                className="btn-shine mt-2 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-indigo transition-transform duration-300 hover:scale-105"
              >
                Talk to our team <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
