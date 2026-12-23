import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SectionHeading from '@/components/SectionHeading'
import { team } from '@/data/company'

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
            Our Team
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="heading-xl mt-5 text-white"
          >
            Thirteen disciplines.{' '}
            <span className="text-brand-cyan">One accountable team.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-white/70"
          >
            A lean, technically-led organizational structure that keeps senior engineers directly
            engaged in design quality and project supervision.
          </motion.p>
        </div>
      </div>
    </section>
  )
}

function TeamGrid() {
  return (
    <section className="relative bg-surface-alt py-10 sm:py-14">
      <div className="pointer-events-none absolute inset-0 dot-pattern opacity-30" />
      <div className="container-x relative">
        <div className="text-center">
          <SectionHeading
            align="center"
            kicker="Meet the Experts"
            title={<>Senior engineers <span className="text-gradient">leading every project</span></>}
            subtitle="Each team member brings over a decade of professional experience to every assignment."
          />
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((t, i) => (
            <motion.div
              key={t.role}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group flex items-start gap-4 rounded-2xl border border-black/5 bg-white p-5 transition-all duration-300 hover:border-brand-indigo/15 hover:shadow-soft hover:-translate-y-1 card-glow"
            >
              <motion.div
                whileInView={{ scale: [0.7, 1.05, 1] }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 + 0.1 }}
                className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-brand-indigo text-white font-display font-bold transition-all duration-300 group-hover:shadow-lg group-hover:shadow-brand-indigo/25"
              >
                {t.role
                  .split(/[^A-Za-z]/)
                  .filter(Boolean)
                  .slice(0, 2)
                  .map((w) => w[0])
                  .join('')
                  .toUpperCase()}
              </motion.div>
              <div>
                <div className="font-display text-base font-bold text-ink">{t.role}</div>
                <div className="mt-0.5 text-sm text-ink-muted">{t.focus}</div>
                <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-brand-indigo-50 px-2 py-0.5 text-[11px] font-bold text-brand-indigo">
                  <span className="h-1 w-1 rounded-full bg-brand-indigo" />
                  {t.years}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative mt-10 overflow-hidden rounded-3xl bg-brand-indigo p-10 text-white sm:p-14"
        >
          <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-brand-cyan/[0.08] blur-3xl" />
          <div className="pointer-events-none absolute -left-10 -bottom-10 h-40 w-40 rounded-full bg-white/[0.04] blur-2xl" />
          <div className="relative grid gap-6 lg:grid-cols-5 lg:items-center">
            <div className="lg:col-span-3">
              <h3 className="heading-md">Quality Is Our Standard.</h3>
              <p className="mt-3 text-white/85">
                Public Works certified by the Federal Government of Somalia. Fully tax-compliant.
                Over 10 years of professional experience with verified project completions.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-2 lg:justify-end">
              <Link
                to="/projects"
                className="btn-shine inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-indigo transition-transform duration-300 hover:scale-105"
              >
                See Projects <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/contact" className="btn-ghost border-white/30 transition-transform duration-300 hover:scale-105">
                Contact Us
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default function AboutTeam() {
  return (
    <>
      <PageHero />
      <TeamGrid />
    </>
  )
}
