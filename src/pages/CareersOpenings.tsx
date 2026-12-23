import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Briefcase, GraduationCap, Clock, Search } from 'lucide-react'
import SectionHeading from '@/components/SectionHeading'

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
            Openings
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="heading-xl mt-5 text-white"
          >
            Current <span className="text-brand-cyan">Openings</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-white/70"
          >
            Browse open positions at SOMCES. We're always looking for talented
            engineers and professionals to join our team.
          </motion.p>
        </div>
      </div>
    </section>
  )
}

export default function CareersOpenings() {
  return (
    <>
      <PageHero />

      <section className="section relative bg-white">
        <div className="container-x">
          <div className="text-center">
            <SectionHeading
              align="center"
              kicker="Current Openings"
              title={<>Job & Internship <span className="text-gradient">Opportunities</span></>}
              subtitle="Browse open positions at SOMCES. We're always looking for talented engineers and professionals."
            />
          </div>

          <div className="mx-auto mt-10 max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="rounded-3xl border border-brand-indigo/10 bg-gradient-to-br from-brand-indigo-50/50 to-white p-10 text-center shadow-lg shadow-brand-indigo/5"
            >
              <div className="mx-auto inline-flex h-20 w-20 items-center justify-center rounded-3xl bg-brand-indigo/10">
                <Search className="h-10 w-10 text-brand-indigo" />
              </div>
              <h3 className="mt-6 font-display text-2xl font-bold text-ink">
                No Open Positions
              </h3>
              <p className="mx-auto mt-4 max-w-lg text-ink-muted">
                There are no vacancies at this time. Check back regularly or submit
                your CV — we'll reach out when a matching role opens.
              </p>
              <Link
                to="/careers/submit"
                className="btn-outline mt-6 inline-flex items-center gap-2"
              >
                Submit Your CV <ArrowUpRight className="h-4 w-4" />
              </Link>
            </motion.div>

            <div className="mx-auto mt-10 grid max-w-3xl gap-4 sm:grid-cols-3">
              {[
                { icon: Briefcase, label: 'Full-Time', count: '0 open' },
                { icon: GraduationCap, label: 'Internship', count: '0 open' },
                { icon: Clock, label: 'Contract', count: '0 open' },
              ].map((cat, i) => (
                <motion.div
                  key={cat.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="flex items-center gap-4 rounded-2xl border border-black/5 bg-white p-5 shadow-sm"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-indigo-50">
                    <cat.icon className="h-5 w-5 text-brand-indigo" />
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold text-ink">{cat.label}</p>
                    <p className="text-sm text-ink-muted">{cat.count}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
