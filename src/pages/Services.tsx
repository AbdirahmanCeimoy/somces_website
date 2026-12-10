import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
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
    <section className="relative isolate overflow-hidden pt-36 pb-16 lg:pt-44 lg:pb-24">
      <div className="absolute inset-0 -z-10">
        <img src="/images/projects/ugaas-noor-airport.jpeg" alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-brand-indigo/70 via-brand-indigo/60 to-brand-cyan/50" />
      </div>
      <div className="container-x text-center text-white">
        <div className="mx-auto max-w-3xl">
          <span className="chip-cyan border-white/20 bg-white/10 text-brand-cyan">Our Services</span>
          <h1 className="heading-xl mt-5 text-white">
            Five service lines.<br />
            <span className="text-brand-cyan">Full project lifecycle.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/70">
            Explore the range of professional services SOMCES provides, from construction and
            infrastructure development to engineering, energy solutions, and project management.
          </p>
        </div>
      </div>
    </section>
  )
}

export default function Services() {
  return (
    <>
      <PageHero />

      <section className="section bg-white">
        <div className="container-x">
          <div className="text-center">
            <SectionHeading
              align="center"
              kicker="Capabilities"
              title={<>Each service, <span className="text-gradient">end-to-end.</span></>}
              subtitle="Explore the deliverables SOMCES provides and the clients we typically serve."
            />
          </div>

          <div className="mt-16 grid gap-16">
            {services.map((s, idx) => {
              const Icon = iconMap[s.icon] ?? FaBuilding
              const even = idx % 2 === 0
              return (
                <motion.div
                  id={s.slug}
                  key={s.slug}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.6 }}
                  className="scroll-mt-28 grid gap-10 lg:grid-cols-12 lg:items-center"
                >
                  <div className={`lg:col-span-5 ${even ? '' : 'lg:order-2'}`}>
                    <div className="group relative overflow-hidden rounded-3xl aspect-[4/3]">
                      <img
                        src={s.image}
                        alt={s.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-brand-indigo/90 via-brand-indigo/40 to-transparent" />
                      <div className="absolute inset-0 flex flex-col p-10 text-white">
                        <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
                          <Icon className="h-7 w-7" />
                        </div>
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
                    <div className="chip">0{idx + 1}</div>
                    <h3 className="heading-md mt-3 text-ink">{s.title}</h3>
                    {s.description.split('\n\n').map((para, i) => (
                      <p key={i} className={`${i === 0 ? 'mt-4' : 'mt-3'} text-lg text-ink-muted`}>{para}</p>
                    ))}

                    <div className="mt-8 rounded-2xl border border-black/5 bg-surface-alt p-6">
                      <div className="font-display text-sm font-bold uppercase tracking-widest text-brand-indigo">
                        Deliverables
                      </div>
                      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                        {s.deliverables.map((d) => (
                          <li key={d} className="flex gap-2 text-sm text-ink-soft">
                            <FaCircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan" />
                            {d}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>

          <div className="mt-24 flex flex-col items-center gap-4 rounded-3xl bg-brand-indigo p-10 text-center text-white sm:p-14">
            <h3 className="heading-md">Need a scope you don't see here?</h3>
            <p className="max-w-xl text-white/80">
              Our team routinely extends beyond these lines on complex, multi-sector assignments.
              Tell us what you're planning and we'll put a scoped proposal together.
            </p>
            <Link
              to="/contact"
              className="mt-2 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-indigo"
            >
              Talk to our team <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
